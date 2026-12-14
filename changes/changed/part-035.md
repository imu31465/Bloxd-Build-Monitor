# Changed — Bundle Modifications Report (Part 035 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `35 / 98` (**270** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 57. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1864-L1873` → after: `L1780-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1780-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1780-L1797) · [Before (L1864-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1864-L1873)

```diff
-     var Kx = Hx(76),
-       rx = Hx(40217),
-       vx = Hx(42474),
-       Bx = Hx(42596),
-       ox = Hx(42549),
-       fx = Hx(42517);
-     const cx = {
-         saveShowcase: ox.d,
-         claim: Bx.e
-       },
+     var Zp = gp(42311),
+       Tp = gp(42390),
+       zp = gp(42337);
+     class Op {
+       constructor(pp, op, gp) {
+         this.name = pp, this.from = op, this.to = gp
+       }
+       clone() {
+         return new Op(this.name, this.from, this.to)
+       }
+     }
+     var Dp = gp(42376);
+     const ap = Object.freeze(new Zp.d(0, 0, 0, 0)),
+       Bp = Object.freeze(Zp.r.Zero()),
+       Ip = Object.freeze(Zp.n.Zero()),
+       lp = Object.freeze(Dp.b.Zero()),
+ ... (2 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1875` → after: `L1799-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1799-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1799-L1801) · [Before (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1875)

```diff
-         achAll: !0
+         key: 0,
+         repeatCount: 0,
+         fz: 2
```

#### 59. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1877-L1887` → after: `L1803-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1803-L1804) · [Before (L1877-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1877-L1887)

```diff
- 
-     function px(xx, Ex) {
-       const [Hx, Bx] = (0, Kx.useState)(null), ox = (0, Kx.useRef)(xx);
-       (0, Kx.useEffect)((() => {
-         ox.current = xx
-       }), [xx]);
-       const cx = (0, Kx.useMemo)((() => {
-         var Ex;
-         if (null === xx || void 0 === xx || !xx.achView || !xx.achAll) return null;
-         const Kx = (null === Hx || void 0 === Hx ? void 0 : Hx.over) === xx ? Hx : null,
-           Bx = null === (Ex = xx.achOwnClaimable) || void 0 === Ex ? void 0 : Ex.filter((xx => !(null !== Kx && void 0 !== Kx && Kx.claimed.includes(xx))));
+     class Cp {
+       static _PrepareAnimation(pp, op, gp, zp, Op, ap, Bp, Ip) {
```

#### 60. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1889-L1908` → after: `L1806-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1806-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1806-L1929) · [Before (L1889-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1889-L1908)

```diff
-         if (Bx && xx.achOwnAll) ox = function(xx, Ex, Hx) {
-           var Kx;
-           const rx = {
-             ...Ex.achClaims
-           };
-           for (const vx of Object.keys(Ex.achUnlocks)) Object.hasOwn(rx, vx) || Hx.includes(vx) || (rx[vx] = 0);
-           return (0, vx.b)({
-             hasRecord: (null !== (Kx = xx.achView.achXp) && void 0 !== Kx ? Kx : 0) > 0 || Object.keys(Ex.achUnlocks).length > 0,
-             releasedScopes: xx.achReleasedScopes,
-             scopes: [],
-             rewardScopes: [],
-             unlocks: Ex.achUnlocks,
-             claims: rx,
-             counters: Ex.achCounters,
-             showcase: xx.achView.achShowcase,
-             creatorGames: [],
- ... (4 more removed lines; see GitHub link above)
+         if (!isNaN(parseFloat(Op)) && isFinite(Op) ? lp = Cp.ANIMATIONTYPE_FLOAT : Op instanceof Zp.d ? lp = Cp.ANIMATIONTYPE_QUATERNION : Op instanceof Zp.r ? lp = Cp.ANIMATIONTYPE_VECTOR3 : Op instanceof Zp.n ? lp = Cp.ANIMATIONTYPE_VECTOR2 : Op instanceof Tp.b ? lp = Cp.ANIMAT … [truncated]
+         const bp = new Cp(pp, op, gp, lp, Bp),
+           jp = [{
+             frame: 0,
+             value: Op
+           }, {
+             frame: zp,
+             value: ap
+           }];
+         return bp.setKeys(jp), void 0 !== Ip && bp.setEasingFunction(Ip), bp
+       }
+       get runtimeAnimations() {
+         return this._runtimeAnimations
+       }
+       get hasRunningRuntimeAnimations() {
+         for (const pp of this._runtimeAnimations)
+ ... (108 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1910-L1922` → after: `L1931-L2079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1931-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L1931-L2079) · [Before (L1910-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1910-L1922)

```diff
-           const Ex = (0, fx.c)(xx.achView, xx.achAll, xx.achReleasedScopes);
-           ox = Bx ? function(xx, Ex) {
-             const Hx = {
-               ...xx.claims
-             };
-             for (const rx of Ex) delete Hx[rx];
-             const Kx = Ex.filter((xx => rx.c.isClaimableIn(xx, [])));
-             return {
-               ...xx,
-               hasRecord: xx.xp > 0 || Object.keys(xx.unlocks).length > 0,
-               claims: Hx,
-               unclaimed: Ex,
-               claimable: Kx
+           const zp = Zp.length;
+           for (Tp = op.key; Tp >= 0 && pp < Zp[Tp].frame;) --Tp;
+           for (; Tp + 1 <= zp - 1 && pp >= Zp[Tp + 1].frame;) ++Tp;
+           if (op.key = Tp, Tp < 0) return gp ? void 0 : this._getKeyValue(Zp[0].value);
+           if (Tp + 1 > zp - 1) return gp ? void 0 : this._getKeyValue(Zp[zp - 1].value);
+           this._key = Tp
+         }
+         const zp = Zp[Tp],
+           Op = Zp[Tp + 1];
+         if (gp && (pp === zp.frame || pp === Op.frame)) return;
+         const Dp = this._getKeyValue(zp.value),
+           qp = this._getKeyValue(Op.value);
+         if (1 === zp.interpolation) return Op.frame > pp ? Dp : qp;
+         const ip = void 0 !== zp.outTangent && void 0 !== Op.inTangent,
+           Up = Op.frame - zp.frame;
+         let rp = (pp - zp.frame) / Up;
+ ... (133 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1953-L1966` → after: `L2091-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2091-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/319.js#L2091-L2111) · [Before (L1953-L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/319.js#L1953-L1966)

```diff
-       return {
-         snapshot: cx,
-         saveShowcase: async xx => {
-           const Hx = await Ex.saveShowcase(xx);
-           Tx((xx => ({
-             ...xx,
-             showcase: Hx
-           })))
-         },
-         claims: {
-           claim: px,
-           claimAll: () => {
-             var xx;
-             return px(null !== (xx = null === cx || void 0 === cx ? void 0 : cx.claimable) && void 0 !== xx ? xx : [])
+         return this._keys.splice(qp.key + 1, 0, gp), qp.key + 1
+       }
+       serialize() {
+         const pp = {};
+         pp.name = this.name, pp.property = this.targetProperty, pp.framePerSecond = this.framePerSecond, pp.dataType = this.dataType, pp.loopBehavior = this.fz, pp.enableBlending = this.enableBlending, pp.blendingSpeed = this.blendingSpeed;
+         const op = this.dataType;
+         pp.keys = [];
+         const gp = this.getKeys();
+         for (let Zp = 0; Zp < gp.length; Zp++) {
+           const Tp = gp[Zp],
+             zp = {};
+           switch (zp.frame = Tp.frame, op) {
+             case Cp.ANIMATIONTYPE_FLOAT:
+               zp.values = [Tp.value], void 0 !== Tp.inTangent && zp.values.push(Tp.inTangent), void 0 !== Tp.outTangent && (void 0 === Tp.inTangent && zp.values.push(void 0), zp.values.push(Tp.outTangent)), void 0 !== Tp.interpolation && (void 0 === Tp.inTangent && zp.values.push … [truncated]
+               break;
+             case Cp.ANIMATIONTYPE_QUATERNION:
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L5-L79` → after: `L1226-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L1226-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/320.js#L1226-L1985) · [Before (L5-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/320.js#L5-L79)

```diff
-     Hx.r(Ex), Hx.d(Ex, {
-       BloxdInformation: () => Px
-     });
-     var Kx = Hx(1391),
-       rx = Hx(76),
-       vx = Hx(113),
-       Bx = Hx(1772),
-       ox = Hx(799),
-       fx = Hx(1700),
-       cx = Hx(1482);
-     const Tx = (0, rx.lazy)((() => Promise.all([Hx.e(163), Hx.e(686)]).then((() => Hx(8941))))),
-       px = (0, rx.lazy)((() => Hx.e(166).then((() => Hx(8955)))));
- 
-     function hx() {
-       return (0, cx.jsxs)("div", {
-         className: "LegalText",
- ... (59 more removed lines; see GitHub link above)
+     gp.d(op, {
+       d: () => Zp
+     });
+     class Zp {
+       constructor(pp, op) {
+         this.inputMap = [], this.handlers = pp, this._createDefaultEntries = op, this.resetInputMap()
+       }
+       resolveInteraction(pp, op) {
+         for (const gp of this.inputMap)
+           if (gp.source === pp && this._entryMatches(gp, op)) return gp;
+         return null
+       }
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
+       }
+       getEntry(pp, op, gp) {
+ ... (744 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L84-L121` → after: `L1997-L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L1997-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/320.js#L1997-L2005) · [Before (L84-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/320.js#L84-L121)

```diff
-       const {
-         t: xx
-       } = (0, Kx.J)(), [Ex, Hx] = (0, rx.useState)("partnersAndCredits"), Px = {
-         partnersAndCredits: {
-           title: vx.featureFlags.usePartnerLinks ? xx("homePage:partnersAndCredits") : xx("homePage:credits"),
-           content: (0, cx.jsxs)(cx.Fragment, {
-             children: [(0, cx.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: vx.featureFlags.usePartnerLinks ? xx("homePage:partnersAndCredits") : xx("homePage:credits")
-             }), vx.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: xx("homePage:bloxdIngameRules"),
-           content: (0, cx.jsxs)(cx.Fragment, {
-             children: [(0, cx.jsx)("div", {
- ... (22 more removed lines; see GitHub link above)
+       Tp || (Tp = !0, Zp.ThinEngine.prototype.setAlphaMode = function(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._alphaMode[gp] === pp) {
+           if (!op) {
+             const op = 0 === pp;
+             this.depthCullingState.depthMask !== op && (this.depthCullingState.depthMask = op)
+           }
+           return
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L123-L150` → after: `L2007-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L2007-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/320.js#L2007-L2026) · [Before (L123-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/320.js#L123-L150)

```diff
-       };
-       return (0, cx.jsxs)("div", {
-         className: "BloxdInformation",
-         children: [(0, cx.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(Px).map((Kx => (0, cx.jsx)(Bx.ab, {
-             active: Ex === Kx,
-             onClick: () => {
-               Hx(Kx)
-             },
-             children: xx(Px[Kx].title)
-           }, Kx))), vx.featureFlags.usePartnerLinks && (0, cx.jsx)(cx.Fragment, {
-             children: (0, cx.jsxs)(Bx.ab, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
-               },
- ... (12 more removed lines; see GitHub link above)
+         const Zp = 0 === pp;
+         this._alphaState.setAlphaBlend(!Zp, gp), this._alphaState.setAlphaMode(pp, gp), op || (this.depthCullingState.depthMask = Zp), this._alphaMode[gp] = pp
+       })
+     }
+   },
+   42289: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => zp
+     });
+     var Zp = gp(42148);
+     let Tp = !1;
+ 
+     function zp() {
+       Tp || (Tp = !0, Zp.ThinEngine.prototype.updateDynamicIndexBuffer = function(pp, op) {
+         let gp;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(pp), gp = pp.is32Bits ? op instanceof Uint32Array ? op : new Uint32Array(op) : op instanceof Uint16Array ? op : new Uint16Array(op), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, gp, … [truncated]
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/321.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/321.js#L4-L7)

```diff
-   42616: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       blankPhotoCode: () => fx,
-       reportBlankPhoto: () => cx
+   42560: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => yp
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L9-L16` → after: `L8-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L8-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/321.js#L8-L1475) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/321.js#L9-L16)

```diff
-     var Kx = Hx(2225),
-       rx = Hx(1520),
-       vx = Hx(113),
-       Bx = Hx(937),
-       ox = Hx(6321);
- 
-     function fx(xx, Ex, Hx, Kx, rx) {
-       return `${xx}-${Ex}-${null===Hx?"noloss":Hx>=Kx?"loss_photo":`loss_${(0,ox.d)(Kx-Hx)}`}-${rx}`
+     var Zp = gp(42356),
+       Tp = gp(42358),
+       zp = gp(42311),
+       Op = gp(42569),
+       Dp = gp(42617),
+       ap = gp(42521),
+       Bp = gp(42436);
+     let Ip = (() => {
+       var pp;
+       let op, gp, Op, Dp, Ip, lp, bp, jp, qp, Cp, ip, Up = [],
+         rp = [],
+         dp = [],
+         Vp = [],
+         vp = [],
+         Sp = [],
+         Rp = [],
+ ... (1452 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L18-L24` → after: `L1477-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1477-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/321.js#L1477-L1570) · [Before (L18-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/321.js#L18-L24)

```diff
- 
-     function cx(xx, Ex, Hx, ox) {
-       var cx, Tx;
-       const px = (0, vx.getOperatingSystem)(),
-         hx = "ios" === px ? `ios_${(0,Bx.d)()}` : px,
-         Px = fx(null !== (cx = null === (Tx = (0, rx.W)().gameRender()) || void 0 === Tx ? void 0 : Tx.renderer) && void 0 !== cx ? cx : "unknown", hx, ox, Hx, Ex);
-       (0, Kx.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${xx} times on ${(0,vx.getBrowserName)()}, then ${Ex}`), Px)
+     Up.SnippetUrl = "https://snippet.babylonjs.com";
+     var rp, dp, Vp = gp(42190);
+     class vp extends zp.c {
+       _isShaderMaterial(pp) {
+         return !!pp && "ShaderMaterial" === pp.getClassName()
+       }
+       constructor(pp) {
+         let op = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           zp = arguments.length > 5 ? arguments[5] : void 0,
+           Op = arguments.length > 6 ? arguments[6] : void 0,
+           Dp = arguments.length > 7 ? arguments[7] : void 0;
+         super(pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, op, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = zp, this.useVertexAlpha = Op, this.color = new  … [truncated]
+         const ap = {
+           attributes: [Tp.i.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+ ... (78 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L4)

```diff
-   42628: (xx, Ex, Hx) => {
+   42823: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L6)

```diff
-       LobbyManageView: () => uE
+       default: () => Hg
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L8-L14` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L8-L12) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L8-L14)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1811),
-       vx = Hx(40989),
-       Bx = Hx(4049),
-       ox = Hx(4053),
-       fx = Hx(4028),
-       cx = Hx(40522);
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp);
+     const Op = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       Dp = 3e3;
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16-L52` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L14-L15) · [Before (L16-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L16-L52)

```diff
-     function Tx() {
-       const [xx, Ex] = (0, Kx.useState)(new Map);
-       return {
-         get: Ex => xx.get(Ex),
-         hold: (0, Kx.useCallback)(((xx, Hx, Kx) => {
-           Ex((Ex => new Map(Ex).set(xx, Hx))), Kx.then((() => {
-             Ex((Ex => {
-               const Hx = new Map(Ex);
-               return Hx.delete(xx), Hx
-             }))
-           }))
-         }), [])
-       }
-     }
-     var px = Hx(1311),
-       hx = Hx.n(px),
- ... (21 more removed lines; see GitHub link above)
+     function ap(pp) {
+       return pp.down && pp.inPlay && !pp.bound
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L55-L58` → after: `L18-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L18-L25) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L55-L58)

```diff
-     function wx(xx, Ex, Hx, Kx, rx) {
-       return rx - Kx < 6e4 ? xx(`${Hx}JustNow`) : xx(Hx, {
-         time: (0, Qx.cb)((0, Px.r)(Ex, Hx), Kx, rx)
-       })
+     function Bp(pp, op) {
+       let gp = 0,
+         Zp = pp.length;
+       for (; gp < Zp;) {
+         const Tp = gp + Zp >> 1;
+         pp[Tp].atMs <= op ? gp = Tp + 1 : Zp = Tp
+       }
+       return gp - 1
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L66` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L30-L31) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L66)

```diff
-         status: Ex
+         code: op,
+         unbound: gp
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L68-L75` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L33-L37) · [Before (L68-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L68-L75)

```diff
-       return (0, Xx.jsx)("span", {
-         className: hx()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !Ex.ok
-         }),
-         children: (0, Xx.jsx)(Dx.c, {
-           text: Ex.text
-         })
-       })
+       return `${op}:${gp}`
+     }
+ 
+     function lp(pp, op) {
+       return op[1] - pp[1] || (pp[0] < op[0] ? -1 : 1)
```

#### 8. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L79-L115` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L75-L79) · [Before (L79-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L79-L115)

```diff
-       let {
-         names: Ex,
-         cap: Hx,
-         filterFrom: rx,
-         moreLabel: vx,
-         reveal: Bx = null,
-         renderRow: ox
-       } = xx;
-       const {
-         t: fx
-       } = (0, Px.J)(), [cx, Tx] = (0, Kx.useState)(!1), [px, hx] = (0, Kx.useState)(""), jx = cx || null !== Bx && Ex.indexOf(Bx) >= Hx, Sx = (jx || Ex.length <= Hx) && null !== rx && Ex.length > rx, dx = px.trim().toLowerCase();
-       let Gx = jx ? Ex : Ex.slice(0, Hx);
-       return Sx && "" !== dx && (Gx = Gx.filter((xx => xx.toLowerCase().includes(dx)))), (0, Xx.jsxs)(Xx.Fragment, {
-         children: [Sx && (0, Xx.jsx)(Fx.b, {
-           className: "LobbyManageFilter",
-           placeholderText: fx("lobbyManage:findName"),
- ... (21 more removed lines; see GitHub link above)
+       var op;
+       const gp = bp[pp];
+       if (void 0 !== gp) return gp;
+       const Zp = null !== (op = /^(?:Key|Digit)(.)$/.exec(pp)) && void 0 !== op ? op : /^Numpad(.+)$/.exec(pp);
+       return null !== Zp ? pp.startsWith("Numpad") ? `Num ${Zp[1]}` : Zp[1] : pp
```

#### 9. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L119-L165` → after: `L87-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L87-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L87-L106) · [Before (L119-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L119-L165)

```diff
-       let {
-         value: Ex,
-         placeholder: Hx,
-         ariaLabel: rx,
-         maxLength: vx,
-         wide: Bx = !1,
-         onSave: ox
-       } = xx;
-       const fx = (0, Kx.useRef)(null),
-         [cx, Tx] = (0, Kx.useState)(0),
-         px = (0, Kx.useRef)(!0),
-         Px = (0, Kx.useRef)(null),
-         Zx = (0, Kx.useRef)({
-           value: Ex,
-           onSave: ox
-         });
- ... (31 more removed lines; see GitHub link above)
+       const op = Math.max(0, Math.floor(pp / 1e3)),
+         gp = Math.floor(op / 3600),
+         Zp = Math.floor(op % 3600 / 60),
+         Tp = String(op % 60).padStart(2, "0");
+       return gp > 0 ? `${gp}:${String(Zp).padStart(2,"0")}:${Tp}` : `${Zp}:${Tp}`
+     }
+ 
+     function dp(pp, op) {
+       return getComputedStyle(pp).getPropertyValue(op).trim()
+     }
+ 
+     function Vp(pp, op) {
+       switch (pp.kind) {
+         case "note":
+           return pp.label;
+         case "hidden":
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L178-L184` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L111-L112) · [Before (L178-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L178-L184)

```diff
-         name: Bx,
-         place: ox,
-         openedIn: fx,
-         isYou: cx,
-         manage: px,
-         hiddenNames: hx,
-         zIndex: jx
+         draw: op,
+         className: gp
```

#### 11. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L186-L382` → after: `L114-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L114-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L114-L126) · [Before (L186-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L186-L382)

```diff
-       const {
-         t: Yx,
-         selectedLanguage: Sx
-       } = (0, Px.J)(), [dx, Gx] = (0, Kx.useState)(null), {
-         state: Qx
-       } = px, Dx = `player:${Bx}`, Fx = (0, ax.j)(ox, null !== Qx.gamemodes), gx = px.statusOf(Dx), Vx = px.isPending(Dx), yx = Tx(), Ux = Date.now(), kx = xx => {
-         var Ex, Hx;
-         return null !== (Ex = null === (Hx = (xx => Qx.roles.find((Ex => Ex.role === xx)))(xx)) || void 0 === Hx ? void 0 : Hx.label) && void 0 !== Ex ? Ex : xx
-       }, Mx = xx => {
-         const Ex = lx[xx];
-         return void 0 === Ex ? void 0 : Yx(Ex)
-       }, Jx = "here" === ox.section || "away" === ox.section ? ox.player : null, ex = null !== (Ex = yx.get("role")) && void 0 !== Ex ? Ex : null === Jx || void 0 === Jx ? void 0 : Jx.role, mx = "here" === ox.section ? ox.player.id : null, {
-         playerSocialPreview: Lx,
-         isFriend: Ox
-       } = null === mx ? {
-         playerSocialPreview: (0, Ax.k)(Bx, null),
- ... (181 more removed lines; see GitHub link above)
+       const Tp = (0, Zp.useRef)(null);
+       return (0, Zp.useEffect)((() => {
+         const pp = Tp.current,
+           gp = pp.getContext("2d");
+         if (null === op || null === gp) return;
+         const {
+           clientWidth: Zp,
+           clientHeight: zp
+         } = pp, Op = window.devicePixelRatio;
+         pp.width = Math.round(Zp * Op), pp.height = Math.round(zp * Op), gp.setTransform(Op, 0, 0, Op, 0, 0), op(gp, Zp, zp, pp)
+       }), [op]), (0, ip.jsx)("canvas", {
+         ref: Tp,
+         className: gp
```

#### 12. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L390-L392` → after: `L132-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L132-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L132-L138) · [Before (L390-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L390-L392)

```diff
-         manage: Bx,
-         focusRequest: ox,
-         onFocused: fx
+         controller: op,
+         frames: gp,
+         input: Tp,
+         markers: zp,
+         inactiveRanges: Op,
+         videoGaps: Bp,
+         labels: Ip
```

#### 13. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L395-L417` → after: `L141-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L141-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L141-L270) · [Before (L395-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L395-L417)

```diff
-         t: cx
-       } = (0, Px.J)(), Tx = (0, Gx.m)("players"), px = (0, Gx.m)("hiddenPlayerNames"), hx = (0, Kx.useRef)(null), {
-         state: jx
-       } = Bx, Sx = null === Tx.localId ? null : null !== (Ex = null === (Hx = Tx.byId[Tx.localId]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : null, [dx] = (0, Kx.useState)((() => (0, ax.u)(jx, Sx))), Rx = (0, ax.n)(dx, jx, Sx), [tx, Ax] = (0, Kx.useState)(!1), b … [truncated]
-       (0, Kx.useEffect)((() => {
-         var xx, Ex;
-         if (null === ox) return;
-         const Hx = null === (xx = hx.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-lobby-manage-row="${CSS.escape(ox.name)}"]`);
-         null === Hx || void 0 === Hx || Hx.scrollIntoView({
-           block: "center"
-         }), null === Hx || void 0 === Hx || null === (Ex = Hx.querySelector(".ProfilePreview")) || void 0 === Ex || Ex.focus({
-           preventScroll: !0
-         }), fx(ox.seq)
-       }), [null === ox || void 0 === ox ? void 0 : ox.seq]);
-       const nx = xx => (Ex, Hx) => (0, Xx.jsx)(yx, {
-         name: Ex,
- ... (7 more removed lines; see GitHub link above)
+         timeline: bp
+       } = op, Sp = (0, Zp.useRef)(null), [Rp, Fp] = (0, Zp.useState)(0), [Ap, yp] = (0, Zp.useState)(null), sp = (0, Zp.useRef)(null), Jp = Math.max(1, bp.durationMs);
+       ! function(pp, op, gp) {
+         (0, Zp.useEffect)((() => {
+           let Zp = 0,
+             Tp = NaN;
+           const zp = () => {
+             var Op;
+             Zp = requestAnimationFrame(zp);
+             const Dp = (null !== (Op = op.current) && void 0 !== Op ? Op : pp.getPositionMs()) / Math.max(1, pp.timeline.durationMs) * 100;
+             Dp !== Tp && (Tp = Dp, gp.current.style.setProperty("--brv-position", `${Dp}%`))
+           };
+           return zp(), () => {
+             cancelAnimationFrame(Zp)
+           }
+         }), [pp])
+ ... (114 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L420-L507` → after: `L273-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L273-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L273-L321) · [Before (L420-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L420-L507)

```diff
-         className: "LobbyManagePage LobbyManagePlayers",
-         children: [Rx.here.length > 0 && (0, Xx.jsxs)(Ux.e, {
-           className: "LobbyManageBox",
-           children: [(0, Xx.jsxs)("div", {
-             className: "LobbyManageBoxHeading",
-             children: [(0, Xx.jsx)(Yx.e, {
-               label: cx("lobbyManage:here"),
-               meta: jx.here.length
-             }), bx >= ax.q && !tx && (0, Xx.jsxs)(ux._, {
-               className: "LobbyManageTitleAction SmallTextLight",
-               padDestructive: !0,
-               disabled: Bx.isPending("kickAll"),
-               onClick: () => {
-                 Ax(!0)
-               },
-               children: [(0, Xx.jsx)(Zx.c, {
- ... (72 more removed lines; see GitHub link above)
+         className: Tp.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
+         onPointerDown: pp => {
+           pp.currentTarget.setPointerCapture(pp.pointerId);
+           const op = cp(pp.clientX);
+           yp(op.px), sp.current = op.positionMs
+         },
+         onPointerMove: pp => {
+           const op = cp(pp.clientX);
+           yp(op.px), null !== sp.current && (sp.current = op.positionMs)
+         },
+         onPointerUp: pp => {
+           null !== sp.current && (op.seekToPosition(cp(pp.clientX).positionMs), sp.current = null)
+         },
+         onPointerCancel: () => {
+           sp.current = null, yp(null)
+         },
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L510` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L349-L350) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L510)

```diff
-       })
+       });
+       var xp
```

#### 16. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L512-L520` → after: `L352-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L352-L362) · [Before (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L512-L520)

```diff
-     var Mx = Hx(6524),
-       Jx = Hx(2003),
-       ex = Hx(40761),
-       mx = Hx(40783),
-       Lx = Hx(40776),
-       Ox = Hx(40770),
-       Wx = Hx(2822),
-       ix = Hx(40791),
-       zx = Hx(40794);
+     var Rp = gp(6917),
+       Fp = gp(1521),
+       Ap = gp(6694),
+       yp = gp(1962),
+       sp = gp(1954),
+       Jp = gp(1875),
+       Lp = gp(9121),
+       kp = gp(7679),
+       Mp = gp(7670);
+     const np = [.5, 1, 2, 4, 8, 16];
+     var Xp = gp(42826);
```

#### 17. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L523-L524` → after: `L365-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L365-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L365-L372) · [Before (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L523-L524)

```diff
-       const Ex = new Set;
-       for (const Hx of xx) Ex.add(Hx.toLowerCase());
+       const op = pp.filter((pp => pp.endMs > pp.startMs)).sort(((pp, op) => pp.startMs - op.startMs)),
+         gp = [];
+       for (const Zp of op) {
+         const pp = gp.at(-1);
+         void 0 !== pp && Zp.startMs <= pp.endMs ? pp.endMs = Math.max(pp.endMs, Zp.endMs) : gp.push({
+           ...Zp
+         })
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L529-L578` → after: `L416-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L416-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L416-L478) · [Before (L529-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L529-L578)

```diff
-       var Ex, Hx;
-       let {
-         state: rx,
-         lobbyName: vx,
-         listed: Bx,
-         isListed: ox,
-         wG: fx,
-         qD: cx,
-         statusOf: Tx
-       } = xx;
-       const {
-         t: px,
-         selectedLanguage: hx
-       } = (0, Px.J)(), Zx = (0, Jx.j)(), jx = (0, Gx.m)("players"), Sx = null === jx.localId ? null : null !== (Ex = null === (Hx = jx.byId[jx.localId]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : null, dx = (0, Kx.useMemo)((() => (0, Ox.f)(Zx.friends, vx, rx.her … [truncated]
-         let {
-           refused: Ex,
- ... (34 more removed lines; see GitHub link above)
+       return [...pp].sort(((pp, op) => pp.startMs - op.startMs))
+     }
+ 
+     function Gp(pp, op) {
+       let gp = 1 / 0,
+         Zp = -1 / 0;
+       const Tp = pp => {
+         gp = Math.min(gp, pp), Zp = Math.max(Zp, pp)
+       };
+       for (const zp of [...pp.videoSegments, ...pp.telemetryChunks]) Tp(zp.startMs), Tp(zp.endMs);
+       for (const zp of pp.domEvents) Tp(op.toEpoch(zp.timestamp));
+       return gp < Zp ? {
+         startMs: gp,
+         endMs: Zp
+       } : {
+         startMs: 0,
+ ... (47 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L580` → after: `L480-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L480-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L480-L488) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L580)

```diff
-       }(Rx, ax, bx), Dx = (xx, Ex) => {
+         this.samples.sort(((pp, op) => pp.domMs - op.domMs))
+       }
+       toEpoch(pp) {
+         return pp + this.offsetAtDom(pp)
+       }
+       toDom(pp) {
+         return pp - this.offsetAtDom(pp)
+       }
+       offsetAtDom(pp) {
```

#### 20. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L582-L639` → after: `L490-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L490-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L490-L497) · [Before (L582-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L582-L639)

```diff
-         const vx = xx.toLowerCase(),
-           Bx = ux.get(vx),
-           cx = rx.here.find((xx => xx.name.toLowerCase() === vx)),
-           Px = rx.refused.find((xx => xx.name.toLowerCase() === vx)),
-           Zx = null !== (Hx = null === Tx || void 0 === Tx ? void 0 : Tx(xx)) && void 0 !== Hx ? Hx : null;
-         let jx = null;
-         Zx ? jx = (0, Xx.jsx)(qx, {
-           status: Zx
-         }) : Px ? jx = wx(px, hx.code, "lobbyManage:triedToJoinAgo", Px.at, Date.now()) : Bx && cx ? jx = px("lobbyManage:friendHere") : Bx ? jx = "online" === Bx.place ? px("lobbyManage:friendOnline") : px("lobbyManage:friend") : cx && (jx = px("lobbyManage:hereStatus"));
-         let Yx = null !== (Kx = null === Bx || void 0 === Bx ? void 0 : Bx.friend) && void 0 !== Kx ? Kx : (0, Ax.k)(xx, null);
-         return !Bx && null !== cx && void 0 !== cx && cx.id && (Yx = (0, tx.h)(cx.id, cx.name).playerSocialPreview), (0, Xx.jsx)(ix.d, {
-           playerSocialPreview: Yx,
-           isFriend: void 0 !== Bx,
-           hideFriendBadge: !0,
-           status: jx,
-           zIndex: Ex,
- ... (42 more removed lines; see GitHub link above)
+         let Zp = 0,
+           Tp = this.samples.length - 1;
+         for (; Zp < Tp;) {
+           const op = Math.ceil((Zp + Tp) / 2);
+           this.samples[op].domMs <= pp ? Zp = op : Tp = op - 1
+         }
+         return null !== (op = null === (gp = this.samples[Zp]) || void 0 === gp ? void 0 : gp.offsetMs) && void 0 !== op ? op : 0
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L642-L661` → after: `L510-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L510-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L510-L521) · [Before (L642-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L642-L661)

```diff
-     function sx(xx) {
-       let {
-         manage: Ex,
-         listing: Hx
-       } = xx;
-       const {
-         t: Kx
-       } = (0, Px.J)(), vx = (xx, Hx) => ((0, rx.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: xx
-       }), Ex.send({
-         type: "setListing",
-         field: xx,
-         value: Hx
-       }, `listing:${xx}`)), Bx = xx => {
-         const Hx = Ex.statusOf(`listing:${xx}`);
- ... (4 more removed lines; see GitHub link above)
+     function tp(pp, op, gp) {
+       return function(pp, op) {
+         const gp = [];
+         for (const Zp of pp) {
+           let pp = Zp.startMs;
+           for (const Tp of op) Tp.endMs <= pp || Tp.startMs >= Zp.endMs || (Tp.startMs > pp && gp.push({
+             startMs: pp,
+             endMs: Tp.startMs
+           }), pp = Math.max(pp, Tp.endMs));
+           pp < Zp.endMs && gp.push({
+             startMs: pp,
+             endMs: Zp.endMs
```

#### 22. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L663` → after: `L523-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L523-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L523-L549) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L663)

```diff
-         })
+         }
+         return gp
+       }(function(pp) {
+         const op = [];
+         for (const gp of pp) {
+           const pp = op.at(-1);
+           void 0 !== pp && gp.atMs - pp.endMs <= 5e3 ? pp.endMs = gp.atMs : op.push({
+             startMs: gp.atMs,
+             endMs: gp.atMs
+           })
+         }
+         return op
+       }(pp), mp([...op, ...gp])).filter((pp => pp.endMs - pp.startMs >= 1e3))
+     }
+ 
+     function ep(pp) {
+ ... (11 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L665-L700` → after: `L551-L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L551-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L551-L2050) · [Before (L665-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L665-L700)

```diff
-       return (0, Xx.jsxs)(Ux.e, {
-         className: "LobbyManageBox LobbyManageListing",
-         children: [(0, Xx.jsx)(Yx.e, {
-           label: Kx("lobbyManage:inWorldsList")
-         }), (0, Xx.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, Xx.jsx)("div", {
-             className: "SliderText",
-             children: Kx("lobbyManage:description")
-           }), (0, Xx.jsx)(Vx, {
-             value: Hx.description,
-             ariaLabel: Kx("lobbyManage:description"),
-             wide: !0,
-             onSave: xx => vx("description", xx)
-           })]
-         }), Bx("description"), (0, Xx.jsxs)("div", {
- ... (20 more removed lines; see GitHub link above)
+ 
+     function Np(pp) {
+       var op, gp;
+       const Zp = pp.data;
+       if (pp.type !== Xp.c.IncrementalSnapshot || (null === Zp || void 0 === Zp ? void 0 : Zp.source) !== Xp.g.MouseInteraction) return null;
+       const Tp = fp[null !== (op = Zp.type) && void 0 !== op ? op : -1],
+         zp = null !== Tp && void 0 !== Tp ? Tp : Kp[null !== (gp = Zp.type) && void 0 !== gp ? gp : -1];
+       return void 0 === zp ? null : {
+         kind: 1 === Zp.pointerType ? "touch" : zp,
+         change: void 0 === Tp ? -1 : 1
+       }
+     }
+ 
+     function po(pp) {
+       var op;
+       return pp.type === Xp.c.IncrementalSnapshot && (null === (op = pp.data) || void 0 === op ? void 0 : op.source) === Xp.g.Scroll
+ ... (1484 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L702` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2052) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L702)

```diff
-         }), Bx("colour")]
+         })]
```

#### 25. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L708-L710` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2076) · [Before (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L708-L710)

```diff
-         value: Ex,
-         ariaLabel: Hx,
-         onSave: rx
+         path: op
```

#### 26. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L712-L747` → after: `L2078-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2078-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2078-L2083) · [Before (L712-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L712-L747)

```diff
-       const vx = (0, Kx.useRef)(null),
-         Bx = (0, Kx.useRef)({
-           value: Ex,
-           onSave: rx
-         });
-       Bx.current = {
-         value: Ex,
-         onSave: rx
-       };
-       const ox = (0, Kx.useRef)(null),
-         fx = (0, Kx.useRef)(!1),
-         cx = xx => {
-           fx.current && xx.value !== Bx.current.value && xx.value !== ox.current && (ox.current = xx.value, Bx.current.onSave(xx.value))
-         };
-       return (0, Kx.useEffect)((() => {
-         vx.current && document.activeElement !== vx.current && (vx.current.value = Ex)
- ... (20 more removed lines; see GitHub link above)
+       return (0, ip.jsx)("svg", {
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, ip.jsx)("path", {
+           d: op
+         })
```

#### 27. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L753` → after: `L2094-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2094-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2094-L2096) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L753)

```diff
-         manage: Ex
+         label: op,
+         onClick: gp,
+         children: Zp
```

#### 28. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L755-L765` → after: `L2098-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2098-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2098-L2104) · [Before (L755-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L755-L765)

```diff
-       const {
-         lobbyName: Hx,
-         shownLobbyName: Kx
-       } = (0, Gx.m)("connectedGame");
-       return Ex.state.you.canSetVisibility && null !== Hx ? (0, Xx.jsx)(KE, {
-         manage: Ex,
-         lobbyName: Hx,
-         worldCode: null !== Kx && void 0 !== Kx ? Kx : Hx
-       }, Hx) : (0, Xx.jsx)(rE, {
-         manage: Ex,
-         lobbyName: null !== Hx && void 0 !== Hx ? Hx : ""
+       return (0, ip.jsx)("button", {
+         type: "button",
+         className: "brv-button",
+         title: op,
+         "aria-label": op,
+         onClick: gp,
+         children: Zp
```

#### 29. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L770` → after: `L2109-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2109-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2109-L2112) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L770)

```diff
-       return xx.map((xx => xx.toLowerCase())).sort().join(",")
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === pp ? document.exitFullscreen() : pp.requestFullscreen()).catch((pp => {
+         console.warn("Couldn't toggle fullscreen.", pp)
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L776-L778` → after: `L2117-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2117-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2117-L2122) · [Before (L776-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L776-L778)

```diff
-         manage: Hx,
-         lobbyName: vx,
-         worldCode: Bx
+         data: op,
+         className: gp,
+         autoPlay: Tp = !1,
+         options: zp,
+         labels: Op = Rg,
+         onController: Dp
```

#### 31. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L780-L790` → after: `L2124-L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2124-L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2124-L2128) · [Before (L780-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L780-L790)

```diff
-       const {
-         t: ox
-       } = (0, Px.J)(), {
-         settings: fx,
-         loading: cx,
-         change: Tx,
-         retry: px,
-         refresh: hx
-       } = (0, ex.e)(vx), Zx = (0, Jx.j)(), {
-         state: Sx
-       } = Hx, dx = (0, Kx.useRef)(fx);
+       const ap = (0, Zp.useRef)(null),
+         Bp = (0, Zp.useRef)(null),
+         Ip = (0, Zp.useRef)(zp);
+       Ip.current = zp;
+       const lp = (0, Zp.useRef)(Tp);
```

#### 32. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L792-L793` → after: `L2130-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2130-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2130-L2134) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L792-L793)

```diff
-       const Gx = HE(null !== (Ex = Sx.whitelist) && void 0 !== Ex ? Ex : []),
-         ax = null !== Sx.whitelist;
+       const bp = (0, Zp.useRef)(Dp);
+       bp.current = Dp;
+       const [jp, qp] = (0, Zp.useState)(null), [Cp, Up] = (0, Zp.useState)(null), [dp, Vp] = (0, Zp.useState)(!0), vp = () => {
+         Vp((pp => !pp))
+       };
```

#### 33. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L833-L836` → after: `L2137-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2137-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2137-L2152) · [Before (L833-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L833-L836)

```diff
-         if (null === fx) return [];
-         const Ex = null !== (xx = Sx.whitelist) && void 0 !== xx ? xx : [];
-         return [...Ex.filter((xx => (0, Ox.j)(fx.whitelist, xx))), ...fx.whitelist.filter((xx => !(0, Ox.j)(Ex, xx)))]
-       }), [fx, Sx.whitelist]), Qx = Hx.statusOf("mode");
+         ! function(pp) {
+           if (null !== pp.getElementById(eo)) return;
+           const op = pp.createElement("style");
+           op.id = eo, op.textContent = Ko, pp.head.appendChild(op)
+         }(document);
+         const gp = new ig(ap.current, op, Ip.current),
+           Zp = gp.subscribe(Up);
+         return qp(gp), null === (pp = bp.current) || void 0 === pp || pp.call(bp, gp), lp.current && gp.play(), Bp.current.focus({
+           preventScroll: !0
+         }), () => {
+           var pp;
+           Zp(), gp.destroy(), null === (pp = bp.current) || void 0 === pp || pp.call(bp, null)
+         }
+       }), [op]);
+       const Rp = null !== jp && jp.input.inputRecorded,
+         Fp = null === jp || null === Cp ? void 0 : jp.chapters.findLast((pp => jp.timeline.toPosition(pp.startMs) <= Cp.positionMs));
```

#### 34. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L838-L853` → after: `L2154-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2154-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2154-L2221) · [Before (L838-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L838-L853)

```diff
-         className: "LobbyManagePage",
-         children: [(0, Xx.jsxs)(Ux.e, {
-           className: "LobbyManageBox",
-           children: [(0, Xx.jsx)(Yx.e, {
-             label: ox("worldSocial:whoCanJoin")
-           }), null === fx && cx && (0, Xx.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, Xx.jsx)(jx.d, {})
-           }), null === fx && !cx && (0, Xx.jsx)(ux.i, {
-             className: "SmallTextLight",
-             onClick: px,
-             children: ox("worldSocial:loadFailed")
-           }), null !== fx && (0, Xx.jsx)(mx.d, {
-             visibility: fx.visibility,
-             onPick: xx => {
-               Ax(xx)
+         ref: Bp,
+         className: void 0 === gp ? "brv-player" : `brv-player ${gp}`,
+         tabIndex: 0,
+         onKeyDown: pp => {
+           if (pp.target instanceof HTMLSelectElement) return;
+           if (" " === pp.key && pp.target !== pp.currentTarget && pp.target instanceof HTMLButtonElement) return;
+           const op = function(pp) {
+             let {
+               key: op,
+               shiftKey: gp,
+               ctrlKey: Zp,
+               metaKey: Tp,
+               altKey: zp
+             } = pp;
+             if (Zp || Tp || zp) return null;
+             const Op = Number(op) - 1;
+ ... (52 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L855-L904` → after: `L2223-L2248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2223-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2223-L2248) · [Before (L855-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L855-L904)

```diff
-           }), Qx && (0, Xx.jsx)("div", {
-             className: "LobbyManageFieldError",
-             children: (0, Xx.jsx)(qx, {
-               status: Qx
-             })
-           }), null !== fx && "private" !== fx.visibility && (0, Xx.jsx)(Lx.e, {
-             worldCode: Bx,
-             message: null,
-             discordInvite: !1
-           })]
-         }), "whitelist" === (null === fx || void 0 === fx ? void 0 : fx.visibility) && (0, Xx.jsx)(Cx, {
-           state: Sx,
-           lobbyName: vx,
-           listed: bx,
-           isListed: xx => (0, Ox.j)(fx.whitelist, xx),
-           wG: (xx, Ex) => {
- ... (34 more removed lines; see GitHub link above)
+           }(pp);
+           null !== op && null !== jp && null !== Cp && (pp.preventDefault(), function(pp, op, gp, Zp) {
+             switch (op.type) {
+               case "togglePlay":
+                 pp.togglePlay();
+                 break;
+               case "seekBy":
+                 pp.seekBy(op.deltaMs);
+                 break;
+               case "stepFrame":
+                 pp.stepFrame(op.direction);
+                 break;
+               case "setSpeed":
+                 pp.setSpeed(op.speed);
+                 break;
+               case "chapter":
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L907-L910` → after: `L2261-L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2261-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2261-L2345) · [Before (L907-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L907-L910)

```diff
-           statusOf: xx => Hx.statusOf(`whitelist:${xx.toLowerCase()}`)
-         }), "public" === (null === fx || void 0 === fx ? void 0 : fx.visibility) && null !== Sx.listing && (0, Xx.jsx)(sx, {
-           manage: Hx,
-           listing: Sx.listing
+           children: [null !== Cp && null !== Cp.notice && (0, ip.jsx)("div", {
+             className: "brv-overlay",
+             children: Op[Cp.notice]
+           }), null !== jp && dp && Rp && (0, ip.jsx)(Sg, {
+             controller: jp,
+             labels: Op
+           })]
+         }), null !== jp && null !== Cp && (0, ip.jsxs)(ip.Fragment, {
+           children: [(0, ip.jsx)(Sp, {
+             controller: jp,
+             frames: jp.frames,
+             input: jp.input,
+             markers: jp.markers,
+             inactiveRanges: jp.inactiveRanges,
+             videoGaps: jp.videoGaps,
+             labels: Op
+ ... (69 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L918-L919` → after: `L2354-L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2354-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2354-L2357) · [Before (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L918-L919)

```diff
-         manage: Hx,
-         lobbyName: Kx
+         gameAnalyticsId: op,
+         recordingId: gp,
+         userContext: Tp,
+         autoPlay: zp
```

#### 38. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L923-L958` → after: `L2361-L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2361-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2361-L2411) · [Before (L923-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L923-L958)

```diff
-       } = (0, Px.J)(), {
-         state: Bx
-       } = Hx, ox = Tx(), fx = null !== (Ex = Bx.whitelist) && void 0 !== Ex ? Ex : [];
-       return (0, Xx.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, Xx.jsxs)(Ux.e, {
-           className: "LobbyManageBox",
-           children: [(0, Xx.jsx)(Yx.e, {
-             label: vx("worldSocial:whoCanJoin")
-           }), (0, Xx.jsx)("div", {
-             className: "LobbyManageModeText",
-             children: vx(`worldSocial:${Bx.visibility}`)
-           })]
-         }), "whitelist" === Bx.visibility && Bx.you.canEditWhitelist && (0, Xx.jsx)(Cx, {
-           state: Bx,
-           lobbyName: Kx,
- ... (20 more removed lines; see GitHub link above)
+       } = (0, Fp.D)(), [Dp, ap] = (0, Zp.useState)({
+         status: "loading"
+       }), [Bp, Ip] = (0, Zp.useState)(0), lp = (0, Zp.useMemo)((() => function(pp) {
+         return {
+           play: pp("studio:replayPlay"),
+           pause: pp("studio:replayPause"),
+           speed: pp("studio:replaySpeed"),
+           skipInactive: pp("studio:replaySkipIdle"),
+           fullscreen: pp("studio:replayFullscreen"),
+           tabHidden: pp("studio:replayTabHidden"),
+           videoFailed: pp("studio:replayVideoFailed"),
+           nothingToShow: pp("studio:replayNothingToShow"),
+           videoGap: pp("studio:replayVideoGap"),
+           error: pp("general:error"),
+           graphicsCrash: pp("studio:replayMarkerGraphicsCrash"),
+           death: pp("studio:replayMarkerDeath"),
+ ... (35 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L960-L976` → after: `L2413-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2413-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2413-L2445) · [Before (L960-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L960-L976)

```diff
-           qD: async xx => {
-             (0, rx.reportAnalyticsClick)({
-               id: "lobby_manage.whitelist_add",
-               value: "field"
-             });
-             const Ex = await Hx.send({
-               type: "whitelistAdd",
-               names: [xx]
-             }, "whitelist-field");
-             return Ex.ok ? {
-               ok: !0
-             } : {
-               ok: !1,
-               error: (0, Xx.jsx)(Dx.c, {
-                 text: Ex.message
-               })
- ... (1 more removed lines; see GitHub link above)
+           wait: pp => new Promise((op => {
+             setTimeout(op, pp)
+           })),
+           isCancelled: () => pp
+         }).then((op => {
+           if (!pp && null !== op) {
+             const pp = (0, Lp.s)(op.replay, op.domEvents, (pp => Op("studio:replayVisit", {
+               number: pp
+             })));
+             ap({
+               status: "loaded",
+               value: pp
+             })
+           }
+         })).catch((op => {
+           console.error("Failed to load studio replay", op), pp || ap({
+ ... (17 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L978-L981` → after: `L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2447) · [Before (L978-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L978-L981)

```diff
-           statusOf: xx => Hx.statusOf(`whitelist:${xx.toLowerCase()}`)
-         }), "public" === Bx.visibility && null !== Bx.listing && (0, Xx.jsx)(sx, {
-           manage: Hx,
-           listing: Bx.listing
+           children: Op("general:tryAgain")
```

#### 41. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L985-L989` → after: `L2457-L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2457-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2457-L2458) · [Before (L985-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L985-L989)

```diff
-     var vE = Hx(9104),
-       BE = Hx(1670);
-     const oE = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
-     const fE = (0, Kx.memo)((function(xx) {
-       var Ex;
+ 
+     function ng(pp) {
```

#### 42. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L991-L997` → after: `L2460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2460) · [Before (L991-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L991-L997)

```diff
-         rule: Hx,
-         value: Kx,
-         status: rx,
-         pending: vx,
-         hiddenNames: Bx,
-         pC: ox,
-         onAction: fx
+         onPlay: op
```

#### 43. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1001-L1052` → after: `L2464-L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2464-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2464-L2473) · [Before (L1001-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1001-L1052)

```diff
-       } = (0, Px.J)(), Tx = xx => ox(Hx, xx), px = (xx, Ex) => {
-         fx(Hx, xx, Ex)
-       }, hx = nx(cx, Hx.label, Bx), Zx = Hx.info ? nx(cx, Hx.info, Bx) : void 0, jx = Hx.placeholder ? nx(cx, Hx.placeholder, Bx) : void 0, Yx = (null !== (Ex = Hx.options) && void 0 !== Ex ? Ex : []).map((xx => ({
-         value: xx.value,
-         label: nx(cx, xx.label, Bx)
-       }))), Sx = Math.max(0, ...Yx.map((xx => function(xx) {
-         let Ex = 0;
-         for (const Hx of xx) Ex += oE.test(Hx) ? 2 : 1;
-         return Ex
-       }(xx.label)))), dx = rx && (0, Xx.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, Xx.jsx)(qx, {
-           status: rx
-         })
-       }), Gx = (0, Xx.jsxs)("div", {
-         className: "SliderText",
- ... (36 more removed lines; see GitHub link above)
+       } = (0, Fp.D)();
+       return (0, ip.jsx)("button", {
+         type: "button",
+         className: "StudioReplayPlaceholder",
+         "aria-label": gp("general:play"),
+         onClick: op,
+         children: (0, ip.jsx)("span", {
+           className: "StudioReplayPlaceholderPlay",
+           children: (0, ip.jsx)(Jp.e, {
+             name: "play"
```

#### 44. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1054-L1095` → after: `L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2475) · [Before (L1054-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1054-L1095)

```diff
-         }), ("number" === Hx.kind || "text" === Hx.kind) && (0, Xx.jsx)(Vx, {
-           value: null === Kx ? "" : String(Kx),
-           placeholder: jx,
-           ariaLabel: hx,
-           onSave: xx => {
-             const Ex = xx.trim(),
-               Kx = Number(Ex);
-             return Tx("number" === Hx.kind && "" !== Ex && Number.isFinite(Kx) ? Kx : Ex)
-           }
-         }), "action" === Hx.kind && (0, Xx.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [Yx.length > 3 && (0, Xx.jsx)(bx.d, {
-             options: Yx,
-             value: {
-               value: "",
-               label: null !== jx && void 0 !== jx ? jx : hx
- ... (26 more removed lines; see GitHub link above)
+         })
```

#### 45. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1097` → after: `L2477-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2477-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2477-L2504) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1097)

```diff
-     }));
+     }
+     var Xg = gp(1607);
+     const mg = Lp.K.replay,
+       Wg = Lp.K.filters,
+       cg = Lp.K.endedAt,
+       Gg = {
+         newPlayers: "studio:replaysFilterNewPlayers",
+         quickQuits: "studio:replaysFilterQuickQuits",
+         neverMoved: "studio:replaysFilterNeverMoved",
+         leftAfterDying: "studio:replaysFilterLeftAfterDying",
+         unboundKeys: "studio:replaysFilterUnboundKeys",
+         lowFps: "studio:replaysFilterLowFps",
+         mobile: "studio:replaysFilterMobile",
+         chromebooks: "studio:replaysFilterChromebooks",
+         errors: "studio:replaysFilterErrors"
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1101-L1103` → after: `L2508-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2508-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2508-L2510) · [Before (L1101-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1101-L1103)

```diff
-         names: Ex,
-         pending: Hx,
-         onAction: rx
+         item: op,
+         selected: gp,
+         onSelect: Zp
```

#### 47. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1107-L1114` → after: `L2514-L2522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2514-L2522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2514-L2522) · [Before (L1107-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1107-L1114)

```diff
-       } = (0, Px.J)(), Bx = (0, Kx.useRef)(null), [ox, fx] = (0, Kx.useState)(""), cx = () => {
-         const xx = ox.trim();
-         "" !== xx && (rx(xx, "add"), Bx.current && (Bx.current.value = ""), fx(""))
-       };
-       return (0, Xx.jsxs)("div", {
-         className: "LobbyManageNames",
-         children: [Ex.map((xx => (0, Xx.jsxs)("div", {
-           className: "LobbyManageName",
+       } = (0, Fp.D)(), Op = (0, Lp.n)(op);
+       return (0, ip.jsxs)("button", {
+         type: "button",
+         className: zp()("StudioReplayListItem", {
+           StudioReplayListItemSelected: gp
+         }),
+         onClick: Zp,
+         children: [(0, ip.jsxs)("div", {
+           className: "StudioReplayListItemTop",
```

#### 48. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1116-L1146` → after: `L2524-L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2524-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2524-L2527) · [Before (L1116-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1116-L1146)

```diff
-             className: "LobbyManageNameText",
-             children: xx
-           }), (0, Xx.jsx)(ux.i, {
-             className: "LobbyManageIconButton SmallTextLight",
-             ariaLabel: vx("lobbyManage:removeName", {
-               name: xx
-             }),
-             disabled: Hx,
-             onClick: () => {
-               rx(xx, "remove")
-             },
-             children: (0, Xx.jsx)(Zx.c, {
-               name: "xmark"
-             })
-           })]
-         }, xx))), (0, Xx.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+             children: (0, Lp.i)(op.startedAtMs)
+           }), (0, ip.jsx)("span", {
+             className: "StudioReplayListItemDuration",
+             children: rp(op.inGameDurationMs)
```

#### 49. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1197-L1198` → after: `L2541-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2541-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2541-L2543) · [Before (L1197-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1197-L1198)

```diff
-         manage: Ex,
-         rowsShown: Hx
+         gameAnalyticsId: op,
+         userContext: gp,
+         availability: Zp
```

#### 50. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1202-L1228` → after: `L2547-L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2547-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2547-L2557) · [Before (L1202-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1202-L1228)

```diff
-       } = (0, Px.J)(), Bx = (0, Gx.m)("hiddenPlayerNames"), {
-         rules: ox
-       } = Ex.state, fx = Tx(), cx = xx => {
-         const Ex = fx.get(xx.key);
-         return void 0 === Ex ? xx.value : Ex
-       }, px = pE(ox, cx), [hx] = (0, Kx.useState)((() => hE(px).map((xx => xx.key)))), Zx = Hx === 1 / 0 ? null : new Set(hx.slice(0, Hx)), jx = xx => null === Zx || Zx.has(xx.key), {
-         hold: Sx
-       } = fx, dx = (0, Kx.useCallback)(((xx, Hx) => {
-         (0, rx.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
-           value: xx.key
-         });
-         const Kx = Ex.send({
-           type: "setRule",
-           key: xx.key,
-           value: Hx
- ... (11 more removed lines; see GitHub link above)
+       } = (0, Fp.D)();
+       return "on" === Zp ? (0, ip.jsx)(ug, {
+         gameAnalyticsId: op,
+         userContext: gp
+       }) : "failed" === Zp ? (0, ip.jsxs)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: [(0, ip.jsx)(Jp.e, {
+           name: "face-dizzy"
+         }), Tp("studio:replaysStartFailed"), (0, ip.jsx)(sp.Y, {
+           onClick: () => {
+             Rp.b.startNow()
```

#### 51. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1230-L1274` → after: `L2559-L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2559-L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2559-L2563) · [Before (L1230-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1230-L1274)

```diff
-           ...void 0 === Kx ? {} : {
-             op: Kx
-           }
-         }, `rule:${xx.key}`, void 0 === Kx ? vx("lobbyManage:setJustNow") : void 0)
-       }), [Ex, vx]), ax = xx => {
-         const Hx = `rule:${xx.key}`;
-         return (0, Xx.jsx)(fE, {
-           rule: xx,
-           value: cx(xx),
-           status: Ex.statusOf(Hx),
-           pending: Ex.isPending(Hx),
-           hiddenNames: Bx,
-           pC: dx,
-           onAction: ux
-         }, xx.key)
-       };
- ... (29 more removed lines; see GitHub link above)
+           children: Tp("general:tryAgain")
+         })]
+       }) : (0, ip.jsx)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: (0, ip.jsx)(yp.d, {})
```

#### 52. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1325` → after: `L2570-L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2570-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2570-L2571) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1325)

```diff
-         page: Ex
+         gameAnalyticsId: Tp,
+         userContext: Op
```

#### 53. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1329-L1356` → after: `L2575-L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2575-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2575-L2594) · [Before (L1329-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1329-L1356)

```diff
-       } = (0, Px.J)(), Kx = ZE[Ex];
-       return (0, Xx.jsxs)(Xx.Fragment, {
-         children: [(0, Xx.jsx)(Zx.c, {
-           name: Kx.icon
-         }), " ", (0, Xx.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: Hx(Kx.title)
-         })]
-       })
-     }
- 
-     function dE(xx) {
-       var Ex;
-       const {
-         t: Hx
-       } = (0, Px.J)(), {
- ... (12 more removed lines; see GitHub link above)
+       } = (0, Fp.D)(), ap = function(pp, op) {
+         const {
+           t: gp
+         } = (0, Fp.D)(), [Tp, zp] = (0, Zp.useState)({
+           status: "loading"
+         });
+         return (0, Zp.useEffect)((() => {
+           let Zp = !1;
+           return zp({
+             status: "loading"
+           }), Lg.d.listReplays(op, pp).then((pp => {
+             Zp || zp({
+               status: "loaded",
+               value: pp
+             })
+           })).catch((pp => {
+ ... (4 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1358` → after: `L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2596) · [Before (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1358)

```diff
-             xx = !1
+             Zp = !0
```

#### 55. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1360-L1494` → after: `L2598-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2598-L2599) · [Before (L1360-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1360-L1494)

```diff
-         }), [Hx, vx]), vx ? 1 / 0 : Hx
-       }(1, nx.length), Dx = nx.slice(0, wx), Fx = new Set(Dx), qx = wx < nx.length, gx = qx ? Dx.filter((xx => "rules" === xx)).length * jE : 1 / 0, Vx = (0, Kx.useRef)(xx.focusRequest);
-       Vx.current = xx.focusRequest;
-       const Ix = xx => {
-           Gx.current = xx, jx(xx)
-         },
-         lx = () => {
-           var xx, Ex;
-           fx.current.style.scrollPaddingTop = `${null!==(xx=null===(Ex=Tx.current)||void 0===Ex?void 0:Ex.offsetHeight)&&void 0!==xx?xx:0}px`
-         },
-         yx = xx => {
-           const Ex = fx.current,
-             Hx = px.current.get(xx);
-           if (void 0 === Hx) return;
-           const Kx = document.activeElement,
-             rx = Vx.current,
- ... (119 more removed lines; see GitHub link above)
+         }), [pp]), Tp
+       }(Tp, Op), [Bp, Ip] = (0, Ap.i)(), lp = (0, Lp.G)(Bp.get(Wg)), bp = (0, Lp.E)(Bp.get(cg)), jp = Bp.get(mg), qp = "loaded" === ap.status ? (0, Lp.e)(ap.value.recordings, lp, bp) : [], Cp = "loaded" === ap.status ? (0, Lp.O)(ap.value.recordings, qp, jp) : [], Up = null !== (o … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1496-L1499` → after: `L2601-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2601-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2601-L2606) · [Before (L1496-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1496-L1499)

```diff
-     function GE(xx) {
-       return void 0 === (null === xx || void 0 === xx ? void 0 : xx.page) ? null : {
-         page: xx.page,
-         seq: xx.seq
+       function np(pp) {
+         pp === rp && pp === Up || (Mp.current = null, Rp.current = !0, vp(!0), dp(pp), Ip((op => {
+           (0, Ap.f)(op, mg, pp)
+         }), {
+           push: !0
+         }))
```

#### 57. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1503-L1524` → after: `L2609-L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2609-L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2609-L2651) · [Before (L1503-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1503-L1524)

```diff
-     function uE(xx) {
-       let {
-         leaderboard: Ex
-       } = xx;
-       const Hx = function() {
-           const xx = (0, fx.l)("lobbyManage"),
-             [Ex, Hx] = (0, Kx.useReducer)((xx => xx + 1), 0),
-             [rx] = (0, Kx.useState)((() => new cx.d(Hx)));
-           return (0, Kx.useEffect)((() => {
-             const xx = rx.nextDeadline();
-             if (null === xx) return;
-             const Ex = setTimeout((() => {
-               rx.expire(Date.now()), Hx()
-             }), Math.max(0, xx - Date.now()));
-             return () => {
-               clearTimeout(Ex)
- ... (6 more removed lines; see GitHub link above)
+       function Xp(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         Up !== rp && (Mp.current = Up), Ip((gp => {
+           (0, Ap.f)(gp, mg, Up), (0, Ap.f)(gp, Wg, (0, Lp.h)(pp)), op && (0, Ap.f)(gp, cg, null)
+         }))
+       }
+       if ((0, Zp.useEffect)((() => {
+           null !== jp && jp !== Mp.current && dp(jp)
+         }), [jp]), (0, Zp.useEffect)((() => {
+           Rp.current && null !== Sp.current && (Rp.current = !1, Sp.current.scrollIntoView({
+             block: "nearest",
+             behavior: "smooth"
+           }))
+         }), [rp, ap.status]), "loading" === ap.status) return (0, ip.jsx)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: (0, ip.jsx)(yp.d, {})
+ ... (27 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1526-L1528` → after: `L2653-L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2653-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2653-L2663) · [Before (L1526-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1526-L1528)

```diff
-             statusOf: xx => rx.statusOf(xx, Date.now()),
-             showStatus: (xx, Ex) => {
-               rx.show(xx, Ex)
+             children: [Dp("studio:replaysFilterEndedAt", {
+               minutes: (0, kp.u)(bp.minute, bp.orLonger ? bp.minute : 1 / 0)
+             }), (0, ip.jsx)(Jp.e, {
+               name: "xmark"
+             })]
+           }), cp.map((pp => (0, ip.jsx)(sp.Y, {
+             active: lp.includes(pp),
+             onClick: () => {
+               ! function(pp) {
+                 Xp(lp.includes(pp) ? lp.filter((op => op !== pp)) : [...lp, pp])
+               }(pp)
```

#### 59. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1530-L1556` → after: `L2665-L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2665-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/322.js#L2665-L2709) · [Before (L1530-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/322.js#L1530-L1556)

```diff
-             isPending: xx => rx.isPending(xx)
-           }), [xx, Ex, rx])
-         }(),
-         Tx = (0, ox.g)((0, vx.c)()),
-         px = (0, Bx.l)(),
-         [hx, Px] = (0, Kx.useState)((() => GE(px))),
-         [Zx, jx] = (0, Kx.useState)(null);
-       return (0, Kx.useEffect)((() => {
-         null === px && (0, rx.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, Kx.useEffect)((() => {
-         null !== px && (Px((xx => (null === xx || void 0 === xx ? void 0 : xx.seq) === px.seq ? xx : GE(px))), void 0 !== px.focusName && "players" === px.page ? jx({
-           name: px.focusName,
-           seq: px.seq
- ... (11 more removed lines; see GitHub link above)
+             children: Dp(Gg[pp])
+           }, pp))), Wp > 0 && (0, ip.jsx)("span", {
+             className: "StudioReplaysQuota",
+             children: Dp("studio:replaysQuota", {
+               count: Wp
+             })
+           })]
+         }), (0, ip.jsxs)("div", {
+           className: "StudioReplaysBody",
+           children: [(0, ip.jsxs)("div", {
+             className: "StudioReplaysList",
+             children: [0 === qp.length && (0, ip.jsxs)("div", {
+               className: "StudioReplaysListEmpty",
+               children: [Dp("studio:replaysNoMatch"), (0, ip.jsx)(sp.Y, {
+                 onClick: () => {
+                   Xp([], !0)
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   43457: (xx, Ex, Hx) => {
+   42826: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L7-L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L8-L10) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L7-L12)

```diff
-       f: () => Kx,
-       j: () => cx,
-       k: () => rx,
-       o: () => Bx,
-       r: () => ox,
-       s: () => fx
+       g: () => MO,
+       h: () => nO,
+       j: () => Ia
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L14-L21` → after: `L12-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L12-L40) · [Before (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L14-L21)

```diff
-     const Kx = 1.001,
-       rx = .501,
-       vx = .025,
-       Bx = .75,
-       ox = .375,
-       fx = 1 - (1 - Bx) / (1 - ox);
-     const cx = .08,
-       Tx = 4;
+     var Zp, Tp = Object.defineProperty,
+       zp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Tp(pp, op, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: gp
+       }) : pp[op] = gp)(pp, "symbol" !== typeof op ? op + "" : op, gp),
+       Op = Object.defineProperty,
+       Dp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Op(pp, op, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: gp
+       }) : pp[op] = gp)(pp, "symbol" !== typeof op ? op + "" : op, gp),
+       ap = (pp => (pp[pp.Document = 0] = "Document", pp[pp.DocumentType = 1] = "DocumentType", pp[pp.Element = 2] = "Element", pp[pp.Text = 3] = "Text", pp[pp.CDATA = 4] = "CDATA", pp[pp.Comment = 5] = "Comment", pp))(ap || {});
+     const Bp = {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L23-L38` → after: `L42-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L42-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L42-L68) · [Before (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L23-L38)

```diff
-     function px() {
-       const xx = rx,
-         Ex = vx,
-         Hx = xx - Ex / 2,
-         Kx = (2 * xx - 2 * Ex) / (2 * Tx - 1),
-         Bx = [];
-       for (const rx of [-Hx, Hx])
-         for (const vx of [-Hx, Hx])
-           for (let Hx = 0; Hx < Tx; Hx++) {
-             const ox = -xx + Ex + Kx * (2 * Hx + .5);
-             Bx.push([Kx, Ex, Ex, ox, rx, vx]), Bx.push([Ex, Kx, Ex, rx, ox, vx]), Bx.push([Ex, Ex, Kx, rx, vx, ox])
-           }
-       for (const rx of [-Hx, Hx])
-         for (const xx of [-Hx, Hx])
-           for (const Kx of [-Hx, Hx]) Bx.push([Ex, Ex, Ex, rx, xx, Kx]);
-       return Bx
+     function jp(pp) {
+       if (lp[pp]) return lp[pp];
+       const op = globalThis[pp],
+         gp = op.prototype,
+         Zp = pp in Bp ? Bp[pp] : void 0,
+         Tp = Boolean(Zp && Zp.every((pp => {
+           var op, Zp;
+           return Boolean(null == (Zp = null == (op = Object.getOwnPropertyDescriptor(gp, pp)) ? void 0 : op.get) ? void 0 : Zp.toString().includes("[native code]"))
+         }))),
+         zp = pp in Ip ? Ip[pp] : void 0,
+         Op = Boolean(zp && zp.every((pp => {
+           var op;
+           return "function" === typeof gp[pp] && (null == (op = gp[pp]) ? void 0 : op.toString().includes("[native code]"))
+         })));
+       if (Tp && Op && !globalThis.Zone) return lp[pp] = op.prototype, op.prototype;
+       try {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L40-L60` → after: `L70-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L70-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L70-L160) · [Before (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L40-L60)

```diff
-   },
-   43500: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       A: () => ux,
-       E: () => hx,
-       H: () => jx,
-       L: () => Sx,
-       P: () => rx,
-       b: () => Tx,
-       c: () => fx,
-       f: () => Gx,
-       i: () => cx,
-       j: () => ox,
-       k: () => Bx,
-       n: () => vx,
-       q: () => Px,
- ... (5 more removed lines; see GitHub link above)
+     const qp = {};
+ 
+     function Cp(pp, op, gp) {
+       var Zp, Tp;
+       const zp = null == (Zp = qp[pp]) ? void 0 : Zp[gp];
+       if (zp) return zp.call(op);
+       const Op = jp(pp),
+         Dp = null == (Tp = Object.getOwnPropertyDescriptor(Op, gp)) ? void 0 : Tp.get;
+       return Dp ? ((qp[pp] || (qp[pp] = {}))[gp] = Dp, Dp.call(op)) : op[gp]
+     }
+     const ip = {};
+ 
+     function Up(pp, op, gp) {
+       const Zp = `${pp}.${String(gp)}`;
+       if (ip[Zp]) return ip[Zp].bind(op);
+       const Tp = jp(pp)[gp];
+ ... (75 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L63` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L163) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L63)

```diff
-       return Math.floor(xx).toLocaleString("en-US")
+       return pp.nodeType === pp.ELEMENT_NODE
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L74-L75` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L167-L168) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L74-L75)

```diff
-       const Ex = xx.split("|")[0];
-       return (0, Kx.j)(Ex) ? Ex === Kx.c ? "cryo" : "water" : null
+       const op = pp && "host" in pp && "mode" in pp && dp.host(pp) || null;
+       return Boolean(op && "shadowRoot" in op && dp.shadowRoot(op) === pp)
```

#### 8. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L88-L105` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L172) · [Before (L88-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L88-L105)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const Hx = Ex ? function(xx, Ex, Hx) {
-         const Kx = Px.findIndex((Kx => {
-           let [rx, vx, Bx] = Kx;
-           return rx === xx && vx === Ex && Bx === Hx
-         }));
-         return Kx < 0 ? 0 : 1 << Kx
-       }(Ex[0], Ex[1], Ex[2]) : 0;
-       return "maker" === xx ? {
-         kind: xx,
-         faces: Hx
-       } : "user" === xx ? {
-         kind: xx,
-         faces: Zx & ~Hx
-       } : {
-         kind: xx,
- ... (2 more removed lines; see GitHub link above)
+       return "[object ShadowRoot]" === Object.prototype.toString.call(pp)
```

#### 9. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L109` → after: `L176-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L176-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L176-L186) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L109)

```diff
-       return "pipe" === xx || "tank" === xx || "maker" === xx
+       try {
+         const gp = pp.rules || pp.cssRules;
+         if (!gp) return null;
+         let Zp = pp.href;
+         !Zp && pp.ownerNode && (Zp = pp.ownerNode.baseURI);
+         const Tp = Array.from(gp, (pp => Fp(pp, Zp))).join("");
+         return (op = Tp).includes(" background-clip: text;") && !op.includes(" -webkit-background-clip: text;") && (op = op.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), op
+       } catch (gp) {
+         return null
+       }
+       var op
```

#### 10. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L112-L166` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L189-L204) · [Before (L112-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L112-L166)

```diff
-     function Sx(xx, Ex, Hx) {
-       return 0 !== (xx.faces & 1 << Hx) && 0 !== (Ex.faces & 1 << (1 ^ Hx)) && (Yx(xx.kind) || Yx(Ex.kind))
-     }
-     const dx = (xx, Ex, Hx, Kx) => ({
-         input: xx,
-         inputAmount: Kx,
-         output: Ex,
-         outputAmount: Hx
-       }),
-       Gx = {
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
- ... (39 more removed lines; see GitHub link above)
+     function Fp(pp, op) {
+       if (function(pp) {
+           return "styleSheet" in pp
+         }(pp)) {
+         let op;
+         try {
+           op = Rp(pp.styleSheet) || function(pp) {
+             const {
+               cssText: op
+             } = pp;
+             if (op.split('"').length < 3) return op;
+             const gp = ["@import", `url(${JSON.stringify(pp.href)})`];
+             return "" === pp.layerName ? gp.push("layer") : pp.layerName && gp.push(`layer(${pp.layerName})`), pp.supportsText && gp.push(`supports(${pp.supportsText})`), pp.media.length && gp.push(pp.media.mediaText), gp.join(" ") + ";"
+           }(pp)
+         } catch (gp) {
+           op = pp.cssText
```

#### 11. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L168` → after: `L206-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L206-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L206-L260) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L168)

```diff
-       };
+         return pp.styleSheet.href ? cp(op, pp.styleSheet.href) : op
+       } {
+         let gp = pp.cssText;
+         return function(pp) {
+           return "selectorText" in pp
+         }(pp) && pp.selectorText.includes(":") && (gp = function(pp) {
+           const op = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
+           return pp.replace(op, "$1\\$2")
+         }(gp)), op ? cp(gp, op) : gp
+       }
+     }
+     class Ap {
+       constructor() {
+         Dp(this, "idNodeMap", new Map), Dp(this, "nodeMetaMap", new WeakMap)
+       }
+       getId(pp) {
+ ... (39 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L170-L171` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L262-L263) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L170-L171)

```diff
-     function ux(xx, Ex) {
-       return 1e3 * (null !== Ex && void 0 !== Ex ? Ex : 0) / xx.opMs
+     function yp() {
+       return new Ap
```

#### 13. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L175-L177` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L267-L276) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L175-L177)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const Hx = ux(Gx["Coolant Mixer"], px) * Ex;
-       return xx <= 0 ? 0 : Math.ceil(xx / Hx - 1e-9)
+       let {
+         element: op,
+         maskInputOptions: gp,
+         tagName: Zp,
+         type: Tp,
+         value: zp,
+         maskInputFn: Op
+       } = pp, Dp = zp || "";
+       const ap = Tp && Jp(Tp);
+       return (gp[Zp.toLowerCase()] || ap && gp[ap]) && (Dp = Op ? Op(Dp, op) : "*".repeat(Dp.length)), Dp
```

#### 14. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L208-L209` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L280) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L208-L209)

```diff
-       let [Ex, Hx] = xx;
-       return [-Hx, Ex]
+       return pp.toLowerCase()
```

#### 15. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L212-L213` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L284-L286) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L212-L213)

```diff
-     function px(xx, Ex) {
-       return xx[0] === Ex[0] && xx[1] === Ex[1]
+     function kp(pp) {
+       const op = pp.type;
+       return pp.hasAttribute("data-rr-is-password") ? "password" : op ? Jp(op) : null
```

#### 16. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L217` → after: `L290-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L290-L297) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L217)

```diff
-       return xx[0] * Ex[0] + xx[1] * Ex[1] === 0
+       let gp;
+       try {
+         gp = new URL(pp, op ?? window.location.href)
+       } catch (Tp) {
+         return null
+       }
+       const Zp = gp.pathname.match(/\.([0-9a-z]+)(?:$)/i);
+       return (null == Zp ? void 0 : Zp[1]) ?? null
```

#### 17. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L219-L225` → after: `L299-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L299-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L299-L302) · [Before (L219-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L219-L225)

```diff
-     const Px = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
-     var Zx = Hx(12133);
+     const np = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
+       Xp = /^(?:[a-z+]+:)?\/\//i,
+       mp = /^www\..*/i,
+       Wp = /^(data:)([^,]*),(.*)/i;
```

#### 18. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L227-L228` → after: `L304-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L304-L319) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L227-L228)

```diff
-     function jx(xx, Ex, Hx, Kx, rx) {
-       return Ex < Zx.q || Ex >= Zx.q + Zx.s || Math.floor(xx / Zx.z) === Math.floor(Kx / Zx.z) && Math.floor(Hx / Zx.z) === Math.floor(rx / Zx.z)
+     function cp(pp, op) {
+       return (pp || "").replace(np, ((pp, gp, Zp, Tp, zp, Op) => {
+         const Dp = Zp || zp || Op,
+           ap = gp || Tp || "";
+         if (!Dp) return pp;
+         if (Xp.test(Dp) || mp.test(Dp)) return `url(${ap}${Dp}${ap})`;
+         if (Wp.test(Dp)) return `url(${ap}${Dp}${ap})`;
+         if ("/" === Dp[0]) return `url(${ap}${function(pp){let op="";return op=pp.indexOf("//")>-1?pp.split("/").slice(0,3).join("/"):pp.split("/")[0],op=op.split("?")[0],op}(op)+Dp}${ap})`;
+         const Bp = Dp.split("#")[0],
+           Ip = Dp.substring(Bp.length),
+           lp = op.split("#")[0].split("/"),
+           bp = Bp.split("/");
+         lp.pop();
+         for (const op of bp) "." !== op && (".." === op ? lp.pop() : lp.push(op));
+         return `url(${ap}${lp.join("/")}${Ip}${ap})`
+       }))
```

#### 19. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L230-L242` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L321-L323) · [Before (L230-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L230-L242)

```diff
-     const Yx = "Splitter",
-       Sx = "Sorting Gate",
-       dx = new Set(Zx.L),
-       Gx = new Set([...Zx.L, "Belt Loader", "Fast Loader", Sx]),
-       ux = new Set(Zx.w),
-       ax = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 0, 1],
-         [0, 0, -1],
-         [0, 1, 0],
-         [0, -1, 0]
-       ];
+     const Gp = "(?:/\\*[^*]*\\*/)|[\\s;]",
+       wp = new RegExp(`${Gp}|\\b(0)px?`, "g"),
+       Pp = new RegExp(Gp, "g");
```

#### 20. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L245-L246` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L326) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L245-L246)

```diff
-       var Ex, Hx;
-       return null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : ""
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? pp.replace(Pp, "") : pp.replace(wp, "$1")
```

#### 21. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L249-L250` → after: `L329-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L329-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L329-L378) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L249-L250)

```diff
-     function tx(xx) {
-       return Rx(xx) === Zx.h && (0, Zx.U)(Kx.h[xx].name)
+     function Yp(pp, op) {
+       return function(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Zp = Array.from(op.childNodes),
+           Tp = [];
+         let zp = 0;
+         if (Zp.length > 1 && pp && "string" === typeof pp) {
+           let op = Hp(pp, gp);
+           const Op = op.length / pp.length;
+           for (let Dp = 1; Dp < Zp.length; Dp++)
+             if (Zp[Dp].textContent && "string" === typeof Zp[Dp].textContent) {
+               const ap = Hp(Zp[Dp].textContent, gp),
+                 Bp = 100;
+               let Ip = 3;
+               for (; Ip < ap.length && (ap[Ip].match(/[a-zA-Z0-9]/) || -1 !== ap.indexOf(ap.substring(0, Ip), 1)); Ip++);
+               for (; Ip < ap.length; Ip++) {
+ ... (34 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L252-L259` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L380-L381) · [Before (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L252-L259)

```diff
-     var Ax = Hx(12099),
-       bx = Hx(12117);
-     const Qx = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
+     let xp = 1;
+     const Qp = new RegExp("[^a-z0-9-_:]");
```

#### 23. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L261-L267` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L383-L384) · [Before (L261-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L261-L267)

```diff
-     function nx(xx) {
-       var Ex, Hx;
-       const rx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta;
-       return (null === rx || void 0 === rx ? void 0 : rx.rootName) !== bx.o ? null : {
-         rot: null !== (Hx = rx.rot) && void 0 !== Hx ? Hx : 1,
-         half: (0, bx.e)(rx.rootName, rx.metaStr)
-       }
+     function Ep() {
+       return xp++
```

#### 24. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L270-L271` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L391-L392) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L270-L271)

```diff
-     function wx(xx, Ex, Hx, Kx) {
-       return nx(xx(Ex, Hx, Kx))
+     function Np(pp, op) {
+       return op && "" !== op.trim() ? oo(pp, op) : op
```

#### 25. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L274-L275` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L395-L396) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L274-L275)

```diff
-     function Dx(xx, Ex) {
-       return null !== Ex ? (0, bx.b)(bx.o, xx, Ex) : 1 === xx ? bx.o : `${bx.o}|meta|rot${xx}`
+     function po(pp) {
+       return Boolean("svg" === pp.tagName || pp.ownerSVGElement)
```

#### 26. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L278-L284` → after: `L399-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L399-L404) · [Before (L278-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L278-L284)

```diff
-     function Fx(xx, Ex, Hx, Kx, rx) {
-       let {
-         rot: vx,
-         half: Bx
-       } = rx;
-       const [ox, fx] = (0, bx.k)(vx, Bx), cx = wx(xx, Ex + ox, Hx, Kx + fx);
-       return null !== cx && cx.rot === vx && cx.half === bx.p[Bx]
+     function oo(pp, op) {
+       let gp = Kp.get(pp);
+       if (gp || (gp = pp.createElement("a"), Kp.set(pp, gp)), op) {
+         if (op.startsWith("blob:") || op.startsWith("data:")) return op
+       } else op = "";
+       return gp.setAttribute("href", op), gp.href
```

#### 27. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L286-L362` → after: `L406-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L406-L409) · [Before (L286-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L286-L362)

```diff
-     var Xx = Hx(12166);
-     var qx = Hx(43492);
-     const gx = [new class {
-       constructor() {
-         this.reshapeOffsets = Px
-       }
-       handles(xx) {
-         var Ex;
-         return "Stairs" === (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.model)
-       }
-       affects(xx) {
-         return this.handles(xx)
-       }
-       shape(xx, Ex, Hx, rx, vx) {
-         const Bx = this.stairsOf(vx),
-           ox = this.cornerAt(xx, Ex, Hx, rx, Bx),
- ... (61 more removed lines; see GitHub link above)
+ 
+     function go(pp, op, gp, Zp) {
+       return Zp ? "src" === gp || "href" === gp && ("use" !== op || "#" !== Zp[0]) || "xlink:href" === gp && "#" !== Zp[0] || "background" === gp && ["table", "td", "th"].includes(op) ? Np(pp, Zp) : "srcset" === gp ? function(pp, op) {
+         if ("" === op.trim()) return op;
```

#### 28. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L364-L443` → after: `L411-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L411-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L411-L415) · [Before (L364-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L364-L443)

```diff
-         return rx.v[cx].forEach(((rx, Bx) => {
-           var fx;
-           let [px, hx, Px] = rx;
-           const Zx = null === (fx = Kx.h[xx(Ex + px, Hx + hx, vx + Px)]) || void 0 === fx ? void 0 : fx.meta;
-           (null === Zx || void 0 === Zx ? void 0 : Zx.rootId) === ox && Zx.rot === cx && (Tx |= 1 << Bx)
-         })), (0, Kx.l)((0, rx.f)(fx, cx, Tx))
-       }
-     }, ...Bx.b.map((xx => new ox.b(xx))), new class {
-       constructor() {
-         this.reshapeOffsets = ax
-       }
-       handles(xx) {
-         const Ex = Rx(xx);
-         return dx.has(Ex) || Ex === Zx.h
-       }
-       affects(xx) {
- ... (64 more removed lines; see GitHub link above)
+ 
+         function Zp(pp) {
+           let Zp;
+           const Tp = pp.exec(op.substring(gp));
+           return Tp ? (Zp = Tp[0], gp += Zp.length, Zp) : ""
```

#### 29. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L445-L451` → after: `L417-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L417-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L417-L441) · [Before (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L445-L451)

```diff
-         return null
-       }
-       reshapedHalf(xx, Ex, Hx, Kx, rx) {
-         if (null !== rx.half && Fx(xx, Ex, Hx, Kx, rx)) return rx.half;
-         for (const vx of ["right", "left"]) {
-           const [Bx, ox] = (0, bx.k)(rx.rot, vx), fx = wx(xx, Ex + Bx, Hx, Kx + ox);
-           if (null !== fx && fx.rot === rx.rot && fx.half === bx.p[vx]) return vx
+         const Tp = [];
+         for (; Zp(fp), !(gp >= op.length);) {
+           let zp = Zp(ep);
+           if ("," === zp.slice(-1)) zp = Np(pp, zp.substring(0, zp.length - 1)), Tp.push(zp);
+           else {
+             let Zp = "";
+             zp = Np(pp, zp);
+             let Op = !1;
+             for (;;) {
+               const pp = op.charAt(gp);
+               if ("" === pp) {
+                 Tp.push((zp + Zp).trim());
+                 break
+               }
+               if (Op) ")" === pp && (Op = !1);
+               else {
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L453-L482` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L443-L444) · [Before (L453-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L453-L482)

```diff
-         return null
-       }
-     }, new class {
-       constructor() {
-         this.reshapeOffsets = []
-       }
-       handles(xx) {
-         var Ex;
-         const Hx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootId;
-         return void 0 !== Hx && !0 === Kx.h[Hx].connectedTexture
-       }
-       affects() {
-         return !1
-       }
-       shape(xx, Ex, Hx, rx, vx, Bx, ox) {
-         if (Bx) return vx;
- ... (14 more removed lines; see GitHub link above)
+         return Tp.join(", ")
+       }(pp, Zp) : "style" === gp ? cp(Zp, oo(pp)) : "object" === op && "data" === gp ? Np(pp, Zp) : Zp : Zp
```

#### 31. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L485-L490` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L447-L448) · [Before (L485-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L485-L490)

```diff
-     function Ix(xx) {
-       for (const Kx of gx) {
-         var Ex, Hx;
-         if (Kx.handles(xx)) return null !== (Ex = null === (Hx = Kx.placedBy) || void 0 === Hx ? void 0 : Hx.call(Kx, xx)) && void 0 !== Ex ? Ex : null
-       }
-       return null
+     function Zo(pp, op, gp) {
+       return ["video", "audio"].includes(pp) && "autoplay" === Jp(op)
```

#### 32. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L510-L513` → after: `L452-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L452-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L452-L456) · [Before (L510-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L510-L513)

```diff
-       const Kx = new Set([vx.e, vx.c, px, ...Ex, ...Hx, ...xx ? [Bx.i] : []]);
-       return {
-         makers: new Set(Ex),
-         roots: Kx
+       if (!pp) return !1;
+       if (pp.nodeType !== pp.ELEMENT_NODE) return !!gp && To(dp.parentNode(pp), op, gp);
+       for (let Zp = pp.classList.length; Zp--;) {
+         const gp = pp.classList[Zp];
+         if (op.test(gp)) return !0
```

#### 33. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L538-L548` → after: `L461-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L461-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L461-L480) · [Before (L538-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L538-L548)

```diff
-     function dx(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
-       const Hx = Kx.h[xx],
-         rx = null === Hx || void 0 === Hx ? void 0 : Hx.meta.rootName,
-         hx = Px[Ex];
-       if (!rx || !hx.roots.has(rx)) return null;
-       if ((0, vx.j)(rx)) return (0, Bx.E)(Hx.name) === Ex ? fx : null;
-       if (rx === Bx.i) return cx;
-       if (rx === px) return Hx.name.endsWith("|Water") ? Tx : null;
-       const [Zx, jx] = ox.f[(Hx.meta.rot || 1) - 1];
-       return (0, Bx.H)(hx.makers.has(rx) ? "maker" : "user", [-Zx, 0, -jx])
+     function zo(pp, op, gp, Zp) {
+       let Tp;
+       if (Vp(pp)) {
+         if (Tp = pp, !dp.childNodes(Tp).length) return !1
+       } else {
+         if (null === dp.parentElement(pp)) return !1;
+         Tp = dp.parentElement(pp)
+       }
+       try {
+         if ("string" === typeof op) {
+           if (Zp) {
+             if (Tp.closest(`.${op}`)) return !0
+           } else if (Tp.classList.contains(op)) return !0
+         } else if (To(Tp, op, Zp)) return !0;
+         if (gp)
+           if (Zp) {
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L551-L552` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L483) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L551-L552)

```diff
-     function Gx(xx, Ex, Hx, rx) {
-       let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+     function Oo(pp, op) {
```

#### 35. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L554-L562` → after: `L485-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L485-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L485-L695) · [Before (L554-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L554-L562)

```diff
-         makers: ox
-       } = Px[vx];
-       return Yx.some(((cx, Tx) => {
-         var px, hx;
-         let [Px, Zx, jx] = cx;
-         const Yx = xx(Ex + Px, Hx + Zx, rx + jx),
-           Gx = dx(Yx, vx);
-         return null !== Gx && ox.has(null !== (px = null === (hx = Kx.h[Yx]) || void 0 === hx ? void 0 : hx.meta.rootName) && void 0 !== px ? px : "") && !(0, Bx.L)(fx, Gx, Sx[Tx])
-       }))
+         doc: gp,
+         mirror: Zp,
+         blockClass: Tp,
+         blockSelector: zp,
+         needsMask: Op,
+         inlineStylesheet: Dp,
+         maskInputOptions: Bp = {},
+         maskTextFn: Ip,
+         maskInputFn: lp,
+         dataURLOptions: bp = {},
+         inlineImages: jp,
+         recordCanvas: qp,
+         keepIframeSrcFn: Cp,
+         newlyAddedElement: ip = !1,
+         cssCaptured: Up = !1
+       } = op, rp = function(pp, op) {
+ ... (195 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L566-L567` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L699) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L566-L567)

```diff
-       const Ex = Kx.h[xx];
-       return Ex ? (0, Bx.E)(Ex.name) : null
+       return void 0 === pp || null === pp ? "" : pp.toLowerCase()
```

#### 37. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L572-L582` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L703-L715) · [Before (L572-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L572-L582)

```diff
-       if (!ax) {
-         ax = new Map;
-         for (const xx of ["water", "cryo"])
-           for (let Ex = 0; Ex < 64; Ex++)
-             for (const Hx of [!1, !0]) ax.set((0, vx.m)(xx, Ex, Hx), {
-               Th: xx,
-               mask: Ex,
-               full: Hx
-             })
-       }
-       return ax.get(xx)
+       return !0 === pp || "all" === pp ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === pp,
+         headMetaDescKeywords: "all" === pp,
+         headTitleMutations: "all" === pp
+       } : pp || {}
```

#### 38. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L588-L610` → after: `L718-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L718-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L718-L750) · [Before (L588-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L588-L610)

```diff
-     function Ax(xx, Ex, Hx, rx, vx, Bx) {
-       return Yx.some(((ox, fx) => {
-         var cx, Tx, px;
-         let [hx, Px, Zx] = ox;
-         if (0 === (Bx >> fx & 1)) return !1;
-         const jx = null !== (cx = null === (Tx = Kx.h[xx(Ex + hx, Hx + Px, rx + Zx)]) || void 0 === Tx ? void 0 : Tx.name) && void 0 !== cx ? cx : "",
-           Yx = Rx(jx);
-         return Yx ? Yx.Th === vx && Yx.full : (null !== (px = function(xx) {
-           var Ex;
-           return null !== (Ex = tx.get(xx)) && void 0 !== Ex ? Ex : null
-         }(jx)) && void 0 !== px ? px : 0) > 0
-       }))
-     }
-     class bx {
-       constructor() {
-         this.reshapeOffsets = Yx
- ... (7 more removed lines; see GitHub link above)
+     function Bo(pp, op) {
+       const {
+         doc: gp,
+         mirror: Zp,
+         blockClass: Tp,
+         blockSelector: zp,
+         maskTextClass: Op,
+         maskTextSelector: Dp,
+         skipChild: Bp = !1,
+         inlineStylesheet: Ip = !0,
+         maskInputOptions: lp = {},
+         maskTextFn: bp,
+         maskInputFn: jp,
+         slimDOMOptions: qp,
+         dataURLOptions: Cp = {},
+         inlineImages: ip = !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L612-L614` → after: `L752-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L752-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L752-L796) · [Before (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L612-L614)

```diff
-       placedBy(xx) {
-         var Ex;
-         return (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootName) === vx.c ? vx.e : null
+       const Xp = Oo(pp, {
+         doc: gp,
+         mirror: Zp,
+         blockClass: Tp,
+         blockSelector: zp,
+         needsMask: kp,
+         inlineStylesheet: Ip,
+         maskInputOptions: lp,
+         maskTextFn: bp,
+         maskInputFn: jp,
+         dataURLOptions: Cp,
+         inlineImages: ip,
+         recordCanvas: Up,
+         keepIframeSrcFn: sp,
+         newlyAddedElement: Jp,
+         cssCaptured: Lp
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L616-L639` → after: `L798-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L798-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L798-L839) · [Before (L616-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L616-L639)

```diff
-       shape(xx, Ex, Hx, rx, ox, cx) {
-         var Tx, px, hx;
-         const Px = null !== (Tx = null === (px = Kx.h[ox]) || void 0 === px ? void 0 : px.name) && void 0 !== Tx ? Tx : "",
-           Zx = cx || Px !== vx.e ? null !== (hx = (0, Bx.E)(Px)) && void 0 !== hx ? hx : "water" : function(xx, Ex, Hx, Kx) {
-             return Yx.some(((rx, vx) => {
-               let [ox, cx, Tx] = rx;
-               const px = dx(xx(Ex + ox, Hx + cx, Kx + Tx), "cryo");
-               return null !== px && "port" !== px.kind && (0, Bx.L)(fx, px, Sx[vx])
-             })) ? "cryo" : "water"
-           }(xx, Ex, Hx, rx),
-           jx = function(xx, Ex, Hx, Kx) {
-             let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
-               vx = 0;
-             return Yx.forEach(((ox, cx) => {
-               let [Tx, px, hx] = ox;
-               const Px = dx(xx(Ex + Tx, Hx + px, Kx + hx), rx);
- ... (8 more removed lines; see GitHub link above)
+       if ((Wp.type === ap.Document || Wp.type === ap.Element) && cp) {
+         qp.headWhitespace && Wp.type === ap.Element && "head" === Wp.tagName && (np = !1);
+         const op = {
+           doc: gp,
+           mirror: Zp,
+           blockClass: Tp,
+           blockSelector: zp,
+           needsMask: kp,
+           maskTextClass: Op,
+           maskTextSelector: Dp,
+           skipChild: Bp,
+           inlineStylesheet: Ip,
+           maskInputOptions: lp,
+           maskTextFn: bp,
+           maskInputFn: jp,
+           slimDOMOptions: qp,
+ ... (26 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L670` → after: `L966-L11241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L966-L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/323.js#L966-L11241) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/323.js#L670)

```diff
-       return rx.find((Ex => Ex.exactMatch ? xx === Ex.name : xx.includes(Ex.name)))
+       if (pp.__esModule) return pp;
+       var op = pp.default;
+       if ("function" == typeof op) {
+         var gp = function pp() {
+           return this instanceof pp ? Reflect.construct(op, arguments, this.constructor) : op.apply(this, arguments)
+         };
+         gp.prototype = op.prototype
+       } else gp = {};
+       return Object.defineProperty(gp, "__esModule", {
+         value: !0
+       }), Object.keys(pp).forEach((function(op) {
+         var Zp = Object.getOwnPropertyDescriptor(pp, op);
+         Object.defineProperty(gp, op, Zp.get ? Zp : {
+           enumerable: !0,
+           get: function() {
+             return pp[op]
+ ... (10260 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L7` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/324.js#L5-L24) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/324.js#L4-L7)

```diff
-   43572: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => ax,
-       f: () => Gx
+   42833: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       FirebaseError: () => Zp.d,
+       SDK_VERSION: () => Zp.h,
+       _DEFAULT_ENTRY_NAME: () => Zp.l,
+       RP: () => Zp.o,
+       _addOrOverwriteComponent: () => Zp.q,
+       _apps: () => Zp.r,
+       _clearComponents: () => Zp.t,
+       _components: () => Zp.w,
+       _getProvider: () => Zp.y,
+       _registerComponent: () => Zp.B,
+       _removeServiceInstance: () => Zp.D,
+       deleteApp: () => Zp.E,
+       getApp: () => Zp.K,
+       getApps: () => Zp.H,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L9-L540` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/324.js#L26-L27) · [Before (L9-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/324.js#L9-L540)

```diff
-     var Kx = Hx(41556),
-       rx = Hx(41563),
-       vx = Hx(41363),
-       Bx = Hx(41527),
-       ox = Hx(41554),
-       fx = Hx(41552),
-       cx = Hx(41432),
-       Tx = Hx(41442),
-       px = Hx(41651),
-       hx = Hx(41760),
-       Px = Hx(41612);
- 
-     function Zx(xx, Ex) {
-       let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const Kx = Ex.width,
-         rx = Ex.height;
- ... (516 more removed lines; see GitHub link above)
+     var Zp = gp(42838);
+     (0, Zp.R)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4-L6` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/325.js#L5-L30) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/325.js#L4-L6)

```diff
-   53031: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       default: () => Kx
+   42847: (pp, op, gp) => {
+     gp.d(op, {
+       B: () => Ip,
+       E: () => bp,
+       G: () => Pp,
+       K: () => qp,
+       M: () => ip,
+       O: () => Ap,
+       S: () => rp,
+       V: () => dp,
+       Z: () => Cp,
+       ab: () => Up,
+       b: () => jp,
+       cb: () => Lp,
+       e: () => Rp,
+       eb: () => Jp,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L9-L63` → after: `L1131-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L1131-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/325.js#L1131-L1232) · [Before (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/325.js#L9-L63)

```diff
-       welcome: Hx.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: Hx.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: Hx.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: Hx.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: Hx.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: Hx.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: Hx.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: Hx.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: Hx.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: Hx.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: Hx.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: Hx.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: Hx.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: Hx.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: Hx.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: Hx.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+         debug: Tp.DEBUG,
+         verbose: Tp.VERBOSE,
+         info: Tp.INFO,
+         warn: Tp.WARN,
+         error: Tp.ERROR,
+         silent: Tp.SILENT
+       },
+       Op = Tp.INFO,
+       Dp = {
+         [Tp.DEBUG]: "log",
+         [Tp.VERBOSE]: "log",
+         [Tp.INFO]: "info",
+         [Tp.WARN]: "warn",
+         [Tp.ERROR]: "error"
+       },
+       ap = function(pp, op) {
+ ... (86 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L4)

```diff
-   53411: (xx, Ex, Hx) => {
+   42857: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L6` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L7-L18) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L6)

```diff
-       default: () => iE
+       getAnalytics: () => eo,
+       getGoogleAnalyticsClientId: () => pg,
+       initializeAnalytics: () => fo,
+       isSupported: () => Ko,
+       logEvent: () => zg,
+       setAnalyticsCollectionEnabled: () => Zg,
+       setConsent: () => Og,
+       setCurrentScreen: () => No,
+       setDefaultEventParameters: () => Tg,
+       setUserId: () => og,
+       setUserProperties: () => gg,
+       settings: () => ho
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L58` → after: `L20-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L20-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L20-L35) · [Before (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L8-L58)

```diff
-     var Kx = Hx(53415),
-       rx = Hx(53462),
-       vx = Hx(53464),
-       Bx = Hx(76),
-       ox = Hx(89),
-       fx = Hx(53482),
-       cx = Hx(53485),
-       Tx = Hx(7126),
-       px = Hx(53494),
-       hx = Hx(2395),
-       Px = Hx(53501),
-       Zx = Hx(53517),
-       jx = Hx.n(Zx),
-       Yx = Hx(53470),
-       Sx = Hx(53476),
-       dx = Hx(1781),
- ... (35 more removed lines; see GitHub link above)
+     var Zp = gp(42838),
+       Tp = gp(42851),
+       zp = gp(42847),
+       Op = gp(42845);
+     let Dp, ap;
+     const Bp = new WeakMap,
+       Ip = new WeakMap,
+       lp = new WeakMap,
+       bp = new WeakMap,
+       jp = new WeakMap;
+     let qp = {
+       get(pp, op, gp) {
+         if (pp instanceof IDBTransaction) {
+           if ("done" === op) return Ip.get(pp);
+           if ("objectStoreNames" === op) return pp.objectStoreNames || lp.get(pp);
+           if ("store" === op) return gp.objectStoreNames[1] ? void 0 : gp.objectStore(gp.objectStoreNames[0])
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L60-L69` → after: `L37-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L37-L53) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L60-L69)

```diff
-         return xx
-       }
-       eq(xx) {
-         return this.colour === xx.colour && this.playerName === xx.playerName && this.showName === xx.showName
-       }
-       get estimatedHeight() {
-         return -1
-       }
-       ignoreEvent() {
-         return !0
+         return Up(pp[op])
+       },
+       set: (pp, op, gp) => (pp[op] = gp, !0),
+       has: (pp, op) => pp instanceof IDBTransaction && ("done" === op || "store" === op) || op in pp
+     };
+ 
+     function Cp(pp) {
+       return pp !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (ap || (ap = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(pp) ? function() {
+         for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
+         return pp.apply(rp(this), gp), Up(Bp.get(this))
+       } : function() {
+         for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
+         return Up(pp.apply(rp(this), gp))
+       } : function(op) {
+         for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
+         const zp = pp.call(rp(this), op, ...Zp);
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L74-L115` → after: `L105-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L105-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L105-L117) · [Before (L74-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L74-L115)

```diff
-       const Hx = [],
-         Kx = [];
-       for (const [, Bx] of xx) {
-         const xx = Ex - Bx.lastMoved < kx;
-         if (Hx.push({
-             pos: Bx.head,
-             decoration: wx.c.widget({
-               widget: new mx(Bx.colour, Bx.playerName, xx),
-               side: 1
-             })
-           }), Bx.anchor !== Bx.head) {
-           const xx = Math.min(Bx.anchor, Bx.head),
-             Ex = Math.max(Bx.anchor, Bx.head);
-           Kx.push({
-             from: xx,
-             to: Ex,
- ... (26 more removed lines; see GitHub link above)
+       if (!(pp instanceof IDBDatabase) || op in pp || "string" !== typeof op) return;
+       if (vp.get(op)) return vp.get(op);
+       const gp = op.replace(/FromIndex$/, ""),
+         Zp = op !== gp,
+         Tp = Vp.includes(gp);
+       if (!(gp in (Zp ? IDBIndex : IDBObjectStore).prototype) || !Tp && !dp.includes(gp)) return;
+       const zp = async function(pp) {
+         const op = this.transaction(pp, Tp ? "readwrite" : "readonly");
+         let zp = op.store;
+         for (var Op = arguments.length, Dp = new Array(Op > 1 ? Op - 1 : 0), ap = 1; ap < Op; ap++) Dp[ap - 1] = arguments[ap];
+         return Zp && (zp = zp.index(Dp.shift())), (await Promise.all([zp[gp](...Dp), Tp && op.done]))[0]
+       };
+       return vp.set(op, zp), zp
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L117-L151` → after: `L119-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L119-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L119-L136) · [Before (L117-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L117-L151)

```diff
-     const Ox = nx.P.define({
-       create: () => ({
-         cursors: new Map,
-         mK: wx.c.none
-       }),
-       update(xx, Ex) {
-         let Hx = xx.cursors,
-           Kx = !1;
-         if (Ex.docChanged) {
-           const xx = new Map;
-           for (const [Kx, rx] of Hx) xx.set(Kx, {
-             ...rx,
-             anchor: Ex.changes.mapPos(rx.anchor, 1),
-             head: Ex.changes.mapPos(rx.head, 1)
-           });
-           Hx = xx, Kx = !0
- ... (19 more removed lines; see GitHub link above)
+     qp = (pp => ({
+       ...pp,
+       get: (op, gp, Zp) => Sp(op, gp) || pp.get(op, gp, Zp),
+       has: (op, gp) => !!Sp(op, gp) || pp.has(op, gp)
+     }))(qp);
+     const Rp = "@firebase/installations",
+       Fp = "0.6.4",
+       Ap = 1e4,
+       yp = `w:${Fp}`,
+       sp = "FIS_v2",
+       Jp = 36e5,
+       Lp = {
+         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
+         "not-registered": "Firebase Installation is not registered.",
+         "installation-not-found": "Firebase Installation not found.",
+         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L153-L172` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L138) · [Before (L153-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L153-L172)

```diff
-       provide: xx => wx.h.mK.from(xx, (xx => xx.mK))
-     });
-     const Wx = nx.L.define(),
-       ix = wx.c.mark({
-         class: "CodeInsertFlash"
-       }),
-       zx = nx.P.define({
-         create: () => wx.c.none,
-         update(xx, Ex) {
-           let Hx = xx.map(Ex.changes);
-           for (const Kx of Ex.effects) Kx.is(Wx) && (Hx = Kx.value ? wx.c.set(ix.range(Kx.value.from, Kx.value.to)) : wx.c.none);
-           return Hx
-         },
-         provide: xx => wx.h.mK.from(xx)
-       }),
-       Nx = nx.P.define({
- ... (4 more removed lines; see GitHub link above)
+       kp = new zp.e("installations", "Installations", Lp);
```

#### 8. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L175` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L141) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L175)

```diff
-       return xx.field(Nx)
+       return pp instanceof zp.h && pp.code.includes("request-failed")
```

#### 9. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L179-L223` → after: `L144-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L144-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L144-L156) · [Before (L179-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L179-L223)

```diff
-     function EE(xx, Ex) {
-       const Hx = (0, Bx.useRef)(null);
-       (0, Bx.useEffect)((() => {
-         var xx;
-         (null === (xx = Hx.current) || void 0 === xx ? void 0 : xx.path) !== Ex && (Hx.current = null)
-       }), [Ex]);
-       const Kx = xx => {
-         var Kx;
-         const rx = Hx.current;
-         if (null === xx || void 0 === xx || !xx.dom.isConnected || !rx || rx.path !== Ex) return;
-         Hx.current = null;
-         const {
-           Ap: Bx
-         } = rx;
-         if (Bx && null !== Bx.text && performance.now() - Bx.at < xE) {
-           const Ex = function(xx, Ex) {
- ... (29 more removed lines; see GitHub link above)
+     function np(pp) {
+       let {
+         projectId: op
+       } = pp;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${op}/installations`
+     }
+ 
+     function Xp(pp) {
+       return {
+         token: pp.token,
+         requestStatus: 2,
+         expiresIn: (op = pp.expiresIn, Number(op.replace("s", "000"))),
+         creationTime: Date.now()
```

#### 10. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L225-L250` → after: `L158-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L158-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L158-L213) · [Before (L225-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L225-L250)

```diff
-       return (0, tx.g)("CodeEditorGoToLine", (Ex => {
-         Hx.current = Ex, Kx(xx.current)
-       })), (0, tx.g)("CodeEditorKeepEdits", (() => {
-         const Kx = xx.current;
-         if (null === Kx || !Kx.dom.isConnected || null === Ex) return;
-         const {
-           doc: rx,
-           selection: vx
-         } = Kx.state, {
-           head: Bx
-         } = vx.main, ox = rx.lineAt(Bx), fx = {
-           text: (0, Qx.j)(Kx.state).length > 0 ? rx.toString() : null,
-           at: performance.now(),
-           focused: Kx.hasFocus,
-           placed: sx(Kx.state)
-         };
- ... (10 more removed lines; see GitHub link above)
+       var op
+     }
+     async function mp(pp, op) {
+       const gp = (await op.json()).error;
+       return kp.create("request-failed", {
+         requestName: pp,
+         serverCode: gp.code,
+         serverMessage: gp.message,
+         serverStatus: gp.status
+       })
+     }
+ 
+     function Wp(pp) {
+       let {
+         apiKey: op
+       } = pp;
+ ... (40 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L253-L254` → after: `L216-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L216-L220) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L253-L254)

```diff
-     var HE = Hx(4953),
-       KE = Hx(1391);
+ 
+     function Yp(pp) {
+       return `${pp.appName}!${pp.appId}`
+     }
+     const xp = new Map;
```

#### 12. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L257-L260` → after: `L223-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L223-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L223-L255) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L257-L260)

```diff
-       const {
-         t: Hx
-       } = (0, KE.J)();
-       (0, tx.g)("CodeEditorInsertText", (Kx => {
+       const gp = Yp(pp);
+       Ep(gp, op),
+         function(pp, op) {
+           const gp = tp();
+           gp && gp.postMessage({
+             key: pp,
+             fid: op
+           });
+           ep()
+         }(gp, op)
+     }
+ 
+     function Ep(pp, op) {
+       const gp = xp.get(pp);
+       if (gp)
+         for (const Zp of gp) Zp(op)
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L262-L287` → after: `L257-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L257-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L257-L370) · [Before (L262-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L262-L287)

```diff
-           text: rx,
-           focus: vx
-         } = Kx;
-         const Bx = xx.current,
-           ox = null !== Bx && void 0 !== Bx && Bx.dom.isConnected ? function(xx, Ex) {
-             if (!sx(xx)) return null;
-             const {
-               from: Hx,
-               to: Kx
-             } = xx.selection.main, rx = Hx + Ex.length;
-             return {
-               changes: {
-                 from: Hx,
-                 to: Kx,
-                 insert: Ex
-               },
- ... (10 more removed lines; see GitHub link above)
+           blocked: gp,
+           upgrade: Zp,
+           blocking: Tp,
+           terminated: zp
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const Op = indexedDB.open(pp, op),
+           Dp = Up(Op);
+         return Zp && Op.addEventListener("upgradeneeded", (pp => {
+           Zp(Up(Op.result), pp.oldVersion, pp.newVersion, Up(Op.transaction))
+         })), gp && Op.addEventListener("blocked", (() => gp())), Dp.then((pp => {
+           zp && pp.addEventListener("close", (() => zp())), Tp && pp.addEventListener("versionchange", (() => Tp()))
+         })).catch((() => {})), Dp
+       }("firebase-installations-database", 1, {
+         upgrade: (pp, op) => {
+           if (0 === op) pp.createObjectStore(fp)
+         }
+ ... (98 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L289-L308` → after: `L372-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L372-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L372-L404) · [Before (L289-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L289-L308)

```diff
-           }(Bx.state, rx) : null;
-         null !== Bx && null !== ox ? (Bx.dispatch(ox), vx && Bx.focus(), setTimeout((() => {
-           Bx.dom.isConnected && Bx.dispatch({
-             effects: Wx.of(null)
-           })
-         }), 1500)) : (0, HE.j)(rx).then((() => {
-           Ex({
-             message: Hx("codeEditorWorld:pickCopied", {
-               coords: rx
-             }),
-             type: "success"
-           })
-         }), (xx => {
-           console.error("Pick could not copy the coordinates", xx), Ex({
-             message: Hx("codeEditorWorld:pickPlaceCursor", {
-               coords: rx
- ... (4 more removed lines; see GitHub link above)
+             return 1 === op.registrationStatus ? {
+               installationEntry: op,
+               registrationPromise: To(pp)
+             } : {
+               installationEntry: op
+             }
+           }(pp, Zp);
+         return op = Tp.registrationPromise, Tp.installationEntry
+       }));
+       return "" === gp.fid ? {
+         installationEntry: await op
+       } : {
+         installationEntry: gp,
+         registrationPromise: op
+       }
+     }
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L311-L379` → after: `L407-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L407-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L407-L438) · [Before (L311-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L311-L379)

```diff
-     var vE = Hx(53455);
-     const BE = "#e45649",
-       oE = "#383a42",
-       fE = "#696c77",
-       cE = "#986801",
-       TE = "#e5e5e6",
-       pE = "#fafafa",
-       hE = "#eaeaeb",
-       PE = "#526fff",
-       ZE = wx.h.theme({
-         "&": {
-           color: oE,
-           backgroundColor: pE
-         },
-         ".cm-content": {
-           caretColor: PE
- ... (53 more removed lines; see GitHub link above)
+ 
+     function Oo(pp) {
+       return 1 === (op = pp).registrationStatus && op.registrationTime + Ap < Date.now() ? {
+         fid: pp.fid,
+         registrationStatus: 0
+       } : pp;
+       var op
+     }
+     async function Do(pp, op) {
+       let {
+         appConfig: gp,
+         heartbeatServiceProvider: Zp
+       } = pp;
+       const Tp = function(pp, op) {
+           let {
+             fid: gp
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L381-L383` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L440-L443) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L381-L383)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:after": {
-           borderTopColor: hE,
-           borderBottomColor: hE
+         ap = {
+           method: "POST",
+           headers: zp,
+           body: JSON.stringify(Dp)
```

#### 17. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L385-L477` → after: `L445-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L445-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L445-L476) · [Before (L385-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L385-L477)

```diff
-         ".cm-tooltip-autocomplete": {
-           "& > ul > li[aria-selected]": {
-             backgroundColor: TE,
-             color: oE
-           }
-         }
-       }, {
-         dark: !1
-       }),
-       jE = lx.c.define([{
-         tag: vE.k.keyword,
-         color: "#a626a4"
-       }, {
-         tag: [vE.k.name, vE.k.deleted, vE.k.character, vE.k.propertyName, vE.k.macroName],
-         color: BE
-       }, {
- ... (77 more removed lines; see GitHub link above)
+         Bp = await Gp((() => fetch(Tp, ap)));
+       if (Bp.ok) {
+         return Xp(await Bp.json())
+       }
+       throw await mp("Generate Auth Token", Bp)
+     }
+     async function ao(pp) {
+       let op, gp = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Zp = await go(pp.appConfig, (Zp => {
+         if (!Io(Zp)) throw kp.create("not-registered");
+         const Tp = Zp.authToken;
+         if (!gp && function(pp) {
+             return 2 === pp.requestStatus && ! function(pp) {
+               const op = Date.now();
+               return op < pp.creationTime || pp.creationTime + pp.expiresIn < op + Jp
+             }(pp)
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L479-L513` → after: `L478-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L478-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L478-L490) · [Before (L479-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L479-L513)

```diff
-           }, xx.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
-         }
-         destroy() {
-           this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
-         }
-       }), vx.v.compute(["selection", uE], (Hx => function(xx, Ex, Hx) {
-         const Kx = xx.selection.main;
-         return Kx.empty || xx.field(uE) || xx.sliceDoc(Kx.from, Kx.to).trim().length < 2 ? null : {
-           pos: Kx.from,
-           above: !0,
-           create: xx => {
-             const Kx = document.createElement("div");
-             Kx.className = "CodeSelectionActions", Kx.setAttribute("role", "toolbar"), Kx.setAttribute("aria-label", "AI Helper: picked code");
-             for (const {
-                 action: rx,
-                 label: vx
- ... (19 more removed lines; see GitHub link above)
+           }(Zp);
+           return op = async function(pp, op) {
+             try {
+               const gp = await Do(pp, op),
+                 Zp = Object.assign(Object.assign({}, op), {
+                   authToken: gp
+                 });
+               return await po(pp.appConfig, Zp), gp
+             } catch (gp) {
+               if (!Mp(gp) || 401 !== gp.customData.serverCode && 404 !== gp.customData.serverCode) {
+                 const gp = Object.assign(Object.assign({}, op), {
+                   authToken: {
+                     requestStatus: 0
```

#### 19. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L515-L516` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L492-L495) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L515-L516)

```diff
-                 })
-               })), Kx.appendChild(Bx)
+                 });
+                 await po(pp.appConfig, gp)
+               } else await oo(pp.appConfig);
+               throw gp
```

#### 20. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L519` → after: `L546-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L546-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L546-L549) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L519)

```diff
-               dom: Kx
+               appName: pp.name,
+               projectId: pp.options.projectId,
+               apiKey: pp.options.apiKey,
+               appId: pp.options.appId
```

#### 21. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L521` → after: `L551-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L551-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L551-L571) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L521)

```diff
-           }
+           }(op);
+         return {
+           app: op,
+           appConfig: gp,
+           heartbeatServiceProvider: (0, Zp.y)(op, "heartbeat"),
+           _delete: () => Promise.resolve()
+         }
+       },
+       io = pp => {
+         const op = pp.getProvider("app").getImmediate(),
+           gp = (0, Zp.y)(op, qo).getImmediate();
+         return {
+           getId: () => async function(pp) {
+             const op = pp,
+               {
+                 installationEntry: gp,
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L523` → after: `L573-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L573-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L573-L601) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L523)

```diff
-       }(Hx, xx, Ex)))]
+       };
+     (0, Zp.B)(new Op.g(qo, Co, "PUBLIC")), (0, Zp.B)(new Op.g("installations-internal", io, "PRIVATE")), (0, Zp.R)(Rp, Fp), (0, Zp.R)(Rp, Fp, "esm2017");
+     const Uo = "analytics",
+       ro = "https://www.googletagmanager.com/gtag/js",
+       Vo = new Tp.e("@firebase/analytics"),
+       vo = {
+         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
+         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
+         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
+         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
+         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
+         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
+         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
+         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L526-L529` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L604-L605) · [Before (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L526-L529)

```diff
-     function tE(xx, Ex, Hx) {
-       const Kx = Hx || "\n",
-         rx = xx.getSourceFile(Ex);
-       (null === rx || void 0 === rx ? void 0 : rx.text) !== Kx && (rx && xx.deleteFile(Ex), xx.createFile(Ex, Kx))
+     function Fo(pp) {
+       return Promise.all(pp.map((pp => pp.catch((pp => pp)))))
```

#### 24. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L534-L576` → after: `L609-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L609-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L609-L638) · [Before (L534-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L534-L576)

```diff
-       let Hx;
-       const Kx = new Map;
-       return rx => {
-         var vx, Bx, ox;
-         null === (vx = Hx) || void 0 === vx || vx.disconnect(), Hx = new nE;
-         const fx = Hx.whenVisible,
-           cx = xx.languageService.getCompletionsAtPosition(Ex, rx.pos, {}),
-           Tx = xx.getSourceFile(Ex);
-         if (!cx) return {
-           from: rx.pos,
-           options: []
-         };
-         let px = null !== (Bx = null === (ox = cx.optionalReplacementSpan) || void 0 === ox ? void 0 : ox.start) && void 0 !== Bx ? Bx : rx.pos;
-         if (!cx.optionalReplacementSpan) {
-           const xx = rx.state.doc.sliceString(0, rx.pos);
-           for (; px > 0 && /[\w$]/.test(xx[px - 1]);) px--
- ... (27 more removed lines; see GitHub link above)
+       const gp = function(pp, op) {
+           let gp;
+           return window.trustedTypes && (gp = window.trustedTypes.createPolicy(pp, op)), gp
+         }("firebase-js-sdk-policy", {
+           createScriptURL: Ro
+         }),
+         Zp = document.createElement("script"),
+         Tp = `${ro}?l=${pp}&id=${op}`;
+       Zp.src = gp ? null === gp || void 0 === gp ? void 0 : gp.createScriptURL(Tp) : Tp, Zp.async = !0, document.head.appendChild(Zp)
+     }
+ 
+     function yo(pp, op, gp, Zp) {
+       return async function(Tp) {
+         try {
+           for (var zp = arguments.length, Op = new Array(zp > 1 ? zp - 1 : 0), Dp = 1; Dp < zp; Dp++) Op[Dp - 1] = arguments[Dp];
+           if ("event" === Tp) {
+ ... (14 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L578` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L640-L641) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L578)

```diff
-                   })
+                     zp.push(Tp)
+                   }
```

#### 26. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L580-L587` → after: `L643-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L643-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L643-L674) · [Before (L580-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L580-L587)

```diff
-               };
-             return AE.set(dx, {
-               details: Sx,
-               whenVisible: fx,
-               knownType: Kx,
-               typeKey: `${Hx.name}\0${null!==(cx=Hx.source)&&void 0!==cx?cx:""}`
-             }), dx
-           }))
+                 0 === zp.length && (zp = Object.values(op)), await Promise.all(zp), pp("event", Zp, Tp || {})
+               } catch (zp) {
+                 Vo.error(zp)
+               }
+             }(pp, op, gp, Zp, Tp)
+           } else if ("config" === Tp) {
+             const [Tp, zp] = Op;
+             await async function(pp, op, gp, Zp, Tp, zp) {
+               const Op = Zp[Tp];
+               try {
+                 if (Op) await op[Op];
+                 else {
+                   const pp = (await Fo(gp)).find((pp => pp.measurementId === Tp));
+                   pp && await op[pp.appId]
+                 }
+               } catch (Dp) {
+ ... (16 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L591-L603` → after: `L678-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L678-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L678-L691) · [Before (L591-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L591-L603)

```diff
-     const QE = {
-       position: 80,
-       render(xx) {
-         const Ex = AE.get(xx);
-         if (!Ex) return null;
-         const Hx = document.createElement("span");
-         return Hx.className = "cm-completionDetail", Hx.textContent = Ex.knownType.get(Ex.typeKey) || "\xa0", Ex.whenVisible(Hx, (() => {
-           const xx = Ex.details();
-           if (xx) {
-             const Kx = jx().displayPartsToString(xx.displayParts);
-             Ex.knownType.set(Ex.typeKey, Kx), Hx.textContent = Kx || "\xa0"
-           }
-         })), Hx
+     const so = new class {
+       constructor() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = pp, this.intervalMillis = op
+       }
+       getThrottleMetadata(pp) {
+         return this.throttleMetadata[pp]
+       }
+       setThrottleMetadata(pp, op) {
+         this.throttleMetadata[pp] = op
+       }
+       deleteThrottleMetadata(pp) {
+         delete this.throttleMetadata[pp]
```

#### 28. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L608-L614` → after: `L807-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L807-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L807-L840) · [Before (L608-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L608-L614)

```diff
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((xx => {
-           for (const Kx of xx) {
-             var Ex, Hx;
-             if (Kx.isIntersecting) null === (Ex = this.observer) || void 0 === Ex || Ex.unobserve(Kx.target), null === (Hx = this.callbacks.get(Kx.target)) || void 0 === Hx || Hx()
-           }
-         })), this.whenVisible = (xx, Ex) => {
-           this.observer ? (this.callbacks.set(xx, Ex), this.observer.observe(xx)) : Ex()
+         this.listeners = []
+       }
+       addEventListener(pp) {
+         this.listeners.push(pp)
+       }
+       abort() {
+         this.listeners.forEach((pp => pp()))
+       }
+     }
+     let no, Xo;
+ 
+     function mo(pp) {
+       Xo = pp
+     }
+ 
+     function Wo(pp) {
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L617-L619` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L857-L858) · [Before (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L617-L619)

```diff
-       disconnect() {
-         var xx;
-         null === (xx = this.observer) || void 0 === xx || xx.disconnect()
+       _delete() {
+         return delete wo[this.app.options.appId], Promise.resolve()
```

#### 30. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L622-L631` → after: `L861-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L861-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L861-L866) · [Before (L622-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L622-L631)

```diff
-     var wE = Hx(1482);
-     const DE = new Set(["(", "{", "[", "<"]),
-       FE = new Set([")", "}", "]", ">"]),
-       XE = {
-         text: "var(--codeTooltipText, white)",
-         parameterName: "var(--codeTooltipParameterName, orange)",
-         parameter: "var(--codeTooltipParameter, cyan)",
-         suffix: "var(--codeTooltipSuffix, pink)",
-         docs: "var(--codeTooltipDocs, gray)"
-       };
+     let wo = {},
+       Po = [];
+     const Ho = {};
+     let uo, Yo, xo = "dataLayer",
+       Qo = "gtag",
+       Eo = !1;
```

#### 31. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L634` → after: `L869-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L869-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L869-L871) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L634)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       if (Eo) throw So.create("already-initialized");
+       pp.dataLayerName && (xo = pp.dataLayerName), pp.gtagName && (Qo = pp.gtagName)
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L636-L637` → after: `L873-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L873-L874) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L636-L637)

```diff
-       function Hx(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+     function to(pp, op, gp) {
+       ! function() {
```

#### 33. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L639-L647` → after: `L876-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L876-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L876-L881) · [Before (L639-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L639-L647)

```diff
-         for (const rx of xx) {
-           let xx;
-           xx = "punctuation" === rx.kind ? XE.text : "parameterName" === rx.kind ? XE.parameterName : Ex, Kx.push({
-             str: rx.text,
-             style: {
-               color: xx,
-               opacity: Hx ? .5 : void 0
-             }
-           })
+         if ((0, zp.M)() && pp.push("This is a browser extension environment."), (0, zp.j)() || pp.push("Cookies are not available."), pp.length > 0) {
+           const op = pp.map(((pp, op) => `(${op+1}) ${pp}`)).join(" "),
+             gp = So.create("invalid-analytics-context", {
+               errorInfo: op
+             });
+           Vo.warn(gp.message)
```

#### 34. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L649` → after: `L883-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L883-L888) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L649)

```diff
-         return Kx
+       }();
+       const Zp = pp.options.appId;
+       if (!Zp) throw So.create("no-app-id");
+       if (!pp.options.apiKey) {
+         if (!pp.options.measurementId) throw So.create("no-api-key");
+         Vo.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${pp.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
```

#### 35. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L651-L657` → after: `L890-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L890-L911) · [Before (L651-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L651-L657)

```diff
-       const Kx = [];
-       if (Kx.push(...Hx(xx.prefixDisplayParts, XE.text)), xx.parameters.length > 0) {
-         Kx.push("\n");
-         for (let rx = 0; rx < xx.parameters.length; rx++) {
-           const vx = xx.parameters[rx];
-           Kx.push("\t"), Kx.push(...Hx(vx.displayParts, XE.parameter, null !== Ex && rx !== Ex)), Kx.push("\n")
-         }
+       if (null != wo[Zp]) throw So.create("already-exists", {
+         id: Zp
+       });
+       if (!Eo) {
+         ! function(pp) {
+           let op = [];
+           Array.isArray(window[pp]) ? op = window[pp] : window[pp] = op
+         }(xo);
+         const {
+           wrappedGtag: pp,
+           gtagCore: op
+         } = function(pp, op, gp, Zp, Tp) {
+           let zp = function() {
+             for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
+             window[Zp].push(arguments)
+           };
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L659` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L913-L914) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L659)

```diff
-       return Kx.push(...Hx(xx.suffixDisplayParts, XE.suffix)), xx.documentation && (Kx.push("\n\n"), Kx.push(...Hx(xx.documentation, XE.docs))), Kx
+       wo[Zp] = co(pp, Po, Ho, op, uo, xo, gp);
+       return new Go(pp)
```

#### 37. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L669-L670` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L917-L921) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L669-L670)

```diff
-     function UE(xx) {
-       return "/" + xx
+     function eo() {
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
+       pp = (0, zp.G)(pp);
+       const op = (0, Zp.y)(pp, Uo);
+       return op.isInitialized() ? op.getImmediate() : fo(pp)
```

#### 38. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L674` → after: `L925-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L925-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L925-L944) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L674)

```diff
-       return !!xx && ((0, ax.l)(xx) || (0, ax.k)(xx))
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const gp = (0, Zp.y)(pp, Uo);
+       if (gp.isInitialized()) {
+         const pp = gp.getImmediate();
+         if ((0, zp.v)(op, gp.getOptions())) return pp;
+         throw So.create("already-initialized")
+       }
+       return gp.initialize({
+         options: op
+       })
+     }
+     async function Ko() {
+       if ((0, zp.M)()) return !1;
+       if (!(0, zp.j)()) return !1;
+       if (!(0, zp.V)()) return !1;
+       try {
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L678-L686` → after: `L948-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L948-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L948-L966) · [Before (L678-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L678-L686)

```diff
-       return () => {
-         let Kx = [...Ex.languageService.getSemanticDiagnostics(Hx), ...Ex.languageService.getSyntacticDiagnostics(Hx)];
-         return Kx = Kx.filter((xx => !(0, Ax.F)(xx.start) && !(0, Ax.F)(xx.length) && !VE.has(xx.code))), xx || (Kx = Kx.filter((xx => !IE.has(xx.code)))), Kx.map((xx => ({
-           from: xx.start,
-           to: xx.start + xx.length,
-           message: "string" === typeof xx.messageText ? xx.messageText : xx.messageText.messageText,
-           severity: lE.has(xx.code) ? "warning" : "error"
-         })))
-       }
+       pp = (0, zp.G)(pp), async function(pp, op, gp, Zp) {
+         if (Zp && Zp.global) return pp("set", {
+           screen_name: gp
+         }), Promise.resolve();
+         pp("config", await op, {
+           update: !0,
+           screen_name: gp
+         })
+       }(Yo, wo[pp.app.options.appId], op, gp).catch((pp => Vo.error(pp)))
+     }
+     async function pg(pp) {
+       return pp = (0, zp.G)(pp), async function(pp, op) {
+         const gp = await op;
+         return new Promise(((op, Zp) => {
+           pp("get", gp, "client_id", (pp => {
+             pp || Zp(So.create("no-client-id")), op(pp)
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L689-L706` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L969-L978) · [Before (L689-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L689-L706)

```diff
-     function JE(xx) {
-       return Ex => {
-         const Hx = document.createElement("div");
-         Hx.className = "CodeEditorTooltip";
-         let Kx = !1;
-         return queueMicrotask((() => {
-           Kx || (ox.render((0, wE.jsx)(hx.c, {
-             text: xx
-           }), Hx), Ex.requestMeasure())
-         })), {
-           dom: Hx,
-           destroy() {
-             Kx = !0, queueMicrotask((() => {
-               ox.unmountComponentAtNode(Hx)
-             }))
-           }
- ... (2 more removed lines; see GitHub link above)
+     function og(pp, op, gp) {
+       pp = (0, zp.G)(pp), async function(pp, op, gp, Zp) {
+         if (Zp && Zp.global) return pp("set", {
+           user_id: gp
+         }), Promise.resolve();
+         pp("config", await op, {
+           update: !0,
+           user_id: gp
+         })
+       }(Yo, wo[pp.app.options.appId], op, gp).catch((pp => Vo.error(pp)))
```

#### 41. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L710-L729` → after: `L982-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L982-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L982-L992) · [Before (L710-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L710-L729)

```diff
-       return Kx => {
-         var rx;
-         if (!Ex) return [];
-         const vx = null === (rx = Kx.selection.Ph[0]) || void 0 === rx ? void 0 : rx.head;
-         if (void 0 === vx) return [];
-         const Bx = xx.languageService.getSignatureHelpItems(Hx, vx, {});
-         if (!Bx || !Bx.items.length) return [];
-         const ox = Bx.applicableSpan.start - Bx.items[0].prefixDisplayParts.map((xx => xx.text)).join("").length,
-           fx = Bx.applicableSpan.start,
-           cx = Kx.doc.lineAt(vx),
-           Tx = cx.from,
-           px = Math.min(cx.to, vx);
-         let hx, Px;
-         return ox < Tx ? (hx = Tx, Px = px) : (hx = ox, Px = fx), [{
-           pos: hx,
-           end: Px,
- ... (4 more removed lines; see GitHub link above)
+       pp = (0, zp.G)(pp), async function(pp, op, gp, Zp) {
+         if (Zp && Zp.global) {
+           const op = {};
+           for (const pp of Object.keys(gp)) op[`user_properties.${pp}`] = gp[pp];
+           return pp("set", op), Promise.resolve()
+         }
+         pp("config", await op, {
+           update: !0,
+           user_properties: gp
+         })
+       }(Yo, wo[pp.app.options.appId], op, gp).catch((pp => Vo.error(pp)))
```

#### 42. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L733-L786` → after: `L996-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L996-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L996-L1013) · [Before (L733-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L733-L786)

```diff
-       return (Hx, Kx, rx) => {
-         const vx = xx.languageService.getQuickInfoAtPosition(Ex, Kx);
-         if (!vx) return [];
-         const Bx = vx.textSpan.start,
-           ox = vx.textSpan.start + vx.textSpan.length;
-         if (Kx < Bx || Kx >= ox) return [];
-         if (vx.kind === jx().ScriptElementKind.memberFunctionElement || vx.kind === jx().ScriptElementKind.variableElement && "declare" === vx.kindModifiers) {
-           const xx = vx.displayParts.findIndex((xx => "space" === xx.kind)); - 1 !== xx && (vx.displayParts = vx.displayParts.slice(xx));
-           const Ex = {
-               prefixDisplayParts: [],
-               parameters: [],
-               suffixDisplayParts: [],
-               documentation: []
-             },
-             Hx = vx.displayParts.findIndex((xx => "punctuation" === xx.kind && "(" === xx.text)); - 1 !== Hx && (Ex.prefixDisplayParts = vx.displayParts.slice(0, Hx + 1), vx.displayParts = vx.displayParts.slice(Hx + 1));
-           const Kx = vx.displayParts.findLastIndex((xx => "punctuation" === xx.kind && ")" === xx.text)); - 1 !== Kx && (Ex.suffixDisplayParts = vx.displayParts.slice(Kx), vx.displayParts = vx.displayParts.slice(0, Kx));
- ... (38 more removed lines; see GitHub link above)
+       pp = (0, zp.G)(pp), async function(pp, op) {
+         const gp = await pp;
+         window[`ga-disable-${gp}`] = !op
+       }(wo[pp.app.options.appId], op).catch((pp => Vo.error(pp)))
+     }
+ 
+     function Tg(pp) {
+       Yo ? Yo("set", pp) : Wo(pp)
+     }
+ 
+     function zg(pp, op, gp, Zp) {
+       pp = (0, zp.G)(pp), async function(pp, op, gp, Zp, Tp) {
+         if (Tp && Tp.global) pp("event", gp, Zp);
+         else {
+           const Tp = await op;
+           pp("event", gp, Object.assign(Object.assign({}, Zp), {
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L788-L794` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L1015) · [Before (L788-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L788-L794)

```diff
-         return [{
-           pos: Bx,
-           end: ox,
-           above: !0,
-           create: JE(fx)
-         }]
-       }
+       }(Yo, wo[pp.app.options.appId], op, gp, Zp).catch((pp => Vo.error(pp)))
```

#### 44. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L825-L842` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L1025) · [Before (L825-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L825-L842)

```diff
-         isLobbyCode: Ex,
-         code: Hx,
-         onChange: ox,
-         canEditCode: hx,
-         setTemporaryMessage: Zx,
-         onEscape: Ax,
-         showTooltips: mx,
-         lightMode: Lx,
-         collabState: Wx,
-         onRemoteDocChange: ix,
-         files: zx,
-         activePath: Nx,
-         pluginName: sx,
-         pluginFile: xE,
-         pluginSource: HE,
-         setActiveDocReplacer: KE,
- ... (2 more removed lines; see GitHub link above)
+         options: gp
```

#### 45. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L844-L1232` → after: `L1027-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1027-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L1027-L1032) · [Before (L844-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L844-L1232)

```diff
-       const [oE, fE] = (0, Bx.useState)(null), cE = null === Wx || void 0 === Wx ? void 0 : Wx.version, TE = null === Wx || void 0 === Wx ? void 0 : Wx.clientID, pE = (0, Bx.useRef)({
-         isLobbyCode: Ex,
-         files: zx,
-         code: Hx,
-         activePath: Nx
-       }), hE = (0, Bx.useRef)(ix);
-       hE.current = ix;
-       const PE = (0, Bx.useRef)(null),
-         ZE = (0, Bx.useRef)(Wx);
-       ZE.current = Wx;
-       const jE = (0, Bx.useRef)(null),
-         dE = (0, Bx.useRef)(null),
-         GE = (0, Bx.useRef)(null),
-         uE = (0, Bx.useRef)(Ax);
-       uE.current = Ax;
-       const aE = (0, Bx.useRef)(Hx);
- ... (373 more removed lines; see GitHub link above)
+       return to(pp.getProvider("app").getImmediate(), pp.getProvider("installations-internal").getImmediate(), gp)
+     }), "PUBLIC")), (0, Zp.B)(new Op.g("analytics-internal", (function(pp) {
+       try {
+         const op = pp.getProvider(Uo).getImmediate();
+         return {
+           logEvent: (pp, gp, Zp) => zg(op, pp, gp, Zp)
```

#### 46. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1234-L1235` → after: `L1034-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1034-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/326.js#L1034-L1039) · [Before (L1234-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/326.js#L1234-L1235)

```diff
-       }, qE)
-     }
+       } catch (op) {
+         throw So.create("interop-component-reg-failed", {
+           reason: op
+         })
+       }
+     }), "PRIVATE")), (0, Zp.R)(Dg, ag), (0, Zp.R)(Dg, ag, "esm2017")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (214 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L81` → after: `L5-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L5-L91) · [Before (L4-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L4-L81)

```diff
-   53415: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => qE,
-       g: () => AE,
-       h: () => dE,
-       j: () => fx,
-       l: () => gE,
-       n: () => cx,
-       o: () => hE
-     });
-     var Kx = Hx(53421),
-       rx = Hx(53423),
-       vx = Hx(53441);
-     class Bx {
-       constructor(xx, Ex, Hx, Kx) {
-         this.state = xx, this.pos = Ex, this.explicit = Hx, this.view = Kx, this.abortListeners = [], this.abortOnDocChange = !1
- ... (62 more removed lines; see GitHub link above)
+     42859: (pp, op, gp) => {
+         gp.r(op), gp.d(op, {
+           ActionCodeOperation: () => bp,
+           ActionCodeURL: () => pg,
+           AuthCredential: () => Ho,
+           AuthErrorCodes: () => Up,
+           EmailAuthCredential: () => to,
+           EmailAuthProvider: () => gg,
+           FacebookAuthProvider: () => Og,
+           FactorId: () => ap,
+           GithubAuthProvider: () => ag,
+           GoogleAuthProvider: () => Dg,
+           OAuthCredential: () => fo,
+           OAuthProvider: () => zg,
+           OperationType: () => lp,
+           PhoneAuthCredential: () => No,
+ ... (71 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L83-L87` → after: `L93-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L93-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L93-L100) · [Before (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L83-L87)

```diff
-     function cx(xx, Ex) {
-       return Hx => {
-         for (let Ex = (0, vx.sb)(Hx.state).resolveInner(Hx.pos, -1); Ex; Ex = Ex.parent) {
-           if (xx.indexOf(Ex.name) > -1) return null;
-           if (Ex.type.isTop) break
+         function zp(pp, op) {
+           var gp = {};
+           for (var Zp in pp) Object.prototype.hasOwnProperty.call(pp, Zp) && op.indexOf(Zp) < 0 && (gp[Zp] = pp[Zp]);
+           if (null != pp && "function" === typeof Object.getOwnPropertySymbols) {
+             var Tp = 0;
+             for (Zp = Object.getOwnPropertySymbols(pp); Tp < Zp.length; Tp++) op.indexOf(Zp[Tp]) < 0 && Object.prototype.propertyIsEnumerable.call(pp, Zp[Tp]) && (gp[Zp[Tp]] = pp[Zp[Tp]])
+           }
+           return gp
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L89-L118` → after: `L102-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L102-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L102-L139) · [Before (L89-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L89-L118)

```diff
-         return Ex(Hx)
-       }
-     }
-     class Tx {
-       constructor(xx, Ex, Hx, Kx) {
-         this.completion = xx, this.source = Ex, this.match = Hx, this.score = Kx
-       }
-     }
- 
-     function px(xx) {
-       return xx.selection.main.from
-     }
- 
-     function hx(xx, Ex) {
-       var Hx;
-       let {
- ... (14 more removed lines; see GitHub link above)
+         Object.create;
+         Object.create;
+         "function" === typeof SuppressedError && SuppressedError;
+         var Op = gp(42851),
+           Dp = gp(42845);
+         const ap = {
+             PHONE: "phone",
+             TOTP: "totp"
+           },
+           Bp = {
+             FACEBOOK: "facebook.com",
+             GITHUB: "github.com",
+             GOOGLE: "google.com",
+             PASSWORD: "password",
+             PHONE: "phone",
+             TWITTER: "twitter.com"
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L120` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L141-L142) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L120)

```diff
-           let cx = xx.toText(Ex);
+ 
+         function jp() {
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L122-L134` → after: `L144-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L144-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L144-L365) · [Before (L122-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L122-L134)

```diff
-             changes: {
-               from: fx.from + Bx,
-               to: rx == vx.from ? fx.to : fx.from + ox,
-               insert: cx
-             },
-             range: Kx.o.cursor(fx.from + Bx + cx.length)
-           }
-         })),
-         scrollIntoView: !0,
-         userEvent: "input.complete"
-       }
-     }
-     const jx = new WeakMap;
+             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
+           }
+         }
+         const qp = function() {
+             return {
+               "admin-restricted-operation": "This operation is restricted to administrators only.",
+               "argument-error": "",
+               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
+               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
+               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
+               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
+               "cordova-not-ready": "Cordova framework is not ready.",
+               "cors-unsupported": "This browser is not supported.",
+               "credential-already-in-use": "This credential is already associated with a different user account.",
+               "custom-token-mismatch": "The custom token corresponds to a different audience.",
+               "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
+ ... (206 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L136-L152` → after: `L367-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L367-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L367-L371) · [Before (L136-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L136-L152)

```diff
-     function Yx(xx) {
-       if (!Array.isArray(xx)) return xx;
-       let Ex = jx.get(xx);
-       return Ex || jx.set(xx, Ex = fx(xx)), Ex
-     }
-     const Sx = Kx.L.define(),
-       dx = Kx.L.define();
-     class Gx {
-       constructor(xx) {
-         this.pattern = xx, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
-         for (let Ex = 0; Ex < xx.length;) {
-           let Hx = (0, Kx.Y)(xx, Ex),
-             rx = (0, Kx.ab)(Hx);
-           this.chars.push(Hx);
-           let vx = xx.slice(Ex, Ex + rx),
-             Bx = vx.toUpperCase();
- ... (1 more removed lines; see GitHub link above)
+         function dp(pp) {
+           if (rp.logLevel <= Op.c.ERROR) {
+             for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
+             rp.error(`Auth (${Tp.h}): ${pp}`, ...gp)
+           }
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L154-L178` → after: `L373-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L373-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L373-L376) · [Before (L154-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L154-L178)

```diff
-         this.astral = xx.length != this.chars.length
-       }
-       ret(xx, Ex) {
-         return this.score = xx, this.matched = Ex, this
-       }
-       match(xx) {
-         if (0 == this.pattern.length) return this.ret(-100, []);
-         if (xx.length < this.pattern.length) return null;
-         let {
-           chars: Ex,
-           folded: Hx,
-           any: rx,
-           precise: vx,
-           byWord: Bx
-         } = this;
-         if (1 == Ex.length) {
- ... (9 more removed lines; see GitHub link above)
+ 
+         function Vp(pp) {
+           for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
+           throw Fp(pp, ...gp)
```

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L180-L189` → after: `L378-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L378-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L378-L381) · [Before (L180-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L180-L189)

```diff
-         let ox = xx.indexOf(this.pattern);
-         if (0 == ox) return this.ret(xx.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
-         let fx = Ex.length,
-           cx = 0;
-         if (ox < 0) {
-           for (let vx = 0, Bx = Math.min(xx.length, 200); vx < Bx && cx < fx;) {
-             let Bx = (0, Kx.Y)(xx, vx);
-             Bx != Ex[cx] && Bx != Hx[cx] || (rx[cx++] = vx), vx += (0, Kx.ab)(Bx)
-           }
-           if (cx < fx) return null
+ 
+         function vp(pp) {
+           for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
+           return Fp(pp, ...gp)
```

#### 9. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L191-L203` → after: `L383-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L383-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L383-L390) · [Before (L191-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L191-L203)

```diff
-         let Tx = 0,
-           px = 0,
-           hx = !1,
-           Px = 0,
-           Zx = -1,
-           jx = -1,
-           Yx = /[a-z]/.test(xx),
-           Sx = !0;
-         for (let dx = 0, Gx = Math.min(xx.length, 200), ux = 0; dx < Gx && px < fx;) {
-           let rx = (0, Kx.Y)(xx, dx);
-           ox < 0 && (Tx < fx && rx == Ex[Tx] && (vx[Tx++] = dx), Px < fx && (rx == Ex[Px] || rx == Hx[Px] ? (0 == Px && (Zx = dx), jx = dx + 1, Px++) : Px = 0));
-           let cx, Gx = rx < 255 ? rx >= 48 && rx <= 57 || rx >= 97 && rx <= 122 ? 2 : rx >= 65 && rx <= 90 ? 1 : 0 : (cx = (0, Kx.nb)(rx)) != cx.toLowerCase() ? 1 : cx != cx.toUpperCase() ? 2 : 0;
-           (!dx || 1 == Gx && Yx || 0 == ux && 0 != Gx) && (Ex[px] == rx || Hx[px] == rx && (hx = !0) ? Bx[px++] = dx : Bx.length && (Sx = !1)), ux = Gx, dx += (0, Kx.ab)(rx)
+ 
+         function Sp(pp, op, gp) {
+           const Tp = Object.assign(Object.assign({}, Cp()), {
+             [op]: gp
+           });
+           return new Zp.e("auth", "Firebase", Tp).create(op, {
+             appName: pp.name
+           })
```

#### 10. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L205-L212` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L392-L394) · [Before (L205-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L205-L212)

```diff
-         return px == fx && 0 == Bx[0] && Sx ? this.result((hx ? -200 : 0) - 100, Bx, xx) : Px == fx && 0 == Zx ? this.ret(-200 - xx.length + (jx == xx.length ? 0 : -100), [0, jx]) : ox > -1 ? this.ret(-700 - xx.length, [ox, ox + this.pattern.length]) : Px == fx ? this.ret(-900 -  … [truncated]
-       }
-       result(xx, Ex, Hx) {
-         let rx = [],
-           vx = 0;
-         for (let Bx of Ex) {
-           let xx = Bx + (this.astral ? (0, Kx.ab)((0, Kx.Y)(Hx, Bx)) : 1);
-           vx && rx[vx - 1] == Bx ? rx[vx - 1] = xx : (rx[vx++] = Bx, rx[vx++] = xx)
+ 
+         function Rp(pp, op, gp) {
+           if (!(op instanceof gp)) throw gp.name !== op.constructor.name && Vp(pp, "argument-error"), Sp(pp, "argument-error", `Type of ${op.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
```

#### 11. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L259-L261` → after: `L397-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L397-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L397-L405) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L259-L261)

```diff
-     function Rx(xx, Ex) {
-       return xx ? Ex ? xx + " " + Ex : xx : Ex
-     }
+         function Fp(pp) {
+           for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
+           if ("string" !== typeof pp) {
+             const op = gp[0],
+               Zp = [...gp.slice(1)];
+             return Zp[0] && (Zp[0].appName = pp.name), pp._errorFactory.create(op, ...Zp)
+           }
+           return ip.create(pp, ...gp)
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L263-L283` → after: `L407-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L407-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L407-L412) · [Before (L263-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L263-L283)

```diff
-     function tx(xx, Ex, Hx, Kx, vx, Bx) {
-       let ox, fx, cx = xx.textDirection == rx.f.RTL,
-         Tx = cx,
-         px = !1,
-         hx = "top",
-         Px = Ex.left - vx.left,
-         Zx = vx.right - Ex.right,
-         jx = Kx.right - Kx.left,
-         Yx = Kx.bottom - Kx.top;
-       if (Tx && Px < Math.min(jx, Zx) ? Tx = !1 : !Tx && Zx < Math.min(jx, Px) && (Tx = !0), jx <= (Tx ? Px : Zx)) ox = Math.max(vx.top, Math.min(Hx.top, vx.bottom - Yx)) - Ex.top, fx = Math.min(400, Tx ? Px : Zx);
-       else {
-         px = !0, fx = Math.min(400, (cx ? Ex.right : vx.right - Ex.left) - 30);
-         let xx = vx.bottom - Ex.bottom;
-         xx >= Yx || xx > Ex.top ? ox = Hx.bottom - Ex.top : (hx = "bottom", ox = Ex.bottom - Hx.top)
-       }
-       return {
- ... (5 more removed lines; see GitHub link above)
+         function Ap(pp, op) {
+           if (!pp) {
+             for (var gp = arguments.length, Zp = new Array(gp > 2 ? gp - 2 : 0), Tp = 2; Tp < gp; Tp++) Zp[Tp - 2] = arguments[Tp];
+             throw Fp(op, ...Zp)
+           }
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L285-L294` → after: `L414-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L414-L416) · [Before (L285-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L285-L294)

```diff
-     function bx(xx, Ex, Hx) {
-       if (xx <= Hx) return {
-         from: 0,
-         to: xx
-       };
-       if (Ex < 0 && (Ex = 0), Ex <= xx >> 1) {
-         let xx = Math.floor(Ex / Hx);
-         return {
-           from: xx * Hx,
-           to: (xx + 1) * Hx
+         function yp(pp) {
+           const op = "INTERNAL ASSERTION FAILED: " + pp;
+           throw dp(op), new Error(op)
```

#### 14. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L296-L385` → after: `L418-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L418-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L418-L420) · [Before (L296-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L296-L385)

```diff
-       }
-       let Kx = Math.floor((xx - Ex) / Hx);
-       return {
-         from: xx - (Kx + 1) * Hx,
-         to: xx - Kx * Hx
-       }
-     }
-     class Qx {
-       constructor(xx, Ex, Hx) {
-         this.view = xx, this.stateField = Ex, this.applyCompletion = Hx, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
-           read: () => this.measureInfo(),
-           write: xx => this.placeInfo(xx),
-           key: this
-         }, this.space = null, this.currentClass = "";
-         let Kx = xx.state.field(Ex),
-           {
- ... (74 more removed lines; see GitHub link above)
+ 
+         function sp(pp, op) {
+           pp || yp(op)
```

#### 15. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L387-L393` → after: `L422-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L422-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L422-L425) · [Before (L387-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L387-L393)

```diff
-       }
-       updateTooltipClass(xx) {
-         let Ex = this.tooltipClass(xx);
-         if (Ex != this.currentClass) {
-           for (let xx of this.currentClass.split(" ")) xx && this.dom.classList.remove(xx);
-           for (let xx of Ex.split(" ")) xx && this.dom.classList.add(xx);
-           this.currentClass = Ex
+ 
+         function Jp() {
+           var pp;
+           return "undefined" !== typeof self && (null === (pp = self.location) || void 0 === pp ? void 0 : pp.href) || ""
```

#### 16. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L395-L416` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L427-L429) · [Before (L395-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L395-L416)

```diff
-       }
-       positioned(xx) {
-         this.space = xx, this.info && this.view.requestMeasure(this.placeInfoReq)
-       }
-       updateSel() {
-         let xx = this.view.state.field(this.stateField),
-           Ex = xx.open;
-         (Ex.selected > -1 && Ex.selected < this.range.from || Ex.selected >= this.range.to) && (this.range = bx(Ex.options.length, Ex.selected, this.view.state.facet(ax).maxRenderedOptions), this.showOptions(Ex.options, xx.id));
-         let Hx = this.updateSelectedOption(Ex.selected);
-         if (Hx) {
-           this.destroyInfo();
-           let {
-             completion: Kx
-           } = Ex.options[Ex.selected], {
-             info: vx
-           } = Kx;
- ... (6 more removed lines; see GitHub link above)
+ 
+         function Lp() {
+           return "http:" === kp() || "https:" === kp()
```

#### 17. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L418-L428` → after: `L431-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L431-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L431-L434) · [Before (L418-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L418-L428)

```diff
-       }
-       addInfoPane(xx, Ex) {
-         this.destroyInfo();
-         let Hx = this.info = document.createElement("div");
-         if (Hx.className = "cm-tooltip cm-completionInfo", Hx.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != xx.nodeType) Hx.appendChild(xx), this.infoDestroy = null;
-         else {
-           let {
-             dom: Ex,
-             destroy: Kx
-           } = xx;
-           Hx.appendChild(Ex), this.infoDestroy = Kx || null
+ 
+         function kp() {
+           var pp;
+           return "undefined" !== typeof self && (null === (pp = self.location) || void 0 === pp ? void 0 : pp.protocol) || null
```

#### 18. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L430-L455` → after: `L436-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L436-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L436-L438) · [Before (L430-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L430-L455)

```diff
-         this.dom.appendChild(Hx), this.view.requestMeasure(this.placeInfoReq)
-       }
-       updateSelectedOption(xx) {
-         let Ex = null;
-         for (let Hx = this.list.firstChild, Kx = this.range.from; Hx; Hx = Hx.nextSibling, Kx++) "LI" == Hx.nodeName && Hx.id ? Kx == xx ? Hx.hasAttribute("aria-selected") || (Hx.setAttribute("aria-selected", "true"), Ex = Hx) : Hx.hasAttribute("aria-selected") && (Hx.removeAttri … [truncated]
-         return Ex && function(xx, Ex) {
-           let Hx = xx.getBoundingClientRect(),
-             Kx = Ex.getBoundingClientRect(),
-             rx = Hx.height / xx.offsetHeight;
-           Kx.top < Hx.top ? xx.scrollTop -= (Hx.top - Kx.top) / rx : Kx.bottom > Hx.bottom && (xx.scrollTop += (Kx.bottom - Hx.bottom) / rx)
-         }(this.list, Ex), Ex
-       }
-       measureInfo() {
-         let xx = this.dom.querySelector("[aria-selected]");
-         if (!xx || !this.info) return null;
-         let Ex = this.dom.getBoundingClientRect(),
- ... (10 more removed lines; see GitHub link above)
+         class Mp {
+           constructor(pp, op) {
+             this.shortDelay = pp, this.longDelay = op, sp(op > pp, "Short delay should be less than long delay!"), this.isMobile = (0, Zp.Z)() || (0, Zp.ab)()
```

#### 19. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L458-L490` → after: `L539-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L539-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L539-L563) · [Before (L458-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L458-L490)

```diff
-         return Kx.top > Math.min(rx.bottom, Ex.bottom) - 10 || Kx.bottom < Math.max(rx.top, Ex.top) + 10 ? null : this.view.state.facet(ax).positionInfo(this.view, Ex, Kx, Hx, rx, this.dom)
-       }
-       placeInfo(xx) {
-         this.info && (xx ? (xx.style && (this.info.style.cssText = xx.style), this.info.className = "cm-tooltip cm-completionInfo " + (xx.class || "")) : this.info.style.cssText = "top: -1e6px")
-       }
-       createListBox(xx, Ex, Hx) {
-         const Kx = document.createElement("ul");
-         Kx.id = Ex, Kx.setAttribute("role", "listbox"), Kx.setAttribute("aria-expanded", "true"), Kx.setAttribute("aria-label", this.view.state.phrase("Completions")), Kx.addEventListener("mousedown", (xx => {
-           xx.target == Kx && xx.preventDefault()
-         }));
-         let rx = null;
-         for (let vx = Hx.from; vx < Hx.to; vx++) {
-           let {
-             completion: Bx,
-             match: ox
-           } = xx[vx], {
- ... (17 more removed lines; see GitHub link above)
+         async function wp(pp, op, gp) {
+           pp._canInitEmulator = !1;
+           const Tp = Object.assign(Object.assign({}, mp), op);
+           try {
+             const op = new Yp(pp),
+               Zp = await Promise.race([gp(), op.promise]);
+             op.clearNetworkTimeout();
+             const zp = await Zp.json();
+             if ("needConfirmation" in zp) throw xp(pp, "account-exists-with-different-credential", zp);
+             if (Zp.ok && !("errorMessage" in zp)) return zp;
+             {
+               const op = Zp.ok ? zp.errorMessage : zp.error.message,
+                 [gp, Op] = op.split(" : ");
+               if ("FEDERATED_USER_ID_ALREADY_LINKED" === gp) throw xp(pp, "credential-already-in-use", zp);
+               if ("EMAIL_EXISTS" === gp) throw xp(pp, "email-already-in-use", zp);
+               if ("USER_DISABLED" === gp) throw xp(pp, "user-disabled", zp);
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L493-L505` → after: `L566-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L566-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L566-L572) · [Before (L493-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L493-L505)

```diff
-         return Hx.from && Kx.classList.add("cm-completionListIncompleteTop"), Hx.to < xx.length && Kx.classList.add("cm-completionListIncompleteBottom"), Kx
-       }
-       destroyInfo() {
-         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
-       }
-       destroy() {
-         this.destroyInfo()
-       }
-     }
- 
-     function nx(xx, Ex) {
-       return Hx => new Qx(Hx, xx, Ex)
-     }
+         async function Pp(pp, op, gp, Zp) {
+           let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+           const zp = await Gp(pp, op, gp, Zp, Tp);
+           return "mfaPendingCredential" in zp && Vp(pp, "multi-factor-auth-required", {
+             _serverResponse: zp
+           }), zp
+         }
```

#### 21. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L507-L567` → after: `L574-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L574-L582) · [Before (L507-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L507-L567)

```diff
-     function wx(xx) {
-       return 100 * (xx.boost || 0) + (xx.apply ? 10 : 0) + (xx.info ? 5 : 0) + (xx.type ? 1 : 0)
-     }
-     class Dx {
-       constructor(xx, Ex, Hx, Kx, rx, vx) {
-         this.options = xx, this.attrs = Ex, this.tooltip = Hx, this.timestamp = Kx, this.selected = rx, this.disabled = vx
-       }
-       setSelected(xx, Ex) {
-         return xx == this.selected || xx >= this.options.length ? this : new Dx(this.options, gx(Ex, xx), this.tooltip, this.timestamp, xx, this.disabled)
-       }
-       static build(xx, Ex, Hx, Kx, rx, vx) {
-         if (Kx && !vx && xx.some((xx => xx.isPending))) return Kx.setDisabled();
-         let Bx = function(xx, Ex) {
-           let Hx = [],
-             Kx = null,
-             rx = null,
- ... (45 more removed lines; see GitHub link above)
+         function Hp(pp, op, gp, Zp) {
+           const Tp = `${op}${gp}?${Zp}`;
+           return pp.config.emulator ? np(pp.config, Tp) : `${pp.config.apiScheme}://${Tp}`
+         }
+         class Yp {
+           constructor(pp) {
+             this.auth = pp, this.timer = null, this.promise = new Promise(((pp, op) => {
+               this.timer = setTimeout((() => op(vp(this.auth, "network-request-failed"))), Wp.get())
+             }))
```

#### 22. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L569-L574` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L584-L585) · [Before (L569-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L569-L574)

```diff
-           let ox = [],
-             fx = null,
-             cx = Bx.compareCompletions;
-           for (let Tx of Hx.sort(((xx, Ex) => Ex.score - xx.score || cx(xx.completion, Ex.completion)))) {
-             let xx = Tx.completion;
-             !fx || fx.label != xx.label || fx.detail != xx.detail || null != fx.type && null != xx.type && fx.type != xx.type || fx.apply != xx.apply || fx.boost != xx.boost ? ox.push(Tx) : wx(Tx.completion) > wx(fx) && (ox[ox.length - 1] = Tx), fx = Tx.completion
+           clearNetworkTimeout() {
+             clearTimeout(this.timer)
```

#### 23. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L644-L732` → after: `L589-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L589-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L589-L596) · [Before (L644-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L644-L732)

```diff
-     function gx(xx, Ex) {
-       let Hx = {
-         "aria-autocomplete": "list",
-         "aria-haspopup": "listbox",
-         "aria-controls": xx
-       };
-       return Ex > -1 && (Hx["aria-activedescendant"] = xx + "-" + Ex), Hx
-     }
-     const Vx = [];
- 
-     function Ix(xx, Ex) {
-       if (xx.isUserEvent("input.complete")) {
-         let Hx = xx.annotation(Px);
-         if (Hx && Ex.activateOnCompletion(Hx)) return 12
-       }
-       let Hx = xx.isUserEvent("input.type");
- ... (73 more removed lines; see GitHub link above)
+         function xp(pp, op, gp) {
+           const Zp = {
+             appName: pp.name
+           };
+           gp.email && (Zp.email = gp.email), gp.phoneNumber && (Zp.phoneNumber = gp.phoneNumber);
+           const Tp = vp(pp, op, Zp);
+           return Tp.customData._tokenResponse = gp, Tp
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L734-L742` → after: `L598-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L598-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L598-L603) · [Before (L734-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L734-L742)

```diff
-     function Mx(xx, Ex) {
-       const Hx = Ex.completion.apply || Ex.completion.label;
-       let Kx = xx.state.field(kx).active.find((xx => xx.source == Ex.source));
-       return Kx instanceof yx && ("string" == typeof Hx ? xx.dispatch({
-         ...Zx(xx.state, Hx, Kx.from, Kx.to),
-         annotations: Px.of(Ex.completion)
-       }) : Hx(xx, Ex.completion, Kx.from, Kx.to), !0)
-     }
-     const Jx = nx(kx, Mx);
+         function Qp(pp) {
+           if (pp) try {
+             const op = new Date(Number(pp));
+             if (!isNaN(op.getTime())) return op.toUTCString()
+           } catch (op) {}
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L744-L770` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L605-L607) · [Before (L744-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L744-L770)

```diff
-     function ex(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
-       return Hx => {
-         let Kx = Hx.state.field(kx, !1);
-         if (!Kx || !Kx.open || Kx.open.disabled || Date.now() - Kx.open.timestamp < Hx.state.facet(ax).interactionDelay) return !1;
-         let vx, Bx = 1;
-         "page" == Ex && (vx = (0, rx.z)(Hx, Kx.open.tooltip)) && (Bx = Math.max(2, Math.floor(vx.dom.offsetHeight / vx.dom.querySelector("li").offsetHeight) - 1));
-         let {
-           length: ox
-         } = Kx.open.options, fx = Kx.open.selected > -1 ? Kx.open.selected + Bx * (xx ? 1 : -1) : xx ? 0 : ox - 1;
-         return fx < 0 ? fx = "page" == Ex ? 0 : ox - 1 : fx >= ox && (fx = "page" == Ex ? ox - 1 : 0), Hx.dispatch({
-           effects: Ax.of(fx)
-         }), !0
-       }
-     }
-     const mx = xx => !!xx.state.field(kx, !1) && (xx.dispatch({
- ... (11 more removed lines; see GitHub link above)
+         function Ep(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return (0, Zp.G)(pp).getIdToken(op)
```

#### 26. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L772-L789` → after: `L609-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L609-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L609-L624) · [Before (L772-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L772-L789)

```diff
-         update(xx) {
-           let Ex = xx.state.field(kx),
-             Hx = xx.state.facet(ax);
-           if (!xx.selectionSet && !xx.docChanged && xx.startState.field(kx) == Ex) return;
-           let Kx = xx.transactions.some((xx => {
-             let Ex = Ix(xx, Hx);
-             return 8 & Ex || (xx.selection || xx.docChanged) && !(3 & Ex)
-           }));
-           for (let ox = 0; ox < this.running.length; ox++) {
-             let Ex = this.running[ox];
-             if (Kx || Ex.context.abortOnDocChange && xx.docChanged || Ex.updates.length + xx.transactions.length > 50 && Date.now() - Ex.time > 1e3) {
-               for (let xx of Ex.context.abortListeners) try {
-                 xx()
-               } catch (Bx) {
-                 (0, rx.O)(this.view.state, Bx)
-               }
- ... (2 more removed lines; see GitHub link above)
+         async function hp(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const gp = (0, Zp.G)(pp),
+             Tp = await gp.getIdToken(op),
+             zp = ep(Tp);
+           Ap(zp && zp.exp && zp.auth_time && zp.iat, gp.auth, "internal-error");
+           const Op = "object" === typeof zp.firebase ? zp.firebase : void 0,
+             Dp = null === Op || void 0 === Op ? void 0 : Op.sign_in_provider;
+           return {
+             claims: zp,
+             token: Tp,
+             authTime: Qp(tp(zp.auth_time)),
+             issuedAtTime: Qp(tp(zp.iat)),
+             expirationTime: Qp(tp(zp.exp)),
+             signInProvider: Dp || null,
+             signInSecondFactor: (null === Op || void 0 === Op ? void 0 : Op.sign_in_second_factor) || null
```

#### 27. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L796-L802` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L627-L629) · [Before (L796-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L796-L802)

```diff
-         startUpdate() {
-           this.debounceUpdate = -1, this.pendingStart = !1;
-           let {
-             state: xx
-           } = this.view, Ex = xx.field(kx);
-           for (let Hx of Ex.active) Hx.isPending && !this.running.some((xx => xx.active.source == Hx.source)) && this.startQuery(Hx);
-           this.running.length && Ex.open && Ex.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ax).updateSyncTime))
+ 
+         function tp(pp) {
+           return 1e3 * Number(pp)
```

#### 28. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L804-L814` → after: `L631-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L631-L640) · [Before (L804-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L804-L814)

```diff
-         startQuery(xx) {
-           let {
-             state: Ex
-           } = this.view, Hx = px(Ex), Kx = new Bx(Ex, Hx, xx.explicit, this.view), vx = new Lx(xx, Kx);
-           this.running.push(vx), Promise.resolve(xx.source(Kx)).then((xx => {
-             vx.context.aborted || (vx.done = xx || null, this.scheduleAccept())
-           }), (xx => {
-             this.view.dispatch({
-               effects: dx.of(null)
-             }), (0, rx.O)(this.view.state, xx)
-           }))
+ 
+         function ep(pp) {
+           const [op, gp, Tp] = pp.split(".");
+           if (void 0 === op || void 0 === gp || void 0 === Tp) return dp("JWT malformed, contained fewer than 3 sections"), null;
+           try {
+             const pp = (0, Zp.n)(gp);
+             return pp ? JSON.parse(pp) : (dp("Failed to decode base64 JWT payload"), null)
+           } catch (zp) {
+             return dp("Caught error parsing JWT payload as JSON", null === zp || void 0 === zp ? void 0 : zp.toString()), null
+           }
```

#### 29. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L816-L817` → after: `L642-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L642-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L642-L653) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L816-L817)

```diff
-         scheduleAccept() {
-           this.running.every((xx => void 0 !== xx.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ax).updateSyncTime))
+         async function fp(pp, op) {
+           if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return op;
+           try {
+             return await op
+           } catch (gp) {
+             throw gp instanceof Zp.h && function(pp) {
+               let {
+                 code: op
+               } = pp;
+               return "auth/user-disabled" === op || "auth/user-token-expired" === op
+             }(gp) && pp.auth.currentUser === pp && await pp.auth.signOut(), gp
+           }
```

#### 30. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L819-L836` → after: `L655-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L655-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L655-L688) · [Before (L819-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L819-L836)

```diff
-         accept() {
-           var xx;
-           this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
-           let Ex = [],
-             Hx = this.view.state.facet(ax),
-             Kx = this.view.state.field(kx);
-           for (let rx = 0; rx < this.running.length; rx++) {
-             let vx = this.running[rx];
-             if (void 0 === vx.done) continue;
-             if (this.running.splice(rx--, 1), vx.done) {
-               let Kx = px(vx.updates.length ? vx.updates[0].startState : this.view.state),
-                 rx = Math.min(Kx, vx.done.from + (vx.active.explicit ? 0 : 1)),
-                 Bx = new yx(vx.active.source, vx.active.explicit, rx, vx.done, vx.done.from, null !== (xx = vx.done.to) && void 0 !== xx ? xx : Kx);
-               for (let xx of vx.updates) Bx = Bx.update(xx, Hx);
-               if (Bx.hasResult()) {
-                 Ex.push(Bx);
- ... (2 more removed lines; see GitHub link above)
+         class Kp {
+           constructor(pp) {
+             this.user = pp, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
+           }
+           _start() {
+             this.isRunning || (this.isRunning = !0, this.schedule())
+           }
+           _stop() {
+             this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
+           }
+           getInterval(pp) {
+             var op;
+             if (pp) {
+               const pp = this.errorBackoff;
+               return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), pp
+             } {
+ ... (18 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L838-L847` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L690-L691) · [Before (L838-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L838-L847)

```diff
-             let Bx = Kx.active.find((xx => xx.source == vx.active.source));
-             if (Bx && Bx.isPending)
-               if (null == vx.done) {
-                 let xx = new lx(vx.active.source, 0);
-                 for (let Ex of vx.updates) xx = xx.update(Ex, Hx);
-                 xx.isPending || Ex.push(xx)
-               } else this.startQuery(Bx)
-           }(Ex.length || Kx.open && Kx.open.disabled) && this.view.dispatch({
-             effects: Ux.of(Ex)
-           })
+             this.schedule()
+           }
```

#### 32. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L849-L857` → after: `L693-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L693-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L693-L706) · [Before (L849-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L849-L857)

```diff
-       }, {
-         eventHandlers: {
-           blur(xx) {
-             let Ex = this.view.state.field(kx, !1);
-             if (Ex && Ex.tooltip && this.view.state.facet(ax).closeOnBlur) {
-               let Hx = Ex.open && (0, rx.z)(this.view, Ex.open.tooltip);
-               Hx && Hx.dom.contains(xx.relatedTarget) || setTimeout((() => this.view.dispatch({
-                 effects: dx.of(null)
-               })), 10)
+         class Np {
+           constructor(pp, op) {
+             this.createdAt = pp, this.lastLoginAt = op, this._initializeTime()
+           }
+           _initializeTime() {
+             this.lastSignInTime = Qp(this.lastLoginAt), this.creationTime = Qp(this.createdAt)
+           }
+           _copy(pp) {
+             this.createdAt = pp.createdAt, this.lastLoginAt = pp.lastLoginAt, this._initializeTime()
+           }
+           toJSON() {
+             return {
+               createdAt: this.createdAt,
+               lastLoginAt: this.lastLoginAt
```

#### 33. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L869-L908` → after: `L710-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L710-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L710-L832) · [Before (L869-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L869-L908)

```diff
-       }),
-       Wx = "object" == typeof navigator && /Win/.test(navigator.platform),
-       ix = Kx.w.highest(rx.h.domEventHandlers({
-         keydown(xx, Ex) {
-           let Hx = Ex.state.field(kx, !1);
-           if (!Hx || !Hx.open || Hx.open.disabled || Hx.open.selected < 0 || xx.key.length > 1 || xx.ctrlKey && (!Wx || !xx.altKey) || xx.metaKey) return !1;
-           let Kx = Hx.open.options[Hx.open.selected],
-             rx = Hx.active.find((xx => xx.source == Kx.source)),
-             vx = Kx.completion.commitCharacters || rx.result.commitCharacters;
-           return vx && vx.indexOf(xx.key) > -1 && Mx(Ex, Kx), !1
-         }
-       })),
-       zx = rx.h.baseTheme({
-         ".cm-tooltip.cm-tooltip-autocomplete": {
-           "& > ul": {
-             fontFamily: "monospace",
- ... (24 more removed lines; see GitHub link above)
+         async function po(pp) {
+           var op;
+           const gp = pp.auth,
+             Zp = await pp.getIdToken(),
+             Tp = await fp(pp, async function(pp, op) {
+               return Gp(pp, "POST", "/v1/accounts:lookup", op)
+             }(gp, {
+               idToken: Zp
+             }));
+           Ap(null === Tp || void 0 === Tp ? void 0 : Tp.users.length, gp, "internal-error");
+           const Op = Tp.users[0];
+           pp._notifyReloadListener(Op);
+           const Dp = (null === (op = Op.providerUserInfo) || void 0 === op ? void 0 : op.length) ? Op.providerUserInfo.map((pp => {
+             var {
+               providerId: op
+             } = pp, gp = zp(pp, ["providerId"]);
+ ... (107 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L911-L1036` → after: `L835-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L835-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L835-L836) · [Before (L911-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L911-L1036)

```diff
-         },
-         "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
-           background: "#17c",
-           color: "white"
-         },
-         "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
-           background: "#777"
-         },
-         "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
-           background: "#347",
-           color: "white"
-         },
-         "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
-           background: "#444"
-         },
-         ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
- ... (110 more removed lines; see GitHub link above)
+           _assign(pp) {
+             this.accessToken = pp.accessToken, this.refreshToken = pp.refreshToken, this.expirationTime = pp.expirationTime
```

#### 35. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1038-L1069` → after: `L838-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L838-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L838-L842) · [Before (L1038-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1038-L1069)

```diff
-         }
-       });
-     class Nx {
-       constructor(xx, Ex, Hx, Kx) {
-         this.field = xx, this.line = Ex, this.from = Hx, this.to = Kx
-       }
-     }
-     class Cx {
-       constructor(xx, Ex, Hx) {
-         this.field = xx, this.from = Ex, this.to = Hx
-       }
-       map(xx) {
-         let Ex = xx.mapPos(this.from, -1, Kx.v.TrackDel),
-           Hx = xx.mapPos(this.to, 1, Kx.v.TrackDel);
-         return null == Ex || null == Hx ? null : new Cx(this.field, Ex, Hx)
-       }
- ... (16 more removed lines; see GitHub link above)
+           _clone() {
+             return Object.assign(new go, this.toJSON())
+           }
+           _performRefresh() {
+             return yp("not implemented")
```

#### 36. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1073-L1076` → after: `L845-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L845-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L845-L849) · [Before (L1073-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1073-L1076)

```diff
-         let ox = this.fieldPositions.map((xx => new Cx(xx.field, Kx[xx.line] + xx.from, Kx[xx.line] + xx.to)));
-         return {
-           text: Hx,
-           Ph: ox
+ 
+         function Zo(pp, op) {
+           Ap("string" === typeof pp || "undefined" === typeof pp, "internal-error", {
+             appName: op
+           })
```

#### 37. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1078-L1108` → after: `L851-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L851-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L851-L973) · [Before (L1078-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1078-L1108)

```diff
-       }
-       static parse(xx) {
-         let Ex, Hx = [],
-           Kx = [],
-           rx = [];
-         for (let vx of xx.split(/\r\n?|\n/)) {
-           for (; Ex = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(vx);) {
-             let xx = Ex[1] ? +Ex[1] : null,
-               Bx = Ex[2] || Ex[3] || "",
-               ox = -1,
-               fx = Bx.replace(/\\[{}]/g, (xx => xx[1]));
-             for (let Ex = 0; Ex < Hx.length; Ex++)(null != xx ? Hx[Ex].seq == xx : fx && Hx[Ex].name == fx) && (ox = Ex);
-             if (ox < 0) {
-               let Ex = 0;
-               for (; Ex < Hx.length && (null == xx || null != Hx[Ex].seq && Hx[Ex].seq < xx);) Ex++;
-               Hx.splice(Ex, 0, {
- ... (15 more removed lines; see GitHub link above)
+         class To {
+           constructor(pp) {
+             var {
+               uid: op,
+               auth: gp,
+               stsTokenManager: Zp
+             } = pp, Tp = zp(pp, ["uid", "auth", "stsTokenManager"]);
+             this.providerId = "firebase", this.proactiveRefresh = new Kp(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = op, this.auth = gp, this.stsTokenManager = Zp, this.accessToken = Zp.accessToken, this.displayName = Tp.displayName || null, this.ema … [truncated]
+           }
+           async getIdToken(pp) {
+             const op = await fp(this, this.stsTokenManager.getToken(this.auth, pp));
+             return Ap(op, this.auth, "internal-error"), this.accessToken !== op && (this.accessToken = op, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), op
+           }
+           getIdTokenResult(pp) {
+             return hp(this, pp)
+           }
+ ... (107 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1110-L1120` → after: `L975-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L975-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L975-L987) · [Before (L1110-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1110-L1120)

```diff
-         return new sx(Kx, rx)
-       }
-     }
-     let xE = rx.c.widget({
-         widget: new class extends rx.n {
-           toDOM() {
-             let xx = document.createElement("span");
-             return xx.className = "cm-snippetFieldPosition", xx
-           }
-           ignoreEvent() {
-             return !1
+         const zo = new Map;
+ 
+         function Oo(pp) {
+           sp(pp instanceof Function, "Expected a class definition");
+           let op = zo.get(pp);
+           return op ? (sp(op instanceof pp, "Instance stored in cache mismatched with class"), op) : (op = new pp, zo.set(pp, op), op)
+         }
+         class Do {
+           constructor() {
+             this.type = "NONE", this.storage = {}
+           }
+           async _isAvailable() {
+             return !0
```

#### 39. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1123-L1136` → after: `L1002-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1002-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1002-L1061) · [Before (L1123-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1123-L1136)

```diff
-       }),
-       EE = rx.c.mark({
-         class: "cm-snippetField"
-       });
-     class HE {
-       constructor(xx, Ex) {
-         this.Ph = xx, this.active = Ex, this.deco = rx.c.set(xx.map((xx => (xx.from == xx.to ? xE : EE).range(xx.from, xx.to))), !0)
-       }
-       map(xx) {
-         let Ex = [];
-         for (let Hx of this.Ph) {
-           let Kx = Hx.map(xx);
-           if (!Kx) return null;
-           Ex.push(Kx)
+         Do.type = "NONE";
+         const ao = Do;
+ 
+         function Bo(pp, op, gp) {
+           return `firebase:${pp}:${op}:${gp}`
+         }
+         class Io {
+           constructor(pp, op, gp) {
+             this.persistence = pp, this.auth = op, this.userKey = gp;
+             const {
+               config: Zp,
+               name: Tp
+             } = this.auth;
+             this.fullUserKey = Bo(this.userKey, Zp.apiKey, Tp), this.fullPersistenceKey = Bo("persistence", Zp.apiKey, Tp), this.boundEventHandler = op._onStorageEvent.bind(op), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
+           }
+           setCurrentUser(pp) {
+ ... (44 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1160-L1162` → after: `L1064-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1064-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1064-L1083) · [Before (L1160-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1160-L1162)

```diff
-     function BE(xx, Ex) {
-       return Kx.o.create(xx.filter((xx => xx.field == Ex)).map((xx => Kx.o.range(xx.from, xx.to))))
-     }
+         function bo(pp) {
+           const op = pp.toLowerCase();
+           if (op.includes("opera/") || op.includes("opr/") || op.includes("opios/")) return "Opera";
+           if (io(op)) return "IEMobile";
+           if (op.includes("msie") || op.includes("trident/")) return "IE";
+           if (op.includes("edge/")) return "Edge";
+           if (jo(op)) return "Firefox";
+           if (op.includes("silk/")) return "Silk";
+           if (ro(op)) return "Blackberry";
+           if (Vo(op)) return "Webos";
+           if (qo(op)) return "Safari";
+           if ((op.includes("chrome/") || Co(op)) && !op.includes("edge/")) return "Chrome";
+           if (Uo(op)) return "Android";
+           {
+             const op = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
+               gp = pp.match(op);
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1164-L1184` → after: `L1085-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1085-L1087) · [Before (L1164-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1164-L1184)

```diff
-     function oE(xx) {
-       let Ex = sx.parse(xx);
-       return (xx, Hx, rx, vx) => {
-         let {
-           text: Bx,
-           Ph: ox
-         } = Ex.instantiate(xx.state, rx), {
-           main: fx
-         } = xx.state.selection, cx = {
-           changes: {
-             from: rx,
-             to: vx == fx.from ? fx.to : vx,
-             insert: Kx.R.of(Bx)
-           },
-           scrollIntoView: !0,
-           annotations: Hx ? [Px.of(Hx), Kx.V.userEvent.of("input.complete")] : void 0
- ... (5 more removed lines; see GitHub link above)
+         function jo() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
+           return /firefox\//i.test(pp)
```

#### 42. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1190-L1219` → after: `L1090-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1090-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1090-L1092) · [Before (L1190-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1190-L1219)

```diff
-     function fE(xx) {
-       return Ex => {
-         let {
-           state: Hx,
-           dispatch: Kx
-         } = Ex, rx = Hx.field(vE, !1);
-         if (!rx || xx < 0 && 0 == rx.active) return !1;
-         let vx = rx.active + xx,
-           Bx = xx > 0 && !rx.Ph.some((Ex => Ex.field == vx + xx));
-         return Kx(Hx.update({
-           selection: BE(rx.Ph, vx),
-           effects: KE.of(Bx ? null : new HE(rx.Ph, vx)),
-           scrollIntoView: !0
-         })), !0
-       }
-     }
- ... (14 more removed lines; see GitHub link above)
+         function qo() {
+           const pp = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)()).toLowerCase();
+           return pp.includes("safari/") && !pp.includes("chrome/") && !pp.includes("crios/") && !pp.includes("android")
```

#### 43. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1227-L1256` → after: `L1095-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1095-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1095-L1097) · [Before (L1227-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1227-L1256)

```diff
-     function hE(xx, Ex) {
-       return {
-         ...Ex,
-         apply: oE(xx)
-       }
-     }
-     const PE = rx.h.domEventHandlers({
-       mousedown(xx, Ex) {
-         let Hx, Kx = Ex.state.field(vE, !1);
-         if (!Kx || null == (Hx = Ex.posAtCoords({
-             x: xx.clientX,
-             y: xx.clientY
-           }))) return !1;
-         let rx = Kx.Ph.find((xx => xx.from <= Hx && xx.to >= Hx));
-         return !(!rx || rx.field == Kx.active) && (Ex.dispatch({
-           selection: BE(Kx.Ph, rx.field),
- ... (14 more removed lines; see GitHub link above)
+         function Co() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
+           return /crios\//i.test(pp)
```

#### 44. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1258-L1268` → after: `L1099-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1099-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1099-L1102) · [Before (L1258-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1258-L1268)

```diff
-       }),
-       YE = new class extends Kx.H {};
-     YE.startSide = 1, YE.endSide = -1;
-     const SE = Kx.P.define({
-       create: () => Kx.D.empty,
-       update(xx, Ex) {
-         if (xx = xx.map(Ex.changes), Ex.selection) {
-           let Hx = Ex.state.doc.lineAt(Ex.selection.main.head);
-           xx = xx.update({
-             filter: xx => xx >= Hx.from && xx <= Hx.to
-           })
+ 
+         function io() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
+           return /iemobile/i.test(pp)
```

#### 45. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1277-L1280` → after: `L1105-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1105-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1105-L1108) · [Before (L1277-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1277-L1280)

```diff
-     function dE() {
-       return [tE, SE]
-     }
-     const GE = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
+         function Uo() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
+           return /android/i.test(pp)
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1282-L1286` → after: `L1110-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1110-L1113) · [Before (L1282-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1282-L1286)

```diff
-     function uE(xx) {
-       for (let Ex = 0; Ex < 16; Ex += 2)
-         if (GE.charCodeAt(Ex) == xx) return GE.charAt(Ex + 1);
-       return (0, Kx.nb)(xx < 128 ? xx : xx + 1)
-     }
+         function ro() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
+           return /blackberry/i.test(pp)
+         }
```

#### 47. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1288-L1340` → after: `L1115-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1115-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1115-L1117) · [Before (L1288-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1288-L1340)

```diff
-     function aE(xx, Ex) {
-       return xx.languageDataAt("closeBrackets", Ex)[0] || ZE
-     }
-     const RE = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
-       tE = rx.h.inputHandler.of(((xx, Ex, Hx, rx) => {
-         if ((RE ? xx.composing : xx.compositionStarted) || xx.state.readOnly) return !1;
-         let vx = xx.state.selection.main;
-         if (rx.length > 2 || 2 == rx.length && 1 == (0, Kx.ab)((0, Kx.Y)(rx, 0)) || Ex != vx.from || Hx != vx.to) return !1;
-         let Bx = function(xx, Ex) {
-           let Hx = aE(xx, xx.selection.main.head),
-             rx = Hx.brackets || ZE.brackets;
-           for (let vx of rx) {
-             let Bx = uE((0, Kx.Y)(vx, 0));
-             if (Ex == vx) return Bx == vx ? DE(xx, vx, rx.indexOf(vx + vx + vx) > -1, Hx) : nE(xx, vx, Bx, Hx.before || ZE.before);
-             if (Ex == Bx && bE(xx, xx.selection.main.from)) return wE(xx, vx, Bx)
-           }
- ... (37 more removed lines; see GitHub link above)
+         function Vo() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
+           return /webos/i.test(pp)
```

#### 48. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1344-L1349` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1120-L1123) · [Before (L1344-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1344-L1349)

```diff
-     function bE(xx, Ex) {
-       let Hx = !1;
-       return xx.field(SE).between(0, xx.doc.length, (xx => {
-         xx == Ex && (Hx = !0)
-       })), Hx
-     }
+         function vo() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
+           return /iphone|ipad|ipod/i.test(pp) || /macintosh/i.test(pp) && /mobile/i.test(pp)
+         }
```

#### 49. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1351-L1354` → after: `L1125-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1125-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1125-L1128) · [Before (L1351-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1351-L1354)

```diff
-     function QE(xx, Ex) {
-       let Hx = xx.sliceString(Ex, Ex + 2);
-       return Hx.slice(0, (0, Kx.ab)((0, Kx.Y)(Hx, 0)))
-     }
+         function So() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
+           return vo(pp) || Uo(pp) || Vo(pp) || ro(pp) || /windows phone/i.test(pp) || io(pp)
+         }
```

#### 50. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1356-L1386` → after: `L1130-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1130-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1130-L1147) · [Before (L1356-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1356-L1386)

```diff
-     function nE(xx, Ex, Hx, rx) {
-       let vx = null,
-         Bx = xx.changeByRange((Bx => {
-           if (!Bx.empty) return {
-             changes: [{
-               insert: Ex,
-               from: Bx.from
-             }, {
-               insert: Hx,
-               from: Bx.to
-             }],
-             effects: jE.of(Bx.to + Ex.length),
-             range: Kx.o.range(Bx.anchor + Ex.length, Bx.head + Ex.length)
-           };
-           let ox = QE(xx.doc, Bx.head);
-           return !ox || /\s/.test(ox) || rx.indexOf(ox) > -1 ? {
- ... (15 more removed lines; see GitHub link above)
+         function Ro(pp) {
+           let op, gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+           switch (pp) {
+             case "Browser":
+               op = bo((0, Zp.K)());
+               break;
+             case "Worker":
+               op = `${bo((0,Zp.K)())}-${pp}`;
+               break;
+             default:
+               op = pp
+           }
+           const zp = gp.length ? gp.join(",") : "FirebaseCore-web";
+           return `${op}/JsCore/${Tp.h}/${zp}`
+         }
+         async function Fo(pp, op) {
+ ... (2 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1388-L1404` → after: `L1149-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1149-L1151) · [Before (L1388-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1388-L1404)

```diff
-     function wE(xx, Ex, Hx) {
-       let rx = null,
-         vx = xx.changeByRange((Ex => Ex.empty && QE(xx.doc, Ex.head) == Hx ? {
-           changes: {
-             from: Ex.head,
-             to: Ex.head + Hx.length,
-             insert: Hx
-           },
-           range: Kx.o.cursor(Ex.head + Hx.length)
-         } : rx = {
-           range: Ex
-         }));
-       return rx ? null : xx.update(vx, {
-         scrollIntoView: !0,
-         userEvent: "input.type"
-       })
- ... (1 more removed lines; see GitHub link above)
+         function Ao(pp) {
+           return void 0 !== pp && void 0 !== pp.getResponse
+         }
```

#### 52. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1406-L1478` → after: `L1153-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1153-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1153-L1159) · [Before (L1406-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1406-L1478)

```diff
-     function DE(xx, Ex, Hx, rx) {
-       let Bx = rx.stringPrefixes || ZE.stringPrefixes,
-         ox = null,
-         fx = xx.changeByRange((rx => {
-           if (!rx.empty) return {
-             changes: [{
-               insert: Ex,
-               from: rx.from
-             }, {
-               insert: Ex,
-               from: rx.to
-             }],
-             effects: jE.of(rx.to + Ex.length),
-             range: Kx.o.range(rx.anchor + Ex.length, rx.head + Ex.length)
-           };
-           let fx, cx = rx.head,
- ... (57 more removed lines; see GitHub link above)
+         function yo(pp) {
+           return void 0 !== pp && void 0 !== pp.enterprise
+         }
+         class so {
+           constructor(pp) {
+             if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === pp.recaptchaKey) throw new Error("recaptchaKey undefined");
+             this.siteKey = pp.recaptchaKey.split("/")[3], this.emailPasswordEnabled = pp.recaptchaEnforcementState.some((pp => "EMAIL_PASSWORD_PROVIDER" === pp.provider && "OFF" !== pp.enforcementState))
```

#### 53. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1480-L1493` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1161) · [Before (L1480-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1480-L1493)

```diff
-           return {
-             range: ox = rx
-           }
-         }));
-       return ox ? null : xx.update(fx, {
-         scrollIntoView: !0,
-         userEvent: "input.type"
-       })
-     }
- 
-     function FE(xx, Ex) {
-       let Hx = (0, vx.sb)(xx).resolveInner(Ex + 1);
-       return Hx.parent && Hx.from == Ex
-     }
+         }
```

#### 54. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1495-L1503` → after: `L1163-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1163-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1163-L1175) · [Before (L1495-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1495-L1503)

```diff
-     function XE(xx, Ex, Hx) {
-       let rx = xx.charCategorizer(Ex);
-       if (rx(xx.sliceDoc(Ex - 1, Ex)) != Kx.k.Word) return Ex;
-       for (let vx of Hx) {
-         let Hx = Ex - vx.length;
-         if (xx.sliceDoc(Hx, Ex) == vx && rx(xx.sliceDoc(Hx - 1, Hx)) != Kx.k.Word) return Hx
-       }
-       return -1
-     }
+         function Jo(pp) {
+           return new Promise(((op, gp) => {
+             const Zp = document.createElement("script");
+             Zp.setAttribute("src", pp), Zp.onload = op, Zp.onerror = pp => {
+                 const op = vp("internal-error");
+                 op.customData = pp, gp(op)
+               }, Zp.type = "text/javascript", Zp.charset = "UTF-8",
+               function() {
+                 var pp, op;
+                 return null !== (op = null === (pp = document.getElementsByTagName("head")) || void 0 === pp ? void 0 : pp[0]) && void 0 !== op ? op : document
+               }().appendChild(Zp)
+           }))
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1505-L1524` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1177-L1178) · [Before (L1505-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1505-L1524)

```diff
-     function qE() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       return [ix, kx, ax.of(xx), Ox, VE, zx]
-     }
-     const gE = [{
-         key: "Ctrl-Space",
-         run: mx
-       }, {
-         mac: "Alt-`",
-         run: mx
-       }, {
-         mac: "Alt-i",
-         run: mx
-       }, {
-         key: "Escape",
-         run: xx => {
- ... (4 more removed lines; see GitHub link above)
+         function Lo(pp) {
+           return `__${pp}${Math.floor(1e6*Math.random())}`
```

#### 56. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1526-L1542` → after: `L1180-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1180-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1180-L1234) · [Before (L1526-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1526-L1542)

```diff
-       }, {
-         key: "ArrowDown",
-         run: ex(!0)
-       }, {
-         key: "ArrowUp",
-         run: ex(!1)
-       }, {
-         key: "PageDown",
-         run: ex(!0, "page")
-       }, {
-         key: "PageUp",
-         run: ex(!1, "page")
-       }, {
-         key: "Enter",
-         run: xx => {
-           let Ex = xx.state.field(kx, !1);
- ... (1 more removed lines; see GitHub link above)
+         class ko {
+           constructor(pp) {
+             this.type = "recaptcha-enterprise", this.auth = mo(pp)
+           }
+           async verify() {
+             let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
+               op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ 
+             function gp(op, gp, Zp) {
+               const Tp = window.grecaptcha;
+               yo(Tp) ? Tp.enterprise.ready((() => {
+                 Tp.enterprise.execute(op, {
+                   action: pp
+                 }).then((pp => {
+                   gp(pp)
+                 })).catch((() => {
+ ... (39 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1544-L1574` → after: `L1236-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1236-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1236-L1288) · [Before (L1544-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1544-L1574)

```diff
-       }],
-       VE = Kx.w.highest(rx.K.computeN([ax], (xx => xx.facet(ax).defaultKeymap ? [gE] : [])))
-   },
-   53573: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => cx,
-       d: () => hx,
-       f: () => Tx,
-       j: () => px
-     });
-     var Kx = Hx(53421);
-     class rx {
-       constructor(xx, Ex, Hx, Kx) {
-         this.origin = xx, this.changes = Ex, this.effects = Hx, this.clientID = Kx
-       }
-     }
- ... (15 more removed lines; see GitHub link above)
+         async function Mo(pp, op, gp) {
+           let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+           const Tp = new ko(pp);
+           let zp;
+           try {
+             zp = await Tp.verify(gp)
+           } catch (Dp) {
+             zp = await Tp.verify(gp, !0)
+           }
+           const Op = Object.assign({}, op);
+           return Zp ? Object.assign(Op, {
+             captchaResp: zp
+           }) : Object.assign(Op, {
+             captchaResponse: zp
+           }), Object.assign(Op, {
+             clientType: "CLIENT_TYPE_WEB"
+ ... (37 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1576-L1587` → after: `L1290-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1290-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1290-L1502) · [Before (L1576-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1576-L1587)

```diff
-       }),
-       ox = Kx.d.define(),
-       fx = Kx.P.define({
-         create: xx => new vx(xx.facet(Bx).startVersion, []),
-         update(xx, Ex) {
-           let Hx = Ex.annotation(ox);
-           if (Hx) return Hx;
-           let {
-             sharedEffects: Kx,
-             clientID: fx
-           } = Ex.startState.facet(Bx), cx = Kx(Ex);
-           return cx.length || !Ex.changes.empty ? new vx(xx.version, xx.unconfirmed.concat(new rx(Ex, Ex.changes, cx, fx))) : xx
+         class Xo {
+           constructor(pp, op, gp, Zp) {
+             this.app = pp, this.heartbeatServiceProvider = op, this.appCheckServiceProvider = gp, this.config = Zp, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Wo(this), this.idTokenSubscription = new  … [truncated]
+               appVerificationDisabledForTesting: !1
+             }, this.frameworks = [], this.name = pp.name, this.clientVersion = Zp.sdkClientVersion
+           }
+           _initializeWithPersistence(pp, op) {
+             return op && (this._popupRedirectResolver = Oo(op)), this._initializationPromise = this.queue((async () => {
+               var gp, Zp;
+               if (!this._deleted && (this.persistenceManager = await Io.create(this, pp), !this._deleted)) {
+                 if (null === (gp = this._popupRedirectResolver) || void 0 === gp ? void 0 : gp._shouldInitProactively) try {
+                   await this._popupRedirectResolver._initialize(this)
+                 } catch (Tp) {}
+                 await this.initializeCurrentUser(op), this.lastNotifiedUid = (null === (Zp = this.currentUser) || void 0 === Zp ? void 0 : Zp.uid) || null, this._deleted || (this._isInitialized = !0)
+               }
+             })), this._initializationPromise
+ ... (197 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1634-L1681` → after: `L1505-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1505-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1505-L1506) · [Before (L1634-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1634-L1681)

```diff
-     function hx(xx) {
-       return xx.field(fx).version
-     }
-   },
-   53462: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => jE
-     });
-     var Kx = Hx(53449);
-     class rx {
-       constructor(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-         let cx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           Tx = arguments.length > 10 ? arguments[10] : void 0;
-         this.p = xx, this.stack = Ex, this.state = Hx, this.reducePos = Kx, this.pos = rx, this.score = vx, this.buffer = Bx, this.bufferBase = ox, this.curContext = fx, this.lookAhead = cx, this.parent = Tx
-       }
-       toString() {
- ... (32 more removed lines; see GitHub link above)
+         function mo(pp) {
+           return (0, Zp.G)(pp)
```

#### 60. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1683-L1686` → after: `L1508-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1508-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1508-L1514) · [Before (L1683-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1683-L1686)

```diff
-         if (262144 & xx) this.state = this.stack[ox];
-         else {
-           let xx = this.stack[ox - 3];
-           this.state = rx.getGoto(xx, Kx, !0)
+         class Wo {
+           constructor(pp) {
+             this.auth = pp, this.observer = null, this.addObserver = (0, Zp.t)((pp => this.observer = pp))
+           }
+           get next() {
+             return Ap(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
+           }
```

#### 61. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1688-L1699` → after: `L1516-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1516-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1516-L1523) · [Before (L1688-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1688-L1699)

```diff
-         for (; this.stack.length > ox;) this.stack.pop();
-         this.reduceContext(Kx, fx)
-       }
-       storeNode(xx, Ex, Hx) {
-         let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
-           rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (0 == xx && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
-           let xx = this,
-             Kx = this.buffer.length;
-           if (0 == Kx && xx.parent && (Kx = xx.bufferBase - xx.parent.bufferBase, xx = xx.parent), Kx > 0 && 0 == xx.buffer[Kx - 4] && xx.buffer[Kx - 1] > -1) {
-             if (Ex == Hx) return;
-             if (xx.buffer[Kx - 2] >= Ex) return void(xx.buffer[Kx - 2] = Hx)
+ 
+         function co(pp, op) {
+           const gp = (0, Tp.y)(pp, "auth");
+           if (gp.isInitialized()) {
+             const pp = gp.getImmediate(),
+               Tp = gp.getOptions();
+             if ((0, Zp.v)(Tp, null !== op && void 0 !== op ? op : {})) return pp;
+             Vp(pp, "already-initialized")
```

#### 62. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1702-L1719` → after: `L1529-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1529-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1529-L1534) · [Before (L1702-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1702-L1719)

```diff
-         if (rx && this.pos != Hx) {
-           let rx = this.buffer.length;
-           if (rx > 0 && (0 != this.buffer[rx - 4] || this.buffer[rx - 1] < 0)) {
-             let xx = !1;
-             for (let Ex = rx; Ex > 0 && this.buffer[Ex - 2] > Hx; Ex -= 4)
-               if (this.buffer[Ex - 1] >= 0) {
-                 xx = !0;
-                 break
-               } if (xx)
-               for (; rx > 0 && this.buffer[rx - 2] > Hx;) this.buffer[rx] = this.buffer[rx - 4], this.buffer[rx + 1] = this.buffer[rx - 3], this.buffer[rx + 2] = this.buffer[rx - 2], this.buffer[rx + 3] = this.buffer[rx - 1], rx -= 4, Kx > 4 && (Kx -= 4)
-           }
-           this.buffer[rx] = xx, this.buffer[rx + 1] = Ex, this.buffer[rx + 2] = Hx, this.buffer[rx + 3] = Kx
-         } else this.buffer.push(xx, Ex, Hx, Kx)
-       }
-       shift(xx, Ex, Hx, Kx) {
-         if (131072 & xx) this.pushState(65535 & xx, this.pos);
- ... (2 more removed lines; see GitHub link above)
+ 
+         function Go(pp, op, gp) {
+           const Zp = mo(pp);
+           Ap(Zp._canInitEmulator, Zp, "emulator-config-failed"), Ap(/^https?:\/\//.test(op), Zp, "invalid-emulator-scheme");
+           const Tp = !!(null === gp || void 0 === gp ? void 0 : gp.disableWarnings),
+             zp = wo(op),
```

#### 63. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1721-L1809` → after: `L1536-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1536-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1536-L1558) · [Before (L1721-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1721-L1809)

```diff
-               parser: vx
-             } = this.p;
-           this.pos = Kx;
-           let Bx = vx.stateFlag(rx, 1);
-           !Bx && (Kx > Hx || Ex <= vx.maxNode) && (this.reducePos = Kx), this.pushState(rx, Bx ? Hx : Math.min(Hx, this.reducePos)), this.shiftContext(Ex, Hx), Ex <= vx.maxNode && this.buffer.push(Ex, Hx, Kx, 4)
-         } else this.pos = Kx, this.shiftContext(Ex, Hx), Ex <= this.p.parser.maxNode && this.buffer.push(Ex, Hx, Kx, 4)
-       }
-       apply(xx, Ex, Hx, Kx) {
-         65536 & xx ? this.reduce(xx) : this.shift(xx, Ex, Hx, Kx)
-       }
-       useNode(xx, Ex) {
-         let Hx = this.p.reused.length - 1;
-         (Hx < 0 || this.p.reused[Hx] != xx) && (this.p.reused.push(xx), Hx++);
-         let Kx = this.pos;
-         this.reducePos = this.pos = Kx + xx.length, this.pushState(Ex, Kx), this.buffer.push(Hx, Kx, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, xx, this, this.p.stream.reset(this.pos - xx.length)))
-       }
- ... (73 more removed lines; see GitHub link above)
+               host: Op,
+               port: Dp
+             } = function(pp) {
+               const op = wo(pp),
+                 gp = /(\/\/)?([^?#/]+)/.exec(pp.substr(op.length));
+               if (!gp) return {
+                 host: "",
+                 port: null
+               };
+               const Zp = gp[2].split("@").pop() || "",
+                 Tp = /^(\[[^\]]+\])(:|$)/.exec(Zp);
+               if (Tp) {
+                 const pp = Tp[1];
+                 return {
+                   host: pp,
+                   port: Po(Zp.substr(pp.length + 1))
+ ... (7 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1811-L1813` → after: `L1560-L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1560-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1560-L1575) · [Before (L1811-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1811-L1813)

```diff
-             } else {
-               let xx = Hx(Ex, rx + 1);
-               if (null != xx) return xx
+             }(op),
+             ap = null === Dp ? "" : `:${Dp}`;
+           Zp.config.emulator = {
+             url: `${zp}//${Op}${ap}/`
+           }, Zp.settings.appVerificationDisabledForTesting = !0, Zp.emulatorConfig = Object.freeze({
+             host: Op,
+             port: Dp,
+             protocol: zp.replace(":", ""),
+             options: Object.freeze({
+               disableWarnings: Tp
+             })
+           }), Tp || function() {
+             function pp() {
+               const pp = document.createElement("p"),
+                 op = pp.style;
+               pp.innerText = "Running in emulator mode. Do not use with production credentials.", op.position = "fixed", op.width = "100%", op.backgroundColor = "#ffffff", op.border = ".1em solid #000000", op.color = "#b50000", op.bottom = "0px", op.left = "0px", op.margin = "0px … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1815-L1865` → after: `L1577-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1577-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1577-L1579) · [Before (L1815-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1815-L1865)

```diff
-           }))
-         };
-         return Hx(this.state, 0)
-       }
-       forceAll() {
-         for (; !this.p.parser.stateFlag(this.state, 2);)
-           if (!this.forceReduce()) {
-             this.storeNode(0, this.pos, this.pos, 4, !0);
-             break
-           } return this
-       }
-       get deadEnd() {
-         if (3 != this.stack.length) return !1;
-         let {
-           parser: xx
-         } = this.p;
- ... (35 more removed lines; see GitHub link above)
+             "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
+             "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", pp) : pp())
+           }()
```

#### 66. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1924-L1940` → after: `L1582-L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1582-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1582-L1584) · [Before (L1924-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1924-L1940)

```diff
-     function fx(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
-       if ("string" != typeof xx) return xx;
-       let Hx = null;
-       for (let Kx = 0, rx = 0; Kx < xx.length;) {
-         let vx = 0;
-         for (;;) {
-           let Ex = xx.charCodeAt(Kx++),
-             Hx = !1;
-           if (126 == Ex) {
-             vx = 65535;
-             break
-           }
-           Ex >= 92 && Ex--, Ex >= 34 && Ex--;
-           let rx = Ex - 32;
-           if (rx >= 46 && (rx -= 46, Hx = !0), vx += rx, Hx) break;
- ... (1 more removed lines; see GitHub link above)
+         function wo(pp) {
+           const op = pp.indexOf(":");
+           return op < 0 ? "" : pp.substr(0, op + 1)
```

#### 67. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1942-L1960` → after: `L1586-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1586-L1587) · [Before (L1942-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1942-L1960)

```diff
-         Hx ? Hx[rx++] = vx : Hx = new Ex(vx)
-       }
-       return Hx
-     }
-     class cx {
-       constructor() {
-         this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
-       }
-     }
-     const Tx = new cx;
-     class px {
-       constructor(xx, Ex) {
-         this.input = xx, this.Ph = Ex, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Tx, this.rangeIndex = 0, this.pos = this.chunkPos = Ex[0].from, this.range = Ex[0], this.end = Ex[Ex.length - 1].to, this.readNext()
-       }
-       resolveOffset(xx, Ex) {
-         let Hx = this.range,
- ... (3 more removed lines; see GitHub link above)
+ 
+         function Po(pp) {
```

#### 68. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1962-L1968` → after: `L1589-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1589-L1590) · [Before (L1962-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1962-L1968)

```diff
-           let xx = this.Ph[--Kx];
-           rx -= Hx.from - xx.to, Hx = xx
-         }
-         for (; Ex < 0 ? rx > Hx.to : rx >= Hx.to;) {
-           if (Kx == this.Ph.length - 1) return null;
-           let xx = this.Ph[++Kx];
-           rx += xx.from - Hx.to, Hx = xx
+           const op = Number(pp);
+           return isNaN(op) ? null : op
```

#### 69. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1970-L1989` → after: `L1592-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1592-L1606) · [Before (L1970-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1970-L1989)

```diff
-         return rx
-       }
-       clipPos(xx) {
-         if (xx >= this.range.from && xx < this.range.to) return xx;
-         for (let Ex of this.Ph)
-           if (Ex.to > xx) return Math.max(xx, Ex.from);
-         return this.end
-       }
-       peek(xx) {
-         let Ex, Hx, Kx = this.chunkOff + xx;
-         if (Kx >= 0 && Kx < this.chunk.length) Ex = this.pos + xx, Hx = this.chunk.charCodeAt(Kx);
-         else {
-           let Kx = this.resolveOffset(xx, 1);
-           if (null == Kx) return -1;
-           if (Ex = Kx, Ex >= this.chunk2Pos && Ex < this.chunk2Pos + this.chunk2.length) Hx = this.chunk2.charCodeAt(Ex - this.chunk2Pos);
-           else {
- ... (4 more removed lines; see GitHub link above)
+         class Ho {
+           constructor(pp, op) {
+             this.providerId = pp, this.signInMethod = op
+           }
+           toJSON() {
+             return yp("not implemented")
+           }
+           _getIdTokenResponse(pp) {
+             return yp("not implemented")
+           }
+           _linkToIdToken(pp, op) {
+             return yp("not implemented")
+           }
+           _getReauthenticationResolver(pp) {
+             return yp("not implemented")
```

#### 70. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1992-L2014` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1609-L1610) · [Before (L1992-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L1992-L2014)

```diff
-         return Ex >= this.token.lookAhead && (this.token.lookAhead = Ex + 1), Hx
-       }
-       acceptToken(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Hx = Ex ? this.resolveOffset(Ex, -1) : this.pos;
-         if (null == Hx || Hx < this.token.start) throw new RangeError("Token end out of bounds");
-         this.token.value = xx, this.token.end = Hx
-       }
-       acceptTokenTo(xx, Ex) {
-         this.token.value = xx, this.token.end = Ex
-       }
-       getChunk() {
-         if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
-           let {
-             chunk: xx,
-             chunkPos: Ex
- ... (7 more removed lines; see GitHub link above)
+         async function uo(pp, op) {
+           return Gp(pp, "POST", "/v1/accounts:resetPassword", cp(pp, op))
```

#### 71. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2016-L2024` → after: `L1612-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1612-L1613) · [Before (L2016-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2016-L2024)

```diff
-       }
-       readNext() {
-         return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
-       }
-       advance() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         for (this.chunkOff += xx; this.pos + xx >= this.range.to;) {
-           if (this.rangeIndex == this.Ph.length - 1) return this.setDone();
-           xx -= this.range.to - this.pos, this.range = this.Ph[++this.rangeIndex], this.pos = this.range.from
+         async function Yo(pp, op) {
+           return Gp(pp, "POST", "/v1/accounts:update", op)
```

#### 72. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2026-L2036` → after: `L1615-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1615-L1616) · [Before (L2026-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2026-L2036)

```diff
-         return this.pos += xx, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
-       }
-       setDone() {
-         return this.pos = this.chunkPos = this.end, this.range = this.Ph[this.rangeIndex = this.Ph.length - 1], this.chunk = "", this.next = -1
-       }
-       reset(xx, Ex) {
-         if (Ex ? (this.token = Ex, Ex.start = xx, Ex.lookAhead = xx + 1, Ex.value = Ex.extended = -1) : this.token = Tx, this.pos != xx) {
-           if (this.pos = xx, xx == this.end) return this.setDone(), this;
-           for (; xx < this.range.from;) this.range = this.Ph[--this.rangeIndex];
-           for (; xx >= this.range.to;) this.range = this.Ph[++this.rangeIndex];
-           xx >= this.chunkPos && xx < this.chunkPos + this.chunk.length ? this.chunkOff = xx - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
+         async function xo(pp, op) {
+           return Pp(pp, "POST", "/v1/accounts:signInWithPassword", cp(pp, op))
```

#### 73. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2038-L2047` → after: `L1618-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1618-L1619) · [Before (L2038-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2038-L2047)

```diff
-         return this
-       }
-       read(xx, Ex) {
-         if (xx >= this.chunkPos && Ex <= this.chunkPos + this.chunk.length) return this.chunk.slice(xx - this.chunkPos, Ex - this.chunkPos);
-         if (xx >= this.chunk2Pos && Ex <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(xx - this.chunk2Pos, Ex - this.chunk2Pos);
-         if (xx >= this.range.from && Ex <= this.range.to) return this.input.read(xx, Ex);
-         let Hx = "";
-         for (let Kx of this.Ph) {
-           if (Kx.from >= Ex) break;
-           Kx.to > xx && (Hx += this.input.read(Math.max(Kx.from, xx), Math.min(Kx.to, Ex)))
+         async function Qo(pp, op) {
+           return Gp(pp, "POST", "/v1/accounts:sendOobCode", cp(pp, op))
```

#### 74. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2049-L2077` → after: `L1621-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1621-L1622) · [Before (L2049-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2049-L2077)

```diff
-         return Hx
-       }
-     }
-     class hx {
-       constructor(xx, Ex) {
-         this.data = xx, this.id = Ex
-       }
-       token(xx, Ex) {
-         let {
-           parser: Hx
-         } = Ex.p;
-         jx(this.data, xx, Ex, this.id, Hx.data, Hx.tokenPrecTable)
-       }
-     }
-     hx.prototype.contextual = hx.prototype.fallback = hx.prototype.extend = !1;
-     class Px {
- ... (13 more removed lines; see GitHub link above)
+         async function Eo(pp, op) {
+           return Qo(pp, op)
```

#### 75. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2079-L2103` → after: `L1624-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1624-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1624-L1643) · [Before (L2079-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2079-L2103)

```diff
-         Kx && (xx.reset(Hx, xx.token), xx.acceptToken(this.elseToken, Kx))
-       }
-     }
-     Px.prototype.contextual = hx.prototype.fallback = hx.prototype.extend = !1;
-     class Zx {
-       constructor(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.token = xx, this.contextual = !!Ex.contextual, this.fallback = !!Ex.fallback, this.extend = !!Ex.extend
-       }
-     }
- 
-     function jx(xx, Ex, Hx, Kx, rx, vx) {
-       let Bx = 0,
-         ox = 1 << Kx,
-         {
-           dialect: fx
- ... (9 more removed lines; see GitHub link above)
+         async function ho(pp, op) {
+           return Qo(pp, op)
+         }
+         class to extends Ho {
+           constructor(pp, op, gp) {
+             let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+             super("password", gp), this._email = pp, this._password = op, this._tenantId = Zp
+           }
+           static _fromEmailAndPassword(pp, op) {
+             return new to(pp, op, "password")
+           }
+           static _fromEmailAndCode(pp, op) {
+             return new to(pp, op, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+           }
+           toJSON() {
+             return {
+ ... (4 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2105-L2120` → after: `L1645-L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1645-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1645-L1650) · [Before (L2105-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2105-L2120)

```diff
-           } let Kx = Ex.next,
-           cx = 0,
-           Tx = xx[Bx + 2];
-         if (!(Ex.next < 0 && Tx > cx && 65535 == xx[Hx + 3 * Tx - 3])) {
-           for (; cx < Tx;) {
-             let rx = cx + Tx >> 1,
-               vx = Hx + rx + (rx << 1),
-               ox = xx[vx],
-               fx = xx[vx + 1] || 65536;
-             if (Kx < ox) Tx = rx;
-             else {
-               if (!(Kx >= fx)) {
-                 Bx = xx[vx + 2], Ex.advance();
-                 continue xx
-               }
-               cx = rx + 1
+           }
+           static fromJSON(pp) {
+             const op = "string" === typeof pp ? JSON.parse(pp) : pp;
+             if ((null === op || void 0 === op ? void 0 : op.email) && (null === op || void 0 === op ? void 0 : op.password)) {
+               if ("password" === op.signInMethod) return this._fromEmailAndPassword(op.email, op.password);
+               if ("emailLink" === op.signInMethod) return this._fromEmailAndCode(op.email, op.password, op.tenantId)
```

#### 77. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2123-L2202` → after: `L1654-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1654-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1654-L1705) · [Before (L2123-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2123-L2202)

```diff
-           break
-         }
-         Bx = xx[Hx + 3 * Tx - 1]
-       }
-     }
- 
-     function Yx(xx, Ex, Hx) {
-       for (let Kx, rx = Ex; 65535 != (Kx = xx[rx]); rx++)
-         if (Kx == Hx) return rx - Ex;
-       return -1
-     }
- 
-     function Sx(xx, Ex, Hx, Kx) {
-       let rx = Yx(Hx, Kx, Ex);
-       return rx < 0 || Yx(Hx, Kx, xx) < rx
-     }
- ... (64 more removed lines; see GitHub link above)
+           async _getIdTokenResponse(pp) {
+             var op;
+             switch (this.signInMethod) {
+               case "password":
+                 const gp = {
+                   returnSecureToken: !0,
+                   email: this._email,
+                   password: this._password,
+                   clientType: "CLIENT_TYPE_WEB"
+                 };
+                 if (null === (op = pp._getRecaptchaConfig()) || void 0 === op ? void 0 : op.emailPasswordEnabled) {
+                   const op = await Mo(pp, gp, "signInWithPassword");
+                   return xo(pp, op)
+                 }
+                 return xo(pp, gp).catch((async op => {
+                   if ("auth/missing-recaptcha-token" === op.code) {
+ ... (36 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2204-L2231` → after: `L1707-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1707-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1707-L1709) · [Before (L2204-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2204-L2231)

```diff
-             this.index[Ex]++, Bx + vx.length >= Math.max(this.safeFrom, xx) && (this.trees.push(vx), this.start.push(Bx), this.index.push(0))
-           } else this.index[Ex]++, this.nextStart = Bx + vx.length
-         }
-       }
-     }
-     class Rx {
-       constructor(xx, Ex) {
-         this.stream = Ex, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = xx.tokenizers.map((xx => new cx))
-       }
-       getActions(xx) {
-         let Ex = 0,
-           Hx = null,
-           {
-             parser: Kx
-           } = xx.p,
-           {
- ... (12 more removed lines; see GitHub link above)
+           }
+           _getReauthenticationResolver(pp) {
+             return this._getIdTokenResponse(pp)
```

#### 79. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2234-L2307` → after: `L1712-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1712-L1713) · [Before (L2234-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2234-L2307)

```diff
-         for (; this.actions.length > Ex;) this.actions.pop();
-         return ox && xx.setLookAhead(ox), Hx || xx.pos != this.stream.end || (Hx = new cx, Hx.value = xx.p.parser.eofTerm, Hx.start = Hx.end = xx.pos, Ex = this.addActions(xx, Hx.value, Hx.end, Ex)), this.mainToken = Hx, this.actions
-       }
-       getMainToken(xx) {
-         if (this.mainToken) return this.mainToken;
-         let Ex = new cx,
-           {
-             pos: Hx,
-             p: Kx
-           } = xx;
-         return Ex.start = Hx, Ex.end = Math.min(Hx + 1, Kx.stream.end), Ex.value = Hx == Kx.stream.end ? Kx.parser.eofTerm : 0, Ex
-       }
-       updateCachedToken(xx, Ex, Hx) {
-         let Kx = this.stream.clipPos(Hx.pos);
-         if (Ex.token(this.stream.reset(Kx, xx), Hx), xx.value > -1) {
-           let {
- ... (58 more removed lines; see GitHub link above)
+         async function eo(pp, op) {
+           return Pp(pp, "POST", "/v1/accounts:signInWithIdp", cp(pp, op))
```

#### 80. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2309-L2319` → after: `L1715-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1715-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1715-L1731) · [Before (L2309-L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2309-L2319)

```diff
-         for (let vx = 0; vx < Hx.length; vx++) {
-           let Bx = Hx[vx];
-           for (;;) {
-             if (this.tokens.mainToken = null, Bx.pos > Kx) rx.push(Bx);
-             else {
-               if (this.advanceStack(Bx, rx, Hx)) continue;
-               {
-                 xx || (xx = [], Ex = []), xx.push(Bx);
-                 let Hx = this.tokens.getMainToken(Bx);
-                 Ex.push(Hx.value, Hx.end)
-               }
+         class fo extends Ho {
+           constructor() {
+             super(...arguments), this.pendingToken = null
+           }
+           static _fromParams(pp) {
+             const op = new fo(pp.providerId, pp.signInMethod);
+             return pp.idToken || pp.accessToken ? (pp.idToken && (op.idToken = pp.idToken), pp.accessToken && (op.accessToken = pp.accessToken), pp.nonce && !pp.pendingToken && (op.nonce = pp.nonce), pp.pendingToken && (op.pendingToken = pp.pendingToken)) : pp.oauthToken && pp.oa … [truncated]
+           }
+           toJSON() {
+             return {
+               idToken: this.idToken,
+               accessToken: this.accessToken,
+               secret: this.secret,
+               nonce: this.nonce,
+               pendingToken: this.pendingToken,
+               providerId: this.providerId,
+ ... (1 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2323-L2329` → after: `L1734-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1734-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1734-L1764) · [Before (L2323-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2323-L2329)

```diff
-         }
-         if (!rx.length) {
-           let Ex = xx && function(xx) {
-             let Ex = null;
-             for (let Hx of xx) {
-               let xx = Hx.p.stoppedAt;
-               (Hx.pos == Hx.p.stream.end || null != xx && Hx.pos > xx) && Hx.p.parser.stateFlag(Hx.state, 2) && (!Ex || Ex.score < Hx.score) && (Ex = Hx)
+           static fromJSON(pp) {
+             const op = "string" === typeof pp ? JSON.parse(pp) : pp,
+               {
+                 providerId: gp,
+                 signInMethod: Zp
+               } = op,
+               Tp = zp(op, ["providerId", "signInMethod"]);
+             if (!gp || !Zp) return null;
+             const Op = new fo(gp, Zp);
+             return Op.idToken = Tp.idToken || void 0, Op.accessToken = Tp.accessToken || void 0, Op.secret = Tp.secret, Op.nonce = Tp.nonce, Op.pendingToken = Tp.pendingToken || null, Op
+           }
+           _getIdTokenResponse(pp) {
+             return eo(pp, this.buildRequest())
+           }
+           _linkToIdToken(pp, op) {
+             const gp = this.buildRequest();
+ ... (15 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2362-L2386` → after: `L1769-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1769-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1769-L1774) · [Before (L2362-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2362-L2386)

```diff
-         this.minStackPos = rx[0].pos;
-         for (let vx = 1; vx < rx.length; vx++) rx[vx].pos < this.minStackPos && (this.minStackPos = rx[vx].pos);
-         return null
-       }
-       stopAt(xx) {
-         if (null != this.stoppedAt && this.stoppedAt < xx) throw new RangeError("Can't move stoppedAt forward");
-         this.stoppedAt = xx
-       }
-       advanceStack(xx, Ex, Hx) {
-         let rx = xx.pos,
-           {
-             parser: vx
-           } = this,
-           Bx = dx ? this.stackID(xx) + " -> " : "";
-         if (null != this.stoppedAt && rx > this.stoppedAt) return xx.forceReduce() ? xx : null;
-         if (this.fragments) {
- ... (9 more removed lines; see GitHub link above)
+         const Ko = {
+           USER_NOT_FOUND: "user-not-found"
+         };
+         class No extends Ho {
+           constructor(pp) {
+             super("phone", "phone"), this.params = pp
```

#### 83. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2388-L2429` → after: `L1776-L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1776-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1776-L1780) · [Before (L2388-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2388-L2429)

```diff
-         }
-         let ox = vx.stateSlot(xx.state, 4);
-         if (ox > 0) return xx.reduce(ox), dx && console.log(Bx + this.stackID(xx) + ` (via always-reduce ${vx.getName(65535&ox)})`), !0;
-         if (xx.stack.length >= 8400)
-           for (; xx.stack.length > 6e3 && xx.forceReduce(););
-         let fx = this.tokens.getActions(xx);
-         for (let Kx = 0; Kx < fx.length;) {
-           let ox = fx[Kx++],
-             cx = fx[Kx++],
-             Tx = fx[Kx++],
-             px = Kx == fx.length || !Hx,
-             hx = px ? xx : xx.split(),
-             Px = this.tokens.mainToken;
-           if (hx.apply(ox, cx, Px ? Px.start : hx.pos, Tx), dx && console.log(Bx + this.stackID(hx) + ` (via ${0==(65536&ox)?"shift":`reduce of ${vx.getName(65535&ox)}`} for ${vx.getName(cx)} @ ${rx}${hx==xx?"":", split"})`), px) return !0;
-           hx.pos > rx ? Ex.push(hx) : Hx.push(hx)
-         }
- ... (26 more removed lines; see GitHub link above)
+           static _fromVerification(pp, op) {
+             return new No({
+               verificationId: pp,
+               verificationCode: op
+             })
```

#### 84. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2431-L2495` → after: `L1782-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1782-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1782-L1843) · [Before (L2431-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2431-L2495)

```diff
-           for (let xx of Bx.recoverByInsert(ox)) dx && console.log(cx + this.stackID(xx) + " (via recover-insert)"), this.advanceFully(xx, Hx);
-           this.stream.end > Bx.pos ? (fx == Bx.pos && (fx++, ox = 0), Bx.recoverByDelete(ox, fx), dx && console.log(cx + this.stackID(Bx) + ` (via recover-delete ${this.parser.getName(ox)})`), Ax(Bx, Hx)) : (!Kx || Kx.score < Tx.score) && (Kx = Tx)
-         }
-         return Kx
-       }
-       stackToTree(xx) {
-         return xx.close(), Kx.y.build({
-           buffer: ox.create(xx),
-           nodeSet: this.parser.nodeSet,
-           topID: this.topTerm,
-           maxBufferLength: this.parser.bufferLength,
-           reused: this.reused,
-           start: this.Ph[0].from,
-           length: xx.pos - this.Ph[0].from,
-           minRepeatType: this.parser.minRepeatTerm
-         })
- ... (49 more removed lines; see GitHub link above)
+           static _fromTokenResponse(pp, op) {
+             return new No({
+               phoneNumber: pp,
+               temporaryProof: op
+             })
+           }
+           _getIdTokenResponse(pp) {
+             return async function(pp, op) {
+               return Pp(pp, "POST", "/v1/accounts:signInWithPhoneNumber", cp(pp, op))
+             }(pp, this._makeVerificationRequest())
+           }
+           _linkToIdToken(pp, op) {
+             return async function(pp, op) {
+               const gp = await Pp(pp, "POST", "/v1/accounts:signInWithPhoneNumber", cp(pp, op));
+               if (gp.temporaryProof) throw xp(pp, "account-exists-with-different-credential", gp);
+               return gp
+ ... (46 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2528-L2538` → after: `L1846-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1846-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1846-L1882) · [Before (L2528-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2528-L2538)

```diff
-       }
-       hasAction(xx, Ex) {
-         let Hx = this.data;
-         for (let Kx = 0; Kx < 2; Kx++)
-           for (let rx, vx = this.stateSlot(xx, Kx ? 2 : 1);; vx += 3) {
-             if (65535 == (rx = Hx[vx])) {
-               if (1 != Hx[vx + 1]) {
-                 if (2 == Hx[vx + 1]) return wx(Hx, vx + 2);
-                 break
-               }
-               rx = Hx[vx = wx(Hx, vx + 2)]
+         class pg {
+           constructor(pp) {
+             var op, gp, Tp, zp, Op, Dp;
+             const ap = (0, Zp.cb)((0, Zp.w)(pp)),
+               Bp = null !== (op = ap.apiKey) && void 0 !== op ? op : null,
+               Ip = null !== (gp = ap.oobCode) && void 0 !== gp ? gp : null,
+               lp = function(pp) {
+                 switch (pp) {
+                   case "recoverEmail":
+                     return "RECOVER_EMAIL";
+                   case "resetPassword":
+                     return "PASSWORD_RESET";
+                   case "signIn":
+                     return "EMAIL_SIGNIN";
+                   case "verifyEmail":
+                     return "VERIFY_EMAIL";
+ ... (21 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2577-L2584` → after: `L1886-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1886-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1886-L1888) · [Before (L2577-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2577-L2584)

```diff
-         return Ex
-       }
-       configure(xx) {
-         let Ex = Object.assign(Object.create(nx.prototype), this);
-         if (xx.props && (Ex.nodeSet = this.nodeSet.extend(...xx.props)), xx.top) {
-           let Hx = this.topRules[xx.top];
-           if (!Hx) throw new RangeError(`Invalid top rule name ${xx.top}`);
-           Ex.top = Hx
+ 
+         function og(pp) {
+           return pg.parseLink(pp)
```

#### 87. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2586-L2620` → after: `L1890-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1890-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1890-L1899) · [Before (L2586-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2586-L2620)

```diff
-         return xx.tokenizers && (Ex.tokenizers = this.tokenizers.map((Ex => {
-           let Hx = xx.tokenizers.find((xx => xx.from == Ex));
-           return Hx ? Hx.to : Ex
-         }))), xx.specializers && (Ex.specializers = this.specializers.slice(), Ex.specializerSpecs = this.specializerSpecs.map(((Hx, Kx) => {
-           let rx = xx.specializers.find((xx => xx.from == Hx.external));
-           if (!rx) return Hx;
-           let vx = Object.assign(Object.assign({}, Hx), {
-             external: rx.to
-           });
-           return Ex.specializers[Kx] = Dx(vx), vx
-         }))), xx.contextTracker && (Ex.context = xx.contextTracker), xx.dialect && (Ex.dialect = this.parseDialect(xx.dialect)), null != xx.strict && (Ex.strict = xx.strict), xx.wrap && (Ex.wrappers = Ex.wrappers.concat(xx.wrap)), null != xx.bufferLength && (Ex.bufferLength = xx. … [truncated]
-       }
-       hasWrappers() {
-         return this.wrappers.length > 0
-       }
-       getName(xx) {
- ... (19 more removed lines; see GitHub link above)
+         class gg {
+           constructor() {
+             this.providerId = gg.PROVIDER_ID
+           }
+           static credential(pp, op) {
+             return to._fromEmailAndPassword(pp, op)
+           }
+           static credentialWithLink(pp, op) {
+             const gp = pg.parseLink(op);
+             return Ap(gp, "argument-error"), to._fromEmailAndCode(pp, gp.code, gp.tenantId)
```

#### 88. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2650-L2710` → after: `L1902-L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1902-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1902-L1914) · [Before (L2650-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2650-L2710)

```diff
-       }({
-         start: !1,
-         shift: (xx, Ex) => 5 == Ex || 6 == Ex || 320 == Ex ? xx : 321 == Ex,
-         strict: !1
-       }),
-       gx = new Zx(((xx, Ex) => {
-         let {
-           next: Hx
-         } = xx;
-         (125 == Hx || -1 == Hx || Ex.context) && xx.acceptToken(318)
-       }), {
-         contextual: !0,
-         fallback: !0
-       }),
-       Vx = new Zx(((xx, Ex) => {
-         let Hx, {
- ... (45 more removed lines; see GitHub link above)
+         gg.PROVIDER_ID = "password", gg.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", gg.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
+         class Zg {
+           constructor(pp) {
+             this.providerId = pp, this.defaultLanguageCode = null, this.customParameters = {}
+           }
+           setDefaultLanguage(pp) {
+             this.defaultLanguageCode = pp
+           }
+           setCustomParameters(pp) {
+             return this.customParameters = pp, this
+           }
+           getCustomParameters() {
+             return this.customParameters
```

#### 89. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2713-L3015` → after: `L1917-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1917-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1917-L1926) · [Before (L2713-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L2713-L3015)

```diff
-         xx.acceptToken(4, -Hx)
-       })),
-       kx = (0, Fx.e)({
-         "get set async static": Fx.k.modifier,
-         "for while do if else switch try catch finally return throw break continue default case defer": Fx.k.controlKeyword,
-         "in of await yield void typeof delete instanceof as satisfies": Fx.k.operatorKeyword,
-         "let var const using function class extends": Fx.k.definitionKeyword,
-         "import export from": Fx.k.moduleKeyword,
-         "with debugger new": Fx.k.keyword,
-         TemplateString: Fx.k.special(Fx.k.string),
-         super: Fx.k.atom,
-         BooleanLiteral: Fx.k.bool,
-         this: Fx.k.self,
-         null: Fx.k.null,
-         Star: Fx.k.modifier,
-         VariableName: Fx.k.variableName,
- ... (287 more removed lines; see GitHub link above)
+         class Tg extends Zg {
+           constructor() {
+             super(...arguments), this.scopes = []
+           }
+           addScope(pp) {
+             return this.scopes.includes(pp) || this.scopes.push(pp), this
+           }
+           getScopes() {
+             return [...this.scopes]
+           }
```

#### 90. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3017-L3091` → after: `L1928-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1928-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1928-L1973) · [Before (L3017-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3017-L3091)

```diff
-       })), Cx.set(Ex, rx), rx
-     }
-     const rE = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
-       vE = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", … [truncated]
- 
-     function BE(xx) {
-       let Ex = (0, Lx.sb)(xx.state).resolveInner(xx.pos, -1);
-       if (vE.indexOf(Ex.name) > -1) return null;
-       let Hx = "VariableName" == Ex.name || Ex.to - Ex.from < 20 && rE.test(xx.state.sliceDoc(Ex.from, Ex.to));
-       if (!Hx && !xx.explicit) return null;
-       let Kx = [];
-       for (let rx = Ex; rx; rx = rx.parent) sx.has(rx.name) && (Kx = Kx.concat(KE(xx.state.doc, rx)));
-       return {
-         options: Kx,
-         from: Hx ? Ex.from : xx.pos,
-         validFor: rE
- ... (59 more removed lines; see GitHub link above)
+         class zg extends Tg {
+           static credentialFromJSON(pp) {
+             const op = "string" === typeof pp ? JSON.parse(pp) : pp;
+             return Ap("providerId" in op && "signInMethod" in op, "argument-error"), fo._fromParams(op)
+           }
+           credential(pp) {
+             return this._credential(Object.assign(Object.assign({}, pp), {
+               nonce: pp.rawNonce
+             }))
+           }
+           _credential(pp) {
+             return Ap(pp.idToken || pp.accessToken, "argument-error"), fo._fromParams(Object.assign(Object.assign({}, pp), {
+               providerId: this.providerId,
+               signInMethod: this.providerId
+             }))
+           }
+ ... (30 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3093-L3103` → after: `L1975-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1975-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L1975-L2003) · [Before (L3093-L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3093-L3103)

```diff
-           })]
-         }),
-         languageData: {
-           closeBrackets: {
-             brackets: ["(", "[", "{", "'", '"', "`"]
-           },
-           commentTokens: {
-             line: "//",
-             block: {
-               open: "/*",
-               close: "*/"
+           }
+         }
+         class Og extends Tg {
+           constructor() {
+             super("facebook.com")
+           }
+           static credential(pp) {
+             return fo._fromParams({
+               providerId: Og.PROVIDER_ID,
+               signInMethod: Og.FACEBOOK_SIGN_IN_METHOD,
+               accessToken: pp
+             })
+           }
+           static credentialFromResult(pp) {
+             return Og.credentialFromTaggedObject(pp)
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3105-L3107` → after: `L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2005) · [Before (L3105-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3105-L3107)

```diff
-           },
-           indentOnInput: /^\s*(?:case |default:|\{|\}|<\/)$/,
-           wordChars: "$"
+           }
```

#### 93. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3109-L3116` → after: `L2007-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2007-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2007-L2039) · [Before (L3109-L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3109-L3116)

```diff
-       }),
-       fE = {
-         test: xx => /^JSX/.test(xx.name),
-         facet: (0, Lx.u)({
-           commentTokens: {
-             block: {
-               open: "{/*",
-               close: "*/}"
+         Og.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Og.PROVIDER_ID = "facebook.com";
+         class Dg extends Tg {
+           constructor() {
+             super("google.com"), this.addScope("profile")
+           }
+           static credential(pp, op) {
+             return fo._fromParams({
+               providerId: Dg.PROVIDER_ID,
+               signInMethod: Dg.GOOGLE_SIGN_IN_METHOD,
+               idToken: pp,
+               accessToken: op
+             })
+           }
+           static credentialFromResult(pp) {
+             return Dg.credentialFromTaggedObject(pp)
+           }
+ ... (17 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3119-L3206` → after: `L2042-L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2042-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2042-L2070) · [Before (L3119-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3119-L3206)

```diff
-         })
-       },
-       cE = oE.configure({
-         dialect: "ts"
-       }, "typescript"),
-       TE = oE.configure({
-         dialect: "jsx",
-         props: [Lx.gb.add((xx => xx.isTop ? [fE] : void 0))]
-       }),
-       pE = oE.configure({
-         dialect: "jsx ts",
-         props: [Lx.gb.add((xx => xx.isTop ? [fE] : void 0))]
-       }, "typescript");
-     let hE = xx => ({
-       label: xx,
-       type: "keyword"
- ... (72 more removed lines; see GitHub link above)
+         }
+         Dg.GOOGLE_SIGN_IN_METHOD = "google.com", Dg.PROVIDER_ID = "google.com";
+         class ag extends Tg {
+           constructor() {
+             super("github.com")
+           }
+           static credential(pp) {
+             return fo._fromParams({
+               providerId: ag.PROVIDER_ID,
+               signInMethod: ag.GITHUB_SIGN_IN_METHOD,
+               accessToken: pp
+             })
+           }
+           static credentialFromResult(pp) {
+             return ag.credentialFromTaggedObject(pp)
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3209` → after: `L2092-L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2092-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2092-L2094) · [Before (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3209)

```diff
-               range: xx
+               signInMethod: this.signInMethod,
+               providerId: this.providerId,
+               pendingToken: this.pendingToken
```

#### 96. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3268-L3280` → after: `L2097-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2097-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2097-L2104) · [Before (L3268-L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3268-L3280)

```diff
-         }), this.parser = Ex, this.extension = [Qx.of(this), vx.p.languageData.of(((xx, Ex, Hx) => {
-           let Kx = Px(xx, Ex, Hx),
-             rx = Kx.type.prop(cx);
-           if (!rx) return [];
-           let vx = xx.facet(rx),
-             Bx = Kx.type.prop(px);
-           if (Bx) {
-             let rx = Kx.resolve(Ex - Kx.from, Hx);
-             for (let Ex of Bx)
-               if (Ex.test(rx, xx)) {
-                 let Hx = xx.facet(Ex.facet);
-                 return "replace" == Ex.type ? Hx : Hx.concat(vx)
-               }
+           static fromJSON(pp) {
+             const op = "string" === typeof pp ? JSON.parse(pp) : pp,
+               {
+                 providerId: gp,
+                 signInMethod: Zp,
+                 pendingToken: Tp
+               } = op;
+             return gp && Zp && Tp && gp === Zp ? new Bg(gp, Tp) : null
```

#### 97. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3282-L3322` → after: `L2106-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2106-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2106-L2113) · [Before (L3282-L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3282-L3322)

```diff
-           return vx
-         }))].concat(Hx)
-       }
-       isActiveAt(xx, Ex) {
-         return Px(xx, Ex, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(cx) == this.data
-       }
-       findRegions(xx) {
-         let Ex = xx.facet(Qx);
-         if ((null === Ex || void 0 === Ex ? void 0 : Ex.data) == this.data) return [{
-           from: 0,
-           to: xx.doc.length
-         }];
-         if (!Ex || !Ex.allowsNesting) return [];
-         let Hx = [],
-           Kx = (xx, Ex) => {
-             if (xx.prop(cx) == this.data) return void Hx.push({
- ... (25 more removed lines; see GitHub link above)
+           static _create(pp, op) {
+             return new Bg(pp, op)
+           }
+           buildRequest() {
+             return {
+               requestUri: "http://localhost",
+               returnSecureToken: !0,
+               pendingToken: this.pendingToken
```

#### 98. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3432-L3436` → after: `L2116-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2116-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2116-L2144) · [Before (L3432-L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3432-L3436)

```diff
-           for (this.parse || (this.parse = this.startParse()), null != Ex && (null == this.parse.stoppedAt || this.parse.stoppedAt > Ex) && Ex < this.state.doc.length && this.parse.stopAt(Ex);;) {
-             let Kx = this.parse.advance();
-             if (Kx) {
-               if (this.fragments = this.withoutTempSkipped(rx.v.addTree(Kx, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Hx = this.parse.stoppedAt) && void 0 !== Hx ? Hx : this.state.doc.length, this.tree = Kx, this.parse = null, !(this.treeLen < (null … [truncated]
-               this.parse = this.startParse()
+         }
+         class Ig extends Zg {
+           constructor(pp) {
+             Ap(pp.startsWith("saml."), "argument-error"), super(pp)
+           }
+           static credentialFromResult(pp) {
+             return Ig.samlCredentialFromTaggedObject(pp)
+           }
+           static credentialFromError(pp) {
+             return Ig.samlCredentialFromTaggedObject(pp.customData || {})
+           }
+           static credentialFromJSON(pp) {
+             const op = Bg.fromJSON(pp);
+             return Ap(op, "argument-error"), op
+           }
+           static samlCredentialFromTaggedObject(pp) {
+ ... (13 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3438-L3454` → after: `L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2146) · [Before (L3438-L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3438-L3454)

```diff
-             if (xx()) return !1
-           }
-         }))
-       }
-       takeTree() {
-         let xx, Ex;
-         this.parse && (xx = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > xx) && this.parse.stopAt(xx), this.withContext((() => {
-           for (; !(Ex = this.parse.advance()););
-         })), this.treeLen = xx, this.tree = Ex, this.fragments = this.withoutTempSkipped(rx.v.addTree(this.tree, this.fragments, !0)), this.parse = null)
-       }
-       withContext(xx) {
-         let Ex = Gx;
-         Gx = this;
-         try {
-           return xx()
-         } finally {
- ... (1 more removed lines; see GitHub link above)
+           }
```

#### 100. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3456-L3487` → after: `L2148-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2148-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2148-L2179) · [Before (L3456-L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3456-L3487)

```diff
-       }
-       withoutTempSkipped(xx) {
-         for (let Ex; Ex = this.tempSkipped.pop();) xx = ax(xx, Ex.from, Ex.to);
-         return xx
-       }
-       changes(xx, Ex) {
-         let {
-           fragments: Hx,
-           tree: Kx,
-           treeLen: vx,
-           viewport: Bx,
-           skipped: ox
-         } = this;
-         if (this.takeTree(), !xx.empty) {
-           let Ex = [];
-           if (xx.iterChangedRanges(((xx, Hx, Kx, rx) => Ex.push({
- ... (16 more removed lines; see GitHub link above)
+         class lg extends Tg {
+           constructor() {
+             super("twitter.com")
+           }
+           static credential(pp, op) {
+             return fo._fromParams({
+               providerId: lg.PROVIDER_ID,
+               signInMethod: lg.TWITTER_SIGN_IN_METHOD,
+               oauthToken: pp,
+               oauthTokenSecret: op
+             })
+           }
+           static credentialFromResult(pp) {
+             return lg.credentialFromTaggedObject(pp)
+           }
+           static credentialFromError(pp) {
+ ... (16 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3491-L3502` → after: `L2183-L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2183-L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2183-L2184) · [Before (L3491-L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3491-L3502)

```diff
-         return new ux(this.parser, Ex, Hx, Kx, vx, Bx, ox, this.scheduleOn)
-       }
-       updateViewport(xx) {
-         if (this.viewport.from == xx.from && this.viewport.to == xx.to) return !1;
-         this.viewport = xx;
-         let Ex = this.skipped.length;
-         for (let Hx = 0; Hx < this.skipped.length; Hx++) {
-           let {
-             from: Ex,
-             to: Kx
-           } = this.skipped[Hx];
-           Ex < xx.to && Kx > xx.from && (this.fragments = ax(this.fragments, Ex, Kx), this.skipped.splice(Hx--, 1))
+         async function bg(pp, op) {
+           return Pp(pp, "POST", "/v1/accounts:signUp", cp(pp, op))
```

#### 102. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3504-L3532` → after: `L2186-L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2186-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2186-L2210) · [Before (L3504-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3504-L3532)

```diff
-         return !(this.skipped.length >= Ex) && (this.reset(), !0)
-       }
-       reset() {
-         this.parse && (this.takeTree(), this.parse = null)
-       }
-       skipUntilInView(xx, Ex) {
-         this.skipped.push({
-           from: xx,
-           to: Ex
-         })
-       }
-       static getSkippingParser(xx) {
-         return new class extends rx.r {
-           createParse(Ex, Hx, Kx) {
-             let vx = Kx[0].from,
-               Bx = Kx[Kx.length - 1].to;
- ... (13 more removed lines; see GitHub link above)
+         lg.TWITTER_SIGN_IN_METHOD = "twitter.com", lg.PROVIDER_ID = "twitter.com";
+         class jg {
+           constructor(pp) {
+             this.user = pp.user, this.providerId = pp.providerId, this._tokenResponse = pp._tokenResponse, this.operationType = pp.operationType
+           }
+           static async _fromIdTokenResponse(pp, op, gp) {
+             let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+             const Tp = await To._fromIdTokenResponse(pp, gp, Zp),
+               zp = qg(gp);
+             return new jg({
+               user: Tp,
+               providerId: zp,
+               _tokenResponse: gp,
+               operationType: op
+             })
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3546-L3568` → after: `L2214-L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2214-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2214-L2223) · [Before (L3546-L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3546-L3568)

```diff
-     function ax(xx, Ex, Hx) {
-       return rx.v.applyChanges(xx, [{
-         fromA: Ex,
-         toA: Hx,
-         fromB: Ex,
-         toB: Hx
-       }])
-     }
-     class Rx {
-       constructor(xx) {
-         this.context = xx, this.tree = xx.tree
-       }
-       apply(xx) {
-         if (!xx.docChanged && this.tree == this.context.tree) return this;
-         let Ex = this.context.changes(xx.changes, xx.state),
-           Hx = this.context.treeLen == xx.startState.doc.length ? void 0 : Math.max(xx.changes.mapPos(this.context.treeLen), Ex.viewport.to);
- ... (7 more removed lines; see GitHub link above)
+         function qg(pp) {
+           return pp.providerId ? pp.providerId : "phoneNumber" in pp ? "phone" : null
+         }
+         async function Cg(pp) {
+           var op;
+           const gp = mo(pp);
+           if (await gp._initializationPromise, null === (op = gp.currentUser) || void 0 === op ? void 0 : op.isAnonymous) return new jg({
+             user: gp.currentUser,
+             providerId: null,
+             operationType: "signIn"
```

#### 104. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3570-L3597` → after: `L2225-L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2225-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2225-L2229) · [Before (L3570-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3570-L3597)

```diff
-         return Hx.work(20, Ex) || Hx.takeTree(), new Rx(Hx)
-       }
-     }
-     hx.state = vx.P.define({
-       create: Rx.init,
-       update(xx, Ex) {
-         for (let Hx of Ex.effects)
-           if (Hx.is(hx.setState)) return Hx.value;
-         return Ex.startState.facet(Qx) != Ex.state.facet(Qx) ? Rx.init(Ex.state) : xx.apply(Ex)
-       }
-     });
-     let tx = xx => {
-       let Ex = setTimeout((() => xx()), 500);
-       return () => clearTimeout(Ex)
-     };
-     "undefined" != typeof requestIdleCallback && (tx = xx => {
- ... (12 more removed lines; see GitHub link above)
+           const Zp = await bg(gp, {
+               returnSecureToken: !0
+             }),
+             Tp = await jg._fromIdTokenResponse(gp, "signIn", Zp, !0);
+           return await gp._updateCurrentUser(Tp.user), Tp
```

#### 105. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3599-L3601` → after: `L2231-L2243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2231-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2231-L2243) · [Before (L3599-L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3599-L3601)

```diff
-         update(xx) {
-           let Ex = this.view.state.field(hx.state).context;
-           (Ex.updateViewport(xx.view.viewport) || this.view.viewport.to > Ex.treeLen) && this.scheduleWork(), (xx.docChanged || xx.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Ex)
+         class ig extends Zp.h {
+           constructor(pp, op, gp, Zp) {
+             var Tp;
+             super(op.code, op.message), this.operationType = gp, this.user = Zp, Object.setPrototypeOf(this, ig.prototype), this.customData = {
+               appName: pp.name,
+               tenantId: null !== (Tp = pp.tenantId) && void 0 !== Tp ? Tp : void 0,
+               _serverResponse: op.customData._serverResponse,
+               operationType: gp
+             }
+           }
+           static _fromErrorAndOperation(pp, op, gp, Zp) {
+             return new ig(pp, op, gp, Zp)
+           }
```

#### 106. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3603-L3608` → after: `L2245-L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2245-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2245-L2250) · [Before (L3603-L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3603-L3608)

```diff
-         scheduleWork() {
-           if (this.working) return;
-           let {
-             state: xx
-           } = this.view, Ex = xx.field(hx.state);
-           Ex.tree == Ex.context.tree && Ex.context.isDone(xx.doc.length) || (this.working = tx(this.work))
+ 
+         function Ug(pp, op, gp, Zp) {
+           return ("reauthenticate" === op ? gp._getReauthenticationResolver(pp) : gp._getIdTokenResponse(pp)).catch((gp => {
+             if ("auth/multi-factor-auth-required" === gp.code) throw ig._fromErrorAndOperation(pp, gp, op, Zp);
+             throw gp
+           }))
```

#### 107. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3610-L3626` → after: `L2252-L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2252-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2252-L2300) · [Before (L3610-L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3610-L3626)

```diff
-         work(xx) {
-           this.working = null;
-           let Ex = Date.now();
-           if (this.chunkEnd < Ex && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Ex + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
-           let {
-             state: Hx,
-             viewport: {
-               to: Kx
-             }
-           } = this.view, rx = Hx.field(hx.state);
-           if (rx.tree == rx.context.tree && rx.context.isDone(Kx + 1e5)) return;
-           let vx = Date.now() + Math.min(this.chunkBudget, 100, xx && !Ax ? Math.max(25, xx.timeRemaining() - 5) : 1e9),
-             Bx = rx.context.treeLen < Kx && Hx.doc.length > Kx + 1e3,
-             ox = rx.context.work((() => Ax && Ax() || Date.now() > vx), Kx + (Bx ? 0 : 1e5));
-           this.chunkBudget -= Date.now() - Ex, (ox || this.chunkBudget <= 0) && (rx.context.takeTree(), this.view.dispatch({
-             effects: hx.setState.of(new Rx(rx.context))
- ... (1 more removed lines; see GitHub link above)
+ 
+         function rg(pp) {
+           return new Set(pp.map((pp => {
+             let {
+               providerId: op
+             } = pp;
+             return op
+           })).filter((pp => !!pp)))
+         }
+         async function dg(pp, op) {
+           const gp = (0, Zp.G)(pp);
+           await vg(!0, gp, op);
+           const {
+             providerUserInfo: Tp
+           } = await async function(pp, op) {
+             return Gp(pp, "POST", "/v1/accounts:update", op)
+ ... (33 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3628-L3629` → after: `L2302-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2302-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/327.js#L2302-L2307) · [Before (L3628-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/327.js#L3628-L3629)

```diff
-         checkAsyncSchedule(xx) {
-           xx.scheduleOn && (this.workScheduled++, xx.scheduleOn.then((() => this.scheduleWork())).catch((xx => (0, Bx.O)(this.view.state, xx))).then((() => this.workScheduled--)), xx.scheduleOn = null)
+         async function Rg(pp, op) {
+           let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+           const Zp = "signIn",
+             Tp = await Ug(pp, Zp, op),
+             zp = await jg._fromIdTokenResponse(pp, Zp, Tp);
+           return gp || await pp._updateCurrentUser(zp.user), zp
```
