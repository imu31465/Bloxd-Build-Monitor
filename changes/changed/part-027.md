# Changed — Bundle Modifications Report (Part 027 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `27 / 106` (**313** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 24. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1321-L1331` → after: `L492-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L492-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L492-L504) · [Before (L1321-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1321-L1331)

```diff
-     function pw(TT, wT, NT, dT, yT, rT) {
-       let xT = {
-           width: 0,
-           height: 0,
-           rank: rT,
-           borderType: wT
-         },
-         YT = yT[wT][rT - 1],
-         GT = aT(TT, "border", xT, NT);
-       yT[wT][rT] = GT, TT.setParent(GT, dT), YT && TT.setEdge(YT, GT, {
-         weight: 1
+     function Sp() {
+       const {
+         t: pp
+       } = (0, qp.D)(), [op, gp] = (0, Cp.b)(pp, "shaderPackListing:bloxdhubHelp", "site");
+       return (0, dp.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [op, (0, dp.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: Tp.e,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: Tp.b
+         }), gp]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1337-L1501` → after: `L524-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L524-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L524-L533) · [Before (L1337-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1337-L1501)

```diff
-       let NT = null == (wT = TT.graph().rankdir) ? void 0 : wT.toLowerCase();
-       ("bt" === NT || "rl" === NT) && function(TT) {
-         TT.nodes().forEach((wT => Ow(TT.node(wT)))), TT.edges().forEach((wT => {
-           var NT;
-           let dT = TT.edge(wT);
-           null == (NT = dT.points) || NT.forEach(Ow), Object.hasOwn(dT, "y") && Ow(dT)
-         }))
-       }(TT), ("lr" === NT || "rl" === NT) && (function(TT) {
-         TT.nodes().forEach((wT => Cw(TT.node(wT)))), TT.edges().forEach((wT => {
-           var NT;
-           let dT = TT.edge(wT);
-           null == (NT = dT.points) || NT.forEach(Cw), Object.hasOwn(dT, "x") && Cw(dT)
-         }))
-       }(TT), vw(TT))
-     }
- 
- ... (149 more removed lines; see GitHub link above)
+       const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
+         Zp = pp.errors.length > 0 && 0 === pp.moreErrors && pp.errors.every((pp => null !== pp.file && Bp.some((op => pp.message.includes(op))) && gp.some((op => op.file === pp.file && op.line === pp.line))));
+       return Zp ? {
+         forWarnings: Zp,
+         errors: gp,
+         warnings: []
+       } : {
+         forWarnings: Zp,
+         errors: pp.errors,
+         warnings: gp
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1513-L1563` → after: `L538-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L538-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L538-L559) · [Before (L1513-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1513-L1563)

```diff
-       let dT;
-       for (; wT.length && (dT = wT[wT.length - 1]).i <= NT;) wT.pop(), TT.push(dT.vs), NT++;
-       return NT
-     }
- 
-     function wN(TT, wT, NT, dT, yT) {
-       var rT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT;
-       let RT = null,
-         ST = yT;
-       "boolean" == typeof dT ? (ST = dT, RT = null) : void 0 !== dT && (RT = dT);
-       let AT = TT.children(wT),
-         DT = TT.node(wT),
-         MT = DT ? DT.borderLeft : void 0,
-         uT = DT ? DT.borderRight : void 0,
-         fT = {};
-       MT && (AT = AT.filter((TT => TT !== MT && TT !== uT)));
- ... (35 more removed lines; see GitHub link above)
+       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
+       return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
+     }
+     async function bp(pp, op, gp, Tp) {
+       if (op.errors.length > 0) return qp(pp, op.errors, op);
+       const zp = await
+       function(pp) {
+         return (0, Dp.c)(pp, "validate the shader pack")
+       }(Tp);
+       if (!zp) return null;
+       if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
+       const Op = await async function(pp) {
+         try {
+           return await pp.requestDevice()
+         } catch (op) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", op), null
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1565-L1615` → after: `L561-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L561-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L561-L578) · [Before (L1565-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1565-L1615)

```diff
-       let XT = Qw(kT, NT);
-       ! function(TT, wT) {
-         TT.forEach((TT => {
-           TT.vs = TT.vs.flatMap((TT => wT[TT] ? wT[TT].vs : TT))
-         }))
-       }(XT, fT);
-       let UT = {},
-         lT = !1;
-       for (let gT = 0; gT < XT.length; gT++)
-         for (let wT = gT + 1; wT < XT.length; wT++)
-           if (XT[gT] && XT[wT] && null != (rT = XT[gT]) && rT.barycenter && null != (xT = XT[wT]) && xT.barycenter && (null == (YT = XT[gT]) ? void 0 : YT.barycenter) === XT[wT].barycenter) {
-             let NT = null != (oT = null == (GT = XT[gT]) ? void 0 : GT.vs[0]) ? oT : "",
-               dT = null != (hT = null == (VT = XT[wT]) ? void 0 : VT.vs[0]) ? hT : "",
-               yT = TT.node(NT),
-               rT = TT.node(dT);
-             if ("edge" === yT.dummy && "edge" === rT.dummy && (null == (mT = yT.edgeObj) ? void 0 : mT.v) === (null == (WT = rT.edgeObj) ? void 0 : WT.v) && (null == (BT = yT.edgeObj) ? void 0 : BT.w) === (null == (FT = rT.edgeObj) ? void 0 : FT.w)) {
- ... (35 more removed lines; see GitHub link above)
+       try {
+         const gp = await Promise.all(op.validationModules.map((op => async function(pp, op, gp) {
+           op.pushErrorScope("validation");
+           const Zp = op.createShaderModule({
+               code: gp.code
+             }),
+             Tp = op.popErrorScope(),
+             {
+               messages: zp
+             } = await Zp.getCompilationInfo(),
+             Op = zp.filter((pp => "error" === pp.type)).map((op => pp.mapValidationMessage(gp, op))),
+             Dp = await Tp;
+           Dp && 0 === Op.length && Op.push({
+             file: null,
+             line: 0,
+             message: Dp.message,
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1617-L2014` → after: `L580-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L580-L585) · [Before (L1617-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1617-L2014)

```diff
-         }(TT),
-         rT = new sT({
-           compound: !0
-         }).setGraph({
-           root: yT
-         }).setDefaultNodeLabel((wT => TT.node(wT)));
-       return dT.forEach((dT => {
-         let xT = TT.node(dT),
-           YT = TT.parent(dT);
-         if (xT.rank === wT || xT.minRank <= wT && wT <= xT.maxRank) {
-           rT.setNode(dT), rT.setParent(dT, YT || yT);
-           let GT = TT[NT](dT);
-           GT && GT.forEach((wT => {
-             let NT = wT.v === dT ? wT.w : wT.v,
-               yT = rT.edge(NT, dT),
-               xT = void 0 !== yT ? yT.weight : 0;
- ... (382 more removed lines; see GitHub link above)
+         }(pp, Op, op))));
+         return ap ? null : qp(pp, pp.wW(gp.flat()), op)
+       } catch (Bp) {
+         return console.error("Couldn't validate the shader pack on WebGPU.", Bp), null
+       } finally {
+         Op.destroy()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2017-L2148` → after: `L588-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L588-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L588-L597) · [Before (L2017-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L2017-L2148)

```diff
- 
-     function RN(TT, wT, NT) {
-       var dT;
-       let yT = TT.nodes().filter((wT => TT.children(wT).length)),
-         rT = {};
-       yT.forEach((dT => {
-         let yT = TT.node(dT);
-         if (yT && yT.rankdir) {
-           let xT = new sT({
-             multigraph: !0,
-             compound: !0
-           });
-           xT.setGraph({
-             rankdir: yT.rankdir
-           });
-           let YT = TT.children(dT);
- ... (116 more removed lines; see GitHub link above)
+     async function jp(pp, op) {
+       var gp, Zp;
+       let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
+       if (!(0, zp.shaderPackNeedsCheck)(pp, op) || (0, zp.isOtherApiVersion)(pp) || null !== (gp = pp.validation) && void 0 !== gp && gp.failedInGame) return pp;
+       const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
+       if (!Bp) return pp;
+       const Ip = !1 === (null === (Zp = pp.validation) || void 0 === Zp ? void 0 : Zp.ok) && !pp.validation.fromRecheck,
+         lp = {
+           ...pp,
+           validation: Ip ? Bp : {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2150-L2216` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L599-L602) · [Before (L2150-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L2150-L2216)

```diff
-             width: 0,
-             height: 0
-           }))
-         }
-       }));
-       let FT = bN(TT),
-         RT = SN(FT, wT, NT, null != (dT = WN.get(TT)) ? dT : null);
-       WN.set(TT, RT), AN(TT, FT), BT.forEach((wT => {
-         let NT = wT.indexOf("\0"),
-           dT = wT.slice(0, NT),
-           yT = wT.slice(NT + 1);
-         TT.hasEdge(dT, yT) && TT.removeEdge(dT, yT)
-       })), xT.forEach((wT => {
-         let {
-           clusterId: NT,
-           subgraph: dT,
- ... (51 more removed lines; see GitHub link above)
+             fromRecheck: !0
+           }
+         };
+       return await (0, zp.replaceShaderPack)(pp, lp, op) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), lp
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2220-L2493` → after: `L606-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L606-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L606-L612) · [Before (L2220-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L2220-L2493)

```diff
-       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       var yT, rT;
-       let xT = !1 !== (null == NT ? void 0 : NT.useDynamic),
-         YT = xT && null != (yT = null == dT ? void 0 : dT.graph) ? yT : null,
-         GT = xT && null != (rT = null == dT ? void 0 : dT.rawNodes) ? rT : null;
-       wT("    makeSpaceForEdgeLabels", (() => function(TT) {
-         let wT = TT.graph();
-         wT.ranksep /= 2, TT.edges().forEach((NT => {
-           var dT;
-           let yT = TT.edge(NT);
-           yT.minlen *= 2, "c" !== (null != (dT = yT.labelpos) ? dT : "r").toLowerCase() && ("TB" === wT.rankdir || "BT" === wT.rankdir ? yT.width += yT.labeloffset : yT.height += yT.labeloffset)
-         }))
-       }(TT))), wT("    removeSelfEdges", (() => function(TT) {
-         TT.edges().forEach((wT => {
-           if (wT.v === wT.w) {
-             let NT = TT.node(wT.v);
- ... (258 more removed lines; see GitHub link above)
+       return {
+         headerVersion: (0, zp.pageShaderPackValidationVersion)(pp),
+         ok: 0 === op.length,
+         errors: op.slice(0, ap),
+         moreErrors: Math.max(0, op.length - ap),
+         offInStrict: gp.offInStrict,
+         warnings: gp.warnings
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/153.js#L5-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   8828: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => dT
+   9039: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       Graph: () => Pp,
+       debug: () => ng,
+       default: () => mg,
+       graphlib: () => zp,
+       layout: () => ig,
+       util: () => Xg,
+       version: () => Oo
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L15-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/153.js#L15-L457) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L47)

```diff
-     const dT = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var Zp = Object.defineProperty,
+       Tp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Zp(pp, op, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: gp
+       }) : pp[op] = gp)(pp, "symbol" != typeof op ? op + "" : op, gp),
+       zp = {};
+     ((pp, op) => {
+       for (var gp in op) Zp(pp, gp, {
+         get: op[gp],
+         enumerable: !0
+       })
+     })(zp, {
+       Graph: () => Pp,
+       alg: () => Up
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L50-L149` → after: `L460-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L460-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/153.js#L460-L874) · [Before (L50-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/153.js#L50-L149)

```diff
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       strictLavaBuckets: !1,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
-       survivalOnboarding: null,
- ... (84 more removed lines; see GitHub link above)
+       Sp = () => 1;
+ 
+     function Rp(pp, op, gp, Zp) {
+       return function(pp, op, gp, Zp) {
+         let Tp, zp, Op = {},
+           Dp = new vp,
+           ap = function(pp) {
+             let op = pp.v !== Tp ? pp.v : pp.w,
+               Zp = Op[op];
+             if (!Zp) return;
+             let ap = gp(pp),
+               Bp = zp.distance + ap;
+             if (ap < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + pp + " Weight: " + ap);
+             Bp < Zp.distance && (Zp.distance = Bp, Zp.predecessor = Tp, Dp.decrease(op, Bp))
+           };
+         for (pp.nodes().forEach((function(pp) {
+ ... (399 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L151-L204` → after: `L876-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L876-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/153.js#L876-L1074) · [Before (L151-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/153.js#L151-L204)

```diff
-       spectatingPlayer: null,
-       lightingOverride: null,
-       skyLightColourOverride: null,
-       ambientLightColourOverride: null,
-       visionMinLightColour: null,
-       heldLightColourOverride: null,
-       heldLightRangeOverride: null,
-       heldLightConeAngleOverride: null,
-       dayNightSunOpacity: null,
-       dayNightMoonOpacity: null,
-       dayNightStarOpacity: null,
-       hideCoordinates: !1,
-       canRecordReplays: !0,
-       groundArrowPath: null,
-       _aura: 0,
-       _shield: 0,
- ... (38 more removed lines; see GitHub link above)
+       Io = () => 1;
+ 
+     function bo(pp, op) {
+       if (pp.nodeCount() <= 1) return [];
+       let gp = function(pp, op) {
+         let gp = new Pp,
+           Zp = 0,
+           Tp = 0;
+         pp.nodes().forEach((pp => {
+           gp.setNode(pp, {
+             v: pp,
+             in: 0,
+             out: 0
+           })
+         })), pp.edges().forEach((pp => {
+           let zp = gp.edge(pp.v, pp.w) || 0,
+ ... (183 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L206-L211` → after: `L1076-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1076-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/153.js#L1076-L2596) · [Before (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/153.js#L206-L211)

```diff
-         return TT[TT.KART = 0] = "KART", TT[TT.OFF_ROADER = 1] = "OFF_ROADER", TT[TT.CAR = 2] = "CAR", TT[TT.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", TT[TT.ARMORED_CAR = 4] = "ARMORED_CAR", TT[TT.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", TT[TT.DIAMOND_MINING_DRILL = 6] = … [truncated]
-       }({});
-     dT.DEFAULT, dT.BOAT, yT.SPEED, dT.GLIDER, rT.DIAMOND, dT.BALLOON, xT.BLACK, dT.SLEEPING, YT.ROTATION_4, dT.RIDING_MOB, dT.CAR, GT.MOONSTONE_MINING_DRILL, dT.HOVERCRAFT;
-     let oT = function(TT) {
-       return TT[TT.NORMAL = 0] = "NORMAL", TT[TT.GLIDING = 1] = "GLIDING", TT[TT.FLOATING = 2] = "FLOATING", TT
-     }({})
+         let op = (new Pp).setGraph(pp.graph());
+         return pp.nodes().forEach((gp => op.setNode(gp, pp.node(gp)))), pp.edges().forEach((gp => {
+           let Zp = op.edge(gp.v, gp.w) || {
+               weight: 0,
+               minlen: 1
+             },
+             Tp = pp.edge(gp);
+           op.setEdge(gp.v, gp.w, {
+             weight: Zp.weight + Tp.weight,
+             minlen: Math.max(Zp.minlen, Tp.minlen)
+           })
+         })), op
+       }(pp), Uo(pp);
+       let op, gp, Zp = Vo(pp);
+       for (ko(Zp), Jo(Zp, pp); op = no(Zp);) gp = Xo(Zp, pp, op), mo(Zp, pp, op, gp)
+     }
+ ... (1505 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154, 249];
+ export const ids = [154];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/154.js#L4)

```diff
-   40503: (TT, wT, NT) => {
+   9074: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L648-L701` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/154.js#L9-L47) · [Before (L648-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/154.js#L648-L701)

```diff
-         opacity: {
-           min: 5,
-           max: 100,
-           step: 1
-         },
-         outline: {
-           min: 0,
-           max: 4,
-           step: .1
-         },
-         size: {
-           min: 25,
-           max: 400,
-           step: 5
-         },
-         lineLength: {
- ... (38 more removed lines; see GitHub link above)
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L704-L836` → after: `L50-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L50-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/154.js#L50-L149) · [Before (L704-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/154.js#L704-L836)

```diff
-       yT = Object.freeze({
-         style: "classic",
-         color: 16777215,
-         opacity: 100,
-         outline: 1.2,
-         outlineColor: 0,
-         growOnClick: !0,
-         size: 100,
-         lines: !0,
-         lineLength: 6,
-         lineThickness: 2,
-         gap: 3,
-         tStyle: !1,
-         dot: !1,
-         dotSize: 2,
-         circle: !1,
- ... (117 more removed lines; see GitHub link above)
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+       survivalOnboarding: null,
+ ... (84 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L838-L1211` → after: `L151-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L151-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/154.js#L151-L180) · [Before (L838-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/154.js#L838-L1211)

```diff
-       rT = {
-         crosshairAccuracy: TT => {
-           const wT = yT.crosshairAccuracy.at(-1);
-           wT ? wT.hook(TT) : dT = TT
-         },
-         turnDamageIndicators: TT => {
-           var wT;
-           null === (wT = yT.turnDamageIndicators.at(-1)) || void 0 === wT || wT.hook(TT)
-         },
-         turnSoundCues: TT => {
-           var wT;
-           null === (wT = yT.turnSoundCues.at(-1)) || void 0 === wT || wT.hook(TT)
-         }
-       };
- 
-     function xT(TT, wT) {
- ... (358 more removed lines; see GitHub link above)
+       spectatingPlayer: null,
+       lightingOverride: null,
+       skyLightColourOverride: null,
+       ambientLightColourOverride: null,
+       visionMinLightColour: null,
+       heldLightColourOverride: null,
+       heldLightRangeOverride: null,
+       heldLightConeAngleOverride: null,
+       dayNightSunOpacity: null,
+       dayNightMoonOpacity: null,
+       dayNightStarOpacity: null,
+       hideCoordinates: !1,
+       canRecordReplays: !0,
+       groundArrowPath: null,
+       _aura: 0,
+       _shield: 0,
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1266-L1269` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/154.js#L187-L188) · [Before (L1266-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/154.js#L1266-L1269)

```diff
-       j: () => rT,
-       m: () => oT,
-       q: () => dT,
-       r: () => YT
+       l: () => Zp,
+       o: () => Dp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1293-L1294` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/154.js#L212) · [Before (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/154.js#L1293-L1294)

```diff
-   },
-   37305: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155];
+ export const ids = [155, 255];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L4)

```diff
-   40718: (TT, wT, NT) => {
+   41524: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L6-L7)

```diff
-       b: () => uT,
-       e: () => MT
+       e: () => ip,
+       i: () => Fp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L9-L26` → after: `L9-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L9-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L9-L89) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L9-L26)

```diff
-     var dT = NT(3815),
-       yT = NT(1826),
-       rT = NT(78),
-       xT = NT(8822),
-       YT = NT(3782),
-       GT = NT(1538),
-       oT = NT(2496),
-       VT = NT(2445),
-       hT = NT(1828),
-       mT = NT(1414),
-       WT = NT(40726),
-       BT = NT(1318),
-       FT = NT.n(BT),
-       RT = NT(1693),
-       ST = NT(1763),
-       AT = NT(1520),
- ... (2 more removed lines; see GitHub link above)
+     gp(38115);
+     var Zp = gp(64),
+       Tp = gp(1946),
+       zp = gp(2611),
+       Op = gp(2670),
+       Dp = gp(18),
+       ap = gp(4239),
+       Bp = gp(41531),
+       Ip = gp(41537),
+       lp = gp(38078),
+       bp = gp(38111),
+       jp = gp(38140),
+       qp = gp(38132);
+     var Cp = gp(1620);
+     const ip = (0, Zp.memo)((function() {
+       var pp;
+ ... (65 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L29-L31` → after: `L92-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L92-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L92-L111) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L29-L31)

```diff
-       const {
-         t: TT
-       } = (0, mT.G)(), [wT, NT] = (0, rT.useState)(!1), [BT, uT] = (0, rT.useState)(null), [kT, XT] = (0, rT.useState)(1), [UT, lT] = (0, rT.useState)(!1), [bT, gT] = (0, rT.useState)(!1), eT = (0, rT.useRef)(0), LT = (0, rT.useRef)(!1), ET = (0, rT.useRef)(!1), iT = (0, rT.useRe … [truncated]
+       return zp.gameBridge.lookup("cameraZoom", null)
+     }
+     const rp = [{
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }],
+       dp = {
+         current: null
+       },
+       Vp = {
+         current: null
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L33-L36` → after: `L113-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L113-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L113-L119) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L33-L36)

```diff
-       function KT() {
-         const TT = null !== BT && void 0 !== BT ? BT : "Rested Speed";
-         oT.gameBridge.send("wakeUp", bT ? TT : null), cT.current = null, NT(!1), uT(null), XT(1), lT(!1), gT(!1)
-       }
+     function Fp(pp) {
+       Sp = pp, rp[0].current || dp.current || Vp.current ? sp(Ap()) : vp = pp
+     }
+ 
+     function Ap() {
+       return Rp ? 0 : Sp
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L38-L39` → after: `L121-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L121-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L121-L129) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L38-L39)

```diff
-       function jT() {
-         return !UT && (KT(), !0)
+     function yp(pp) {
+       return ((0, Bp.h)(pp) - (0, Bp.h)(0)) * window.innerHeight / 100
+     }
+ 
+     function sp(pp) {
+       var op;
+       if (null === (op = Vp.current) || void 0 === op || op.call(Vp, yp(pp)), rp[0].current) {
+         const op = `${(0,Bp.h)(pp)}vh`;
+         rp[0].current.style.transform = `translateX(calc(0px - ${op}))`, rp[1].current.style.transform = `translateX(calc(0px + ${op}))`, rp[2].current.style.transform = `translateY(calc(0px - ${op}))`, rp[3].current.style.transform = `translateY(calc(0px + ${op}))`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L41-L61` → after: `L131-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L131-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L131-L155) · [Before (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L41-L61)

```diff
-       return (0, yT.i)("PlayerPhysicsTypeUpdate", (TT => {
-         TT !== cT.current && (cT.current = TT, TT === xT.q.SLEEPING ? (ET.current || (eT.current = oT.gameBridge.lookup("cameraZoom", null), ET.current = !0), LT.current = !0, oT.gameBridge.send("setCameraZoom", 3), NT(!0), XT(function() {
-           for (const TT of oT.gameBridge.lookup("blocksStandingOn", null)) {
-             if (WT.e.leafBeds.includes(TT)) return console.log(`Found leaf bed: ${TT}`), 1;
-             if (WT.e.woolBeds.includes(TT)) return console.log(`Found woold bed: ${TT}`), 2;
-             if (WT.e.strongBeds.includes(TT)) return console.log(`Found strong bed ${TT}`), 3
-           }
-           return 1
-         }())) : (ET.current = !1, NT(!1), uT(null), XT(1)))
-       })), (0, rT.useEffect)((() => () => {
-         (0, GT.l)(MT)
-       }), []), (0, rT.useEffect)((() => {
-         wT ? (0, GT.n)(MT) : ((0, GT.l)(MT), LT.current && (oT.gameBridge.send("setCameraZoom", eT.current), LT.current = !1))
-       }), [wT]), (0, AT.m)("overlay", iT, jT, wT), (0, DT.jsx)(dT.d, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
- ... (5 more removed lines; see GitHub link above)
+       dp.current && (dp.current.style.filter = `blur(${Math.round(pp/10)}px)`)
+     }
+ 
+     function Jp(pp) {
+       let {
+         custom: op,
+         touch: gp,
+         watched: zp
+       } = pp;
+       const Op = (0, Tp.h)("aimingOverlay", "none"),
+         Dp = "1.2vh",
+         ap = "0.3vh";
+       (0, Zp.useEffect)((() => {
+         vp && !Rp && sp(vp)
+       }), []);
+       const Bp = (0, Zp.useRef)(null !== op),
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L63-L64` → after: `L157-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L157-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L157-L170) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L63-L64)

```diff
-           onClick: TT => {
-             jT() && TT.stopPropagation()
+           className: "GunCrosshairOverlayWrapper",
+           children: [(0, Cp.jsx)("div", {
+             className: "GunCrosshairOverlay"
+           }), (0, Cp.jsx)("div", {
+             className: "GunCrosshairOverlayLine1"
+           }), (0, Cp.jsx)("div", {
+             className: "GunCrosshairOverlayLine2"
+           }), (0, Cp.jsx)("div", {
+             className: "GunCrosshairOverlayDot"
+           })]
+         }), (0, Cp.jsxs)("div", {
+           className: "GunCrosshairWrapper",
+           style: {
+             opacity: "sniper" === Op ? 0 : 1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L66-L67` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L172-L176) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L66-L67)

```diff
-           children: (0, DT.jsxs)("div", {
-             className: "SleepingOverlayBody",
+           children: [op && (0, Cp.jsx)(bp.d, {
+             settings: op,
+             touch: gp,
+             spreadRef: Vp
+           }), !op && (0, Cp.jsxs)(Cp.Fragment, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L69-L135` → after: `L178-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L178-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L178-L212) · [Before (L69-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L69-L135)

```diff
-               className: "SleepingOverlayPerkList",
-               children: YT.f.map((wT => (0, DT.jsxs)(fT, {
-                 restedEffect: wT,
-                 PY: BT,
-                 setChosenRestedEffect: uT,
-                 children: [(0, DT.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, DT.jsx)(VT.d, {
-                     text: [{
-                       icon: wT
-                     }]
-                   }), YT.e[wT].shortName]
-                 }), (0, DT.jsx)("div", {
-                   className: "SleepingOverlayPerkDescription",
-                   children: TT(YT.e[wT].description, {
-                     time: YT.e[wT].effectLevelDurations[kT] / 6e4
- ... (51 more removed lines; see GitHub link above)
+               className: "GunCrosshair",
+               style: {
+                 width: Dp,
+                 height: ap,
+                 top: "49.85vh",
+                 left: "calc(50vw - 0.6vh)"
+               },
+               ref: rp[0]
+             }), (0, Cp.jsx)("div", {
+               className: "GunCrosshair",
+               style: {
+                 width: Dp,
+                 height: ap,
+                 top: "49.85vh",
+                 left: "calc(50vw - 0.6vh)"
+               },
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L137-L138` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L214-L215) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L137-L138)

```diff
-           })
-         })
+           })]
+         })]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L161-L187` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L219-L221) · [Before (L161-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L161-L187)

```diff
-   41828: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       startWasmPadGameplay: () => Ow
-     });
-     var dT = NT(11575);
-     var yT = NT(32),
-       rT = NT(11477),
-       xT = NT(11486),
-       YT = NT(10866),
-       GT = NT(10906),
-       oT = NT(10882),
-       VT = NT(10837);
-     class hT {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
- ... (11 more removed lines; see GitHub link above)
+   41531: (pp, op, gp) => {
+     function Zp(pp, op, gp, Zp) {
+       return !(gp && !pp.aimable) && (!op || pp.gun && "head" !== Zp)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L189-L225` → after: `L223-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L223-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L223-L242) · [Before (L189-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L189-L225)

```diff
-     const mT = (TT, wT, NT, dT, yT) => {
-         let rT = 1;
-         return "boost" === NT.lookCurve ? rT = TT.update(wT, NT, yT) : TT.reset(),
-           function(TT, wT) {
-             let {
-               yawBoost: NT = 1,
-               aiming: dT = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const yT = (0, VT.e)((0, VT.h)(TT, wT.lookDeadzone), wT.lookCurve),
-               rT = 220 * Math.PI / 180,
-               xT = dT ? wT.aimLookSensitivity / 100 : 1,
-               YT = wT.lookSensitivityX / 100 * xT,
-               GT = wT.lookSensitivityY / 100 * xT;
-             return {
-               yawRadPerSec: yT.x * rT * YT * NT * (wT.invertLookX ? -1 : 1),
-               pitchRadPerSec: yT.y * rT * .7 * GT * (wT.invertLookY ? -1 : 1)
- ... (21 more removed lines; see GitHub link above)
+ 
+     function Tp(pp) {
+       return Math.max(.1 * pp, 1)
+     }
+ 
+     function zp(pp, op) {
+       return !pp && op
+     }
+     gp.d(op, {
+       d: () => zp,
+       h: () => Tp,
+       i: () => Zp
+     })
+   },
+   41537: (pp, op, gp) => {
+     gp.d(op, {
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L227-L229` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L244-L246) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L227-L229)

```diff
-         emoteWheel: rT.e,
-         quickChatWheel: MT.b,
-         actionWheel: uT.m
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L231-L238` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L248-L251) · [Before (L231-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L231-L238)

```diff
-       kT = Object.keys(fT),
-       XT = "dead",
-       UT = TT => (0, BT.j)().includes(TT),
-       lT = [{
-         isOpen: rT.i,
-         openButton: () => (0, YT.m)("emoteWheel"),
-         aim: TT => {
-           yT.h.Xh("emoteWheelPadAim", TT)
+       zp = {
+         crosshairAccuracy: pp => {
+           const op = Tp.crosshairAccuracy.at(-1);
+           op ? op.hook(pp) : Zp = pp
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L240-L241` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L253-L255) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L240-L241)

```diff
-         commit: TT => {
-           yT.h.Xh("requestEmoteWheelPadCommit", TT)
+         turnDamageIndicators: pp => {
+           var op;
+           null === (op = Tp.turnDamageIndicators.at(-1)) || void 0 === op || op.hook(pp)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L243-L244` → after: `L257-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L257-L259) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L243-L244)

```diff
-         close: () => {
-           yT.h.Xh("requestEmoteWheelClose")
+         turnSoundCues: pp => {
+           var op;
+           null === (op = Tp.turnSoundCues.at(-1)) || void 0 === op || op.hook(pp)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L246-L266` → after: `L261-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L261-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L261-L265) · [Before (L246-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L246-L266)

```diff
-       }, {
-         isOpen: MT.b,
-         openButton: () => (0, YT.m)("chat"),
-         aim: TT => {
-           yT.h.Xh(MT.d, TT)
-         },
-         commit: TT => {
-           yT.h.Xh(MT.i, TT)
-         },
-         close: () => {
-           yT.h.Xh(MT.h)
-         },
-         keptOpenBy: [XT]
-       }, {
-         isOpen: uT.m,
-         openButton: () => (0, YT.m)("actionButton"),
- ... (5 more removed lines; see GitHub link above)
+       };
+ 
+     function Op(pp, op) {
+       const gp = {
+           hook: op
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L268-L294` → after: `L267-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L267-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L267-L270) · [Before (L268-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L268-L294)

```diff
-         close: () => {
-           yT.h.Xh(uT.f)
-         }
-       }],
-       bT = () => {
-         var TT;
-         return null !== (TT = lT.find((TT => TT.isOpen()))) && void 0 !== TT ? TT : null
-       },
-       gT = TT => (0, YT.Y)(TT.openButton()),
-       eT = (TT, wT) => !(0, VT.N)(TT.frame.values, wT);
-     var LT = NT(26),
-       ET = NT(425),
-       iT = NT(2026),
-       cT = NT(6165),
-       KT = NT(11358),
-       jT = NT(10913),
- ... (11 more removed lines; see GitHub link above)
+         Op = Tp[pp];
+       if (Op.push(gp), "crosshairAccuracy" === pp && null !== Zp) {
+         const pp = Zp;
+         Zp = null, zp.crosshairAccuracy(pp)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L296-L300` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L272-L273) · [Before (L296-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L296-L300)

```diff
-       update(TT, wT) {
-         return TT ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= wT, wT - this.lostAtMs >= 250)
-       }
-       reset() {
-         this.lostAtMs = null
+       return () => {
+         const pp = Op.indexOf(gp); - 1 !== pp && Op.splice(pp, 1)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L303-L323` → after: `L276-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L276-L278) · [Before (L303-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L303-L323)

```diff
-     class OT {
-       constructor(TT, wT) {
-         this.press = TT, this.release = wT, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(TT, wT, NT, dT) {
-         if (TT && null === this.downAtMs) return this.downAtMs = NT, this.latched = dT, void(this.token = this.press(dT));
-         null !== this.downAtMs && (this.latched ? TT && this.end() : !wT && NT - this.downAtMs >= 40 && this.end())
-       }
-       isLatched() {
-         return null !== this.downAtMs && this.latched
-       }
-       unlatch() {
-         this.latched = !1
-       }
-       cancel() {
-         null !== this.downAtMs && this.end()
- ... (5 more removed lines; see GitHub link above)
+ 
+     function Dp() {
+       return zp
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L325-L414` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L280-L283) · [Before (L325-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L325-L414)

```diff
-     const CT = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       ZT = TT => {
-         let wT = null;
-         const NT = new vT.b,
-           dT = () => {
-             wT && (((TT, wT, NT) => {
-               switch (NT.kind) {
-                 case "reload":
-                   return void wT.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void wT.specialActionUp(NT.action);
-                 case "customButton":
-                   return void aT.gameBridge.send("pressCustomButton", {
- ... (74 more removed lines; see GitHub link above)
+   },
+   11797: (pp, op, gp) => {
+     function Zp(pp, op) {
+       return 0 === pp.length ? 0 : pp[Math.min(pp.length - 1, Math.floor(op * pp.length))]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L416-L436` → after: `L285-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L285-L287) · [Before (L416-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L416-L436)

```diff
-     var Nw = NT(11548),
-       dw = NT(11435),
-       yw = NT(11444),
-       rw = NT(11452);
-     class xw {
-       constructor(TT) {
-         this.bodies = TT, this.gesture = new vT.b, this.zoomBodies = null
-       }
-       update(TT, wT, NT, dT, yT) {
-         if (!yT) return this.release(), TT.wasPressed(wT);
-         if (null !== this.zoomBodies) return TT.isHeld(wT) || this.endZoom(), !1;
-         const rT = this.gesture.update(TT.wasPressed(wT), TT.isHeld(wT), NT, dT);
-         return "hold" === rT && TT.isHeld(wT) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === rT
-       }
-       release() {
-         this.gesture.release(), this.endZoom()
- ... (5 more removed lines; see GitHub link above)
+ 
+     function Tp(pp) {
+       return pp.toFixed(1)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L438-L454` → after: `L289-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L289-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L289-L329) · [Before (L438-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L438-L454)

```diff
-     var Yw = NT(11328),
-       Gw = NT(11393);
-     const ow = () => Yw.e[(0, oT.g)().tapHoldTime].wheelMs,
-       Vw = () => ((0, KT.b)(), (0, Gw.c)("controllerMenuKey")),
-       hw = (TT, wT, NT) => new OT((NT => {
-         const dT = TT.bodies();
-         return {
-           bodies: dT,
-           press: wT(dT, NT)
-         }
-       }), (TT => {
-         let {
-           bodies: wT,
-           press: dT
-         } = TT;
-         NT(wT, dT)
- ... (1 more removed lines; see GitHub link above)
+     gp.d(op, {
+       d: () => Tp,
+       e: () => Zp
+     })
+   },
+   37643: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Tp
+     });
+     var Zp = gp(3329);
+ 
+     function Tp(pp) {
+       return pp === (0, Zp.g)().iW ? (0, Zp.g)().dW : pp
+     }
+   },
+   37630: (pp, op, gp) => {
+ ... (25 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L456-L680` → after: `L331-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L331-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L331-L335) · [Before (L456-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L456-L680)

```diff
-         running: !1,
-         latchedAtMs: -1 / 0
-       },
-       Ww = TT => {
-         const wT = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
-         };
-         let NT = mw;
-         const rT = new ww,
- ... (209 more removed lines; see GitHub link above)
+         gunHeadshot: .96,
+         bulletShellBounce: .18,
+         firstPersonReload: .24,
+         thirdPersonReload: .08,
+         gunShot: .4
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L682-L800` → after: `L337-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L337-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L337-L367) · [Before (L682-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L682-L800)

```diff
-     var Bw = NT(2517),
-       Fw = NT(41830),
-       Rw = NT(7252),
-       Sw = NT(7235),
-       Aw = NT(41837),
-       Dw = NT(39907),
-       Mw = NT(7258),
-       uw = NT(41915),
-       fw = NT(4050),
-       kw = NT(41921);
-     const Xw = TT => {
-         const wT = Mw.d.indexOf(TT);
-         if (wT < 0) throw new Error(`No core action "${TT}"`);
-         return wT
-       },
-       Uw = Xw("primary-fire"),
- ... (103 more removed lines; see GitHub link above)
+     const Ap = {
+       stop: () => Ap,
+       fade: () => Ap,
+       rate: () => Ap,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => Ap,
+       setPannerAttr: () => Ap,
+       setPosition: () => Ap,
+       setMuffle: () => Ap
+     };
+     class yp {
+       constructor(pp, op) {
+ ... (15 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L802-L820` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L369) · [Before (L802-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L802-L820)

```diff
-             dT();
-             const {
-               bits: rT,
-               flips: xT
-             } = (TT => {
-               if (null === TT) return {
-                 bits: Fw.yd.Peek,
-                 flips: 0
-               };
-               const wT = TT.sneakHeld ? Fw.yd.SneakHeld : 0;
-               return "hold" === TT.mode ? {
-                 bits: wT | Fw.yd.SneakHoldMode,
-                 flips: TT.sneakTogglePressed ? 1 : 0
-               } : {
-                 bits: wT,
-                 flips: TT.sneakPressed || TT.sneakTogglePressed ? 1 : 0
- ... (3 more removed lines; see GitHub link above)
+             return null === (pp = this.liveHowl()) || void 0 === pp || pp.stop(op), Zp
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L822` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L371) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L822)

```diff
-           stopMoving: () => {
+           fade: (pp, gp, Tp) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L824-L826` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L373) · [Before (L824-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L824-L826)

```diff
-             wT && (wT = !(null !== (TT = sw()) && void 0 !== TT && TT.padMove(0, 0, 0, 0, 0, 0)), dT(), NT = (0, Sw.v)((() => {
-               dT(), (0, Nw.d)(vw())
-             })))
+             return null === (zp = this.liveHowl()) || void 0 === zp || zp.fade(pp, gp, Tp, op), Zp
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L828-L829` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L375) · [Before (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L828-L829)

```diff
-           uninstall: dT,
-           deviceChanged: TT => {
+           rate: pp => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L831` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L377) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L831)

```diff
-             "touch" === TT ? ((0, Nw.d)(!1), null !== (NT = sw()) && void 0 !== NT && NT.padMove(0, 0, 0, 0, Fw.yd.EndToggle, 0) && (wT = !1)) : "gamepad" === TT && (0, Nw.d)(vw())
+             return null === (gp = this.liveHowl()) || void 0 === gp || gp.rate(pp, op), Zp
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L833-L836` → after: `L379-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L379-L382) · [Before (L833-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L833-L836)

```diff
-           hasPlayer: () => null !== sw(),
-           isPlayerDead: () => {
-             var TT;
-             return !1 === (null === (TT = sw()) || void 0 === TT ? void 0 : TT.localPlayerAlive())
+           stopsAtOnce: () => this._howl.playing(op) && !this._howl._playLock,
+           isAlive: () => {
+             const pp = this._howl._soundById(op);
+             return !this._loadFailed && !!pp && !pp._ended
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L838-L840` → after: `L384-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L384-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L384-L391) · [Before (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L838-L840)

```diff
-           isReplayMode: () => {
-             const TT = sw();
-             return null !== TT && 0 !== (aw(TT) & Fw.Hd.Replay)
+           getDurationMs: () => this._howl._soundById(op) ? 1e3 * this._howl.duration(op) / this._howl.rate(op) : 0,
+           getVolume: () => gp * this._volumeMultiplier.getTotalMultipliedVal(),
+           getRelativeVolume: () => gp,
+           setRelativeVolume: pp => {
+             if (pp > 1) throw new Error("Volume should be <= 1");
+             gp = Cp.b.get("soundOnFromAd") ? pp : 0;
+             const Tp = this.liveHowl();
+             return Tp && (0, Op.h)(Tp, Math.min(1, gp * this._volumeMultiplier.getTotalMultipliedVal()), op), Zp
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L842-L844` → after: `L393-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L393-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L393-L414) · [Before (L842-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L842-L844)

```diff
-           isFreeCameraOn: () => {
-             const TT = sw();
-             return null !== TT && 0 !== (aw(TT) & Fw.Hd.FreeCam)
+           setPannerAttr: pp => {
+             let {
+               coneInnerAngle: gp,
+               coneOuterAngle: Tp = 360,
+               coneOuterGain: zp,
+               distanceModel: Op,
+               maxDistance: Dp,
+               panningModel: ap,
+               refDistance: Bp,
+               rolloffFactor: Ip
+             } = pp;
+             return this._setPannerAttr({
+               id: op,
+               coneInnerAngle: gp,
+               coneOuterAngle: Tp,
+               coneOuterGain: zp,
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L846-L847` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L416) · [Before (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L846-L847)

```diff
-           targetsBlock: () => pw(sw()),
-           selectedSlotEmpty: () => {
+           setPosition: pp => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L849` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L418) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L849)

```diff
-             return !(null !== (TT = sw()) && void 0 !== TT && TT.items.held())
+             return null === (gp = this.liveHowl()) || void 0 === gp || gp.pos(pp[2], pp[1], pp[0], op), Zp
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L851-L871` → after: `L420-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L420-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L420-L422) · [Before (L851-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L851-L871)

```diff
-           pickBlockAllowed: () => !!Bw.b.get("creative") && !!Bw.b.get("canPickBlocks"),
-           zoomAllowed: () => !!Bw.b.get("canUseZoomKey"),
-           scrollHotbar: TT => {
-             jw(Fw.ud.Hotbar, Fw.qd.Down | (TT > 0 ? Fw.qd.Next : 0))
-           },
-           hasFullInventory: Aw.q,
-           hasLobbyTab: () => (0, kw.e)({
-             lobbyLeaderboardInfo: Bw.b.get("lobbyLeaderboardInfo"),
-             lobbyManage: Bw.b.get("lobbyManage")
-           }),
-           contextActionInputs: () => {
-             var TT, wT, NT, dT;
-             const yT = sw();
-             return {
-               holdingGun: !1 !== (null === yT || void 0 === yT ? void 0 : yT.localPlayerAlive()) && "Gun" === (null === yT || void 0 === yT || null === (TT = yT.items.held()) || void 0 === TT || null === (wT = TT.typeObj) || void 0 === wT ? void 0 : wT.type),
-               customButtons: null !== (NT = Bw.b.get("customButtons")) && void 0 !== NT ? NT : null,
- ... (5 more removed lines; see GitHub link above)
+           setMuffle: pp => {
+             const gp = this.liveHowl();
+             return gp && (0, Sp.e)(gp, op, pp), Zp
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L874-L889` → after: `L492-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L492-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L492-L504) · [Before (L874-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L874-L889)

```diff
-       },
-       Ow = () => {
-         const TT = Ww(Jw()),
-           wT = (() => {
-             let TT = null,
-               wT = !1,
-               NT = !1;
-             return GT.d.register({
-               name: "wheel",
-               isActive: () => null !== bT(),
-               peek: () => {
-                 const TT = bT();
-                 return TT && gT(TT) ? null : {
-                   over: "gameplay",
-                   stick: (0, oT.g)().swapSticks ? "right" : "left"
-                 }
+         const rp = (0, bp.g)(),
+           dp = Array.isArray(Op) ? Op : rp.iJ.kS(Op),
+           Vp = rp.iJ.kS(rp.dW);
+         if (!dp || lp().sqrDist(dp, Vp) > Dp * Dp) return Ap;
+         let Sp;
+         if (!Ip) {
+           if (!this.spatialVoices.admit({
+               group: Rp.has(Cp) ? null : (0, ip.i)(pp),
+               loudness: (0, ip.f)(op, lp().Wa(dp, Vp), ap),
+               startMs: performance.now(),
+               getDurationMs: () => {
+                 var pp, op;
+                 return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.getDurationMs()) && void 0 !== pp ? pp : 0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L891-L902` → after: `L506-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L506-L512) · [Before (L891-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L891-L902)

```diff
-               onFrame: dT => {
-                 var yT;
-                 const rT = bT();
-                 if (!rT) return;
-                 if (null !== (0, DT.b)([...kT, ...null !== (yT = rT.keptOpenBy) && void 0 !== yT ? yT : []])) return void rT.close();
-                 const VT = rT.openButton(),
-                   hT = WT(dT.frame, (0, oT.g)().swapSticks),
-                   mT = gT(rT) ? hT.move : hT.look;
-                 TT !== rT ? (TT = rT, wT = !eT(dT, VT) || Math.hypot(mT.x, mT.y) >= xT.E, NT = !1) : NT && (NT = !1, eT(dT, VT) && (wT = !1)), rT.aim(mT);
-                 const BT = (0, YT.m)("menuConfirm"),
-                   FT = (0, YT.m)("menuBack");
-                 return dT.wasPressed(FT) ? (GT.d.consumeButton(FT), void rT.close()) : dT.wasPressed(BT) || dT.wasPressed(VT) ? (GT.d.consumeButton(BT), GT.d.consumeButton(VT), void rT.commit(!1)) : void(wT && eT(dT, VT) && (wT = !1, rT.commit(!0)))
+               isAlive: () => {
+                 var pp, op;
+                 return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.isAlive()) && void 0 !== pp && pp
+               },
+               canStop: () => {
+                 var pp, op;
+                 return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.stopsAtOnce()) && void 0 !== pp && pp
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L904-L905` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L514-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L514-L516) · [Before (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L904-L905)

```diff
-               onDeactivate: () => {
-                 NT = null !== TT && bT() === TT, NT || (TT = null, wT = !1)
+               stop: () => {
+                 var pp;
+                 null === (pp = Sp) || void 0 === pp || pp.stop()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L907-L911` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L518) · [Before (L907-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L907-L911)

```diff
-             })
-           })(),
-           NT = null;
-         return () => {
-           TT(), wT(), null === NT || void 0 === NT || NT()
+             })) return Ap
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L950` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L571) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L950)

```diff
-   41915: (TT, wT, NT) => {
+   38319: (pp, op, gp) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L952-L954` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L573) · [Before (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L952-L954)

```diff
-       e: () => xT,
-       h: () => rT,
-       i: () => yT
+       c: () => zp
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L956-L960` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L575-L576) · [Before (L956-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L956-L960)

```diff
-     let dT = null;
- 
-     function yT(TT) {
-       dT = TT
-     }
+     var Zp = gp(133);
+     const Tp = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":5 … [truncated]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L963-L968` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L579) · [Before (L963-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L963-L968)

```diff
-       dT === TT && (dT = null)
-     }
- 
-     function xT() {
-       var TT;
-       null === (TT = dT) || void 0 === TT || TT()
+       return (0, Zp.b)(Tp, pp)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L971-L1029` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L582) · [Before (L971-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L971-L1029)

```diff
-   41843: (TT, wT, NT) => {
-     NT.d(wT, {
-       A: () => KT,
-       C: () => bT,
-       D: () => UT,
-       E: () => kT,
-       G: () => eT,
-       J: () => MT,
-       L: () => uT,
-       P: () => RT,
-       Q: () => lT,
-       U: () => ET,
-       W: () => BT,
-       _: () => jT,
-       ab: () => AT,
-       bb: () => ST,
- ... (43 more removed lines; see GitHub link above)
+   41635: (pp, op, gp) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1031-L1164` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L584-L585) · [Before (L1031-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L1031-L1164)

```diff
-       return !ArrayBuffer.isView(TT) || TT instanceof DataView ? Array.isArray(TT) ? TT.map((TT => wT(TT))) : TT : Array.from(TT, (TT => wT(TT)))
-     }
- 
-     function xT(TT) {
-       if ("string" !== typeof TT) return TT;
-       for (let wT = 0; wT < TT.length; wT++) {
-         const NT = TT.charCodeAt(wT);
-         if (NT >= 55296 && NT <= 57343) return GT.decode(YT.encode(TT))
-       }
-       return TT
-     }
-     const YT = new TextEncoder,
-       GT = new TextDecoder;
- 
-     function oT(TT) {
-       return TT
- ... (118 more removed lines; see GitHub link above)
+       var gp, Zp, Tp, zp, Op, Dp, ap, Bp;
+       return pp.name === op.name && ((null === (gp = pp.attributes) || void 0 === gp || null === (Zp = gp.customAttributes) || void 0 === Zp ? void 0 : Zp.stackKey) === (null === (Tp = op.attributes) || void 0 === Tp || null === (zp = Tp.customAttributes) || void 0 === zp ? void  … [truncated]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1167` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L591) · [Before (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L1167)

```diff
-   40729: (TT, wT, NT) => {
+   41747: (pp, op, gp) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1186-L1187` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L611) · [Before (L1186-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L1186-L1187)

```diff
-       j: () => rT,
-       k: () => yT
+       l: () => Tp
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1190` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L614) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L1190)

```diff
-   40726: (TT, wT, NT) => {
+   41740: (pp, op, gp) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1194-L1195` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L618-L619) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L1194-L1195)

```diff
-     var dT = NT(40729),
-       yT = NT(12068);
+     var Zp = gp(41747),
+       Tp = gp(12357);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1204` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L628) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L1204)

```diff
-       for (const rT of Object.keys(yT.n))(0, dT.i)(rT) ? TT.push(rT) : (0, dT.k)(rT) && wT.push(rT), (0, dT.j)(rT) && NT.push(rT), (rT.includes(" Bed Head") || rT.includes(" Strongbed Head")) && xT.push(rT);
+       for (const zp of Object.keys(Tp.q))(0, Zp.e)(zp) ? pp.push(zp) : (0, Zp.l)(zp) && op.push(zp), (0, Zp.i)(zp) && gp.push(zp), (zp.includes(" Bed Head") || zp.includes(" Strongbed Head")) && Op.push(zp);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1232` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L656) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L1232)

```diff
-   41909: (TT, wT, NT) => {
+   9068: (pp, op, gp) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1234-L1251` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L658-L659) · [Before (L1234-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L1234-L1251)

```diff
-       d: () => rT,
-       f: () => YT
-     });
-     var dT = NT(433),
-       yT = NT(12145);
-     const rT = new Set(yT.i),
-       xT = new Map;
- 
-     function YT(TT, wT) {
-       let NT = xT.get(wT);
-       void 0 === NT && (NT = new Map, xT.set(wT, NT));
-       let yT = NT.get(TT);
-       return void 0 === yT && (yT = `${TT}${(0,dT.t)(wT)}`, NT.set(TT, yT)), yT
-     }
-   },
-   8822: (TT, wT, NT) => {
- ... (2 more removed lines; see GitHub link above)
+       c: () => Op,
+       e: () => Tp,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1254-L1257` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/155.js#L663-L664) · [Before (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/155.js#L1254-L1257)

```diff
-       j: () => rT,
-       m: () => oT,
-       q: () => dT,
-       r: () => YT
+       l: () => Zp,
+       o: () => Dp
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L4)

```diff
-   9160: (TT, wT, NT) => {
+   41736: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L6-L7)

```diff
-       e: () => xT,
-       i: () => YT
+       c: () => vp,
+       f: () => Vp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L9-L11` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L9-L26) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L9-L11)

```diff
-     var dT = NT(120);
-     const yT = "AW-16469618203",
-       rT = !(0, dT.isMobileApp)();
+     var Zp = gp(3991),
+       Tp = gp(1946),
+       zp = gp(64),
+       Op = gp(9068),
+       Dp = gp(3953),
+       ap = gp(1662),
+       Bp = gp(2611),
+       Ip = gp(2552),
+       lp = gp(1954),
+       bp = gp(1521),
+       jp = gp(41740),
+       qp = gp(1396),
+       Cp = gp.n(qp),
+       ip = gp(1803),
+       Up = gp(1875),
+       rp = gp(1631),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L14-L15` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L29-L31) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L14-L15)

```diff
-       rT && window.gtag("config", yT)
-     }
+       const {
+         t: pp
+       } = (0, bp.D)(), [op, gp] = (0, zp.useState)(!1), [qp, vp] = (0, zp.useState)(null), [Rp, Fp] = (0, zp.useState)(1), [Ap, yp] = (0, zp.useState)(!1), [sp, Jp] = (0, zp.useState)(!1), Lp = (0, zp.useRef)(0), kp = (0, zp.useRef)(!1), Mp = (0, zp.useRef)(!1), np = (0, zp.useRe … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L17-L20` → after: `L33-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L33-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L33-L139) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L17-L20)

```diff
-     function YT() {
-       rT && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${yT}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+       function mp() {
+         const pp = null !== qp && void 0 !== qp ? qp : "Rested Speed";
+         Bp.gameBridge.send("wakeUp", sp ? pp : null), Xp.current = null, gp(!1), vp(null), Fp(1), yp(!1), Jp(!1)
+       }
+ 
+       function Wp() {
+         return !Ap && (mp(), !0)
+       }
+       return (0, Tp.f)("PlayerPhysicsTypeUpdate", (pp => {
+         pp !== Xp.current && (Xp.current = pp, pp === Op.l.SLEEPING ? (Mp.current || (Lp.current = Bp.gameBridge.lookup("cameraZoom", null), Mp.current = !0), kp.current = !0, Bp.gameBridge.send("setCameraZoom", 3), gp(!0), Fp(function() {
+           for (const pp of Bp.gameBridge.lookup("blocksStandingOn", null)) {
+             if (jp.e.leafBeds.includes(pp)) return console.log(`Found leaf bed: ${pp}`), 1;
+             if (jp.e.woolBeds.includes(pp)) return console.log(`Found woold bed: ${pp}`), 2;
+             if (jp.e.strongBeds.includes(pp)) return console.log(`Found strong bed ${pp}`), 3
+           }
+           return 1
+ ... (91 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L23-L27` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L161-L163) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L23-L27)

```diff
-   40239: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => rT,
-       e: () => xT,
-       h: () => YT
+   42874: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       startWasmPadGameplay: () => to
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L29-L33` → after: `L165-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L165-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L165-L187) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L29-L33)

```diff
-     let dT = !1;
-     const yT = [];
- 
-     function rT() {
-       return dT
+     var Zp = gp(11823);
+     var Tp = gp(20),
+       zp = gp(11729),
+       Op = gp(11741),
+       Dp = gp(11100),
+       ap = gp(11131),
+       Bp = gp(11111),
+       Ip = gp(11076);
+     class lp {
+       constructor() {
+         this.fullTiltSinceMs = null
+       }
+       update(pp, op, gp) {
+         const Zp = (0, Ip.i)(pp, op.lookDeadzone);
+         if (Math.hypot(Zp.x, Zp.y) < .9 || Math.abs(Zp.x) < Math.abs(Zp.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = gp);
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L35-L40` → after: `L189-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L189-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L189-L300) · [Before (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L35-L40)

```diff
- 
-     function xT(TT) {
-       if (dT === TT) return !1;
-       dT = TT;
-       for (const wT of yT) wT();
-       return !0
+     const bp = (pp, op, gp, Zp, Tp) => {
+         let zp = 1;
+         return "boost" === gp.lookCurve ? zp = pp.update(op, gp, Tp) : pp.reset(),
+           function(pp, op) {
+             let {
+               yawBoost: gp = 1,
+               aiming: Zp = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const Tp = (0, Ip.h)((0, Ip.i)(pp, op.lookDeadzone), op.lookCurve),
+               zp = 220 * Math.PI / 180,
+               Op = Zp ? op.aimLookSensitivity / 100 : 1,
+               Dp = op.lookSensitivityX / 100 * Op,
+               ap = op.lookSensitivityY / 100 * Op;
+             return {
+               yawRadPerSec: Tp.x * zp * Dp * gp * (op.invertLookX ? -1 : 1),
+               pitchRadPerSec: Tp.y * zp * .7 * ap * (op.invertLookY ? -1 : 1)
+ ... (96 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L42-L44` → after: `L302-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L302-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L302-L436) · [Before (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L42-L44)

```diff
- 
-     function YT(TT) {
-       yT.push(TT)
+     class Ep {
+       constructor(pp, op) {
+         this.press = pp, this.release = op, this.downAtMs = null, this.token = null, this.latched = !1
+       }
+       update(pp, op, gp, Zp) {
+         if (pp && null === this.downAtMs) return this.downAtMs = gp, this.latched = Zp, void(this.token = this.press(Zp));
+         null !== this.downAtMs && (this.latched ? pp && this.end() : !op && gp - this.downAtMs >= 40 && this.end())
+       }
+       isLatched() {
+         return null !== this.downAtMs && this.latched
+       }
+       unlatch() {
+         this.latched = !1
+       }
+       cancel() {
+         null !== this.downAtMs && this.end()
+ ... (119 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L47` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L915) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L47)

```diff
-   40224: (TT, wT, NT) => {
+   42906: (pp, op, gp) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L49-L51` → after: `L917-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L917-L919) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L49-L51)

```diff
-       c: () => YT,
-       f: () => xT,
-       j: () => GT
+       b: () => Bp,
+       e: () => ap,
+       f: () => Dp
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L53-L55` → after: `L921-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L921-L924) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L53-L55)

```diff
-     var dT = NT(40228);
-     let yT = 0;
-     const rT = new Set;
+     var Zp = gp(1597),
+       Tp = gp(42882);
+     const zp = new TextDecoder,
+       Op = new TextEncoder;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L57-L64` → after: `L926-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L926-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L926-L933) · [Before (L57-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L57-L64)

```diff
-     function xT(TT) {
-       yT++;
-       const wT = (0, dT.f)(),
-         NT = () => {
-           if (wT(), yT--, 0 === yT)
-             for (const TT of [...rT]) TT()
-         };
-       return TT.then(NT, NT), TT
+     function Dp(pp, op) {
+       const gp = pp.queries.entityName(op);
+       if (gp === Tp.Ec) return;
+       const Op = pp.memoryData(pp.scratch(), 4 + gp, 4, "entity_name's answer");
+       if (!Op) return;
+       const Dp = Op.getUint32(0, !0),
+         ap = zp.decode(new Uint8Array(Op.buffer, Op.byteOffset + 4, gp));
+       return (0, Zp.d)(ap, !1, Dp === Tp.Id ? null : Dp)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L67-L68` → after: `L936-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L936-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L936-L940) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L67-L68)

```diff
-     function YT() {
-       return yT > 0
+     function ap(pp, op, gp) {
+       const Zp = Op.encode(gp);
+       if (Zp.length > Tp.yb) return !1;
+       const zp = pp.memoryView(Uint8Array, pp.scratch(), Zp.length, "has_effect's name");
+       return !!zp && (zp.set(Zp), 1 === pp.queries.hasEffect(op, Zp.length))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L71-L79` → after: `L943-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L943-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L943-L947) · [Before (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L71-L79)

```diff
-     function GT(TT) {
-       return new Promise((wT => {
-         let NT = !1;
-         const dT = () => {
-             NT || (NT = !0, clearTimeout(xT), rT.delete(dT), setTimeout(wT, 0))
-           },
-           xT = setTimeout(dT, TT);
-         0 !== yT ? rT.add(dT) : dT()
-       }))
+     function Bp(pp, op, gp, Zp) {
+       const Op = pp.queries.blockData(op, gp, Zp);
+       if (Op === Tp.Ec) return;
+       const Dp = pp.memoryView(Uint8Array, pp.scratch(), Op, "block_data's answer");
+       return Dp ? JSON.parse(zp.decode(Dp)) : void 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L82` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L950) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L82)

```diff
-   40204: (TT, wT, NT) => {
+   42972: (pp, op, gp) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L85` → after: `L953-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L953-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L953-L954) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L85)

```diff
-       e: () => rT
+       e: () => zp,
+       i: () => Tp
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L87` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L956) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L87)

```diff
-     const dT = 2;
+     let Zp = null;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L90-L91` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L959) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L90-L91)

```diff
-       var wT;
-       return !0 !== (null === TT || void 0 === TT ? void 0 : TT.saveData) && !/2g$/.test(null !== (wT = null === TT || void 0 === TT ? void 0 : TT.effectiveType) && void 0 !== wT ? wT : "")
+       Zp = pp
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L94-L95` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L962-L963) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L94-L95)

```diff
-     function rT() {
-       return yT(navigator.connection)
+     function zp(pp) {
+       Zp === pp && (Zp = null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L98-L101` → after: `L966-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L966-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L966-L968) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L98-L101)

```diff
-     function xT(TT) {
-       return function(TT, wT, NT) {
-         return void 0 !== TT && yT(TT) && "cellular" !== TT.type && (NT || void 0 !== wT && wT > 0 && wT <= dT)
-       }(navigator.connection, navigator.hardwareConcurrency, TT)
+     function Op() {
+       var pp;
+       null === (pp = Zp) || void 0 === pp || pp()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L104-L111` → after: `L971-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L971-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L971-L996) · [Before (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L104-L111)

```diff
-   40199: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       loadCharacterCustomisationUI: () => Kw,
-       loadCharacterPreview: () => jw,
-       loadGameAheadOfCode: () => iw,
-       matchmakeAndPlay: () => sw,
-       matchmakeForAhead: () => rw,
-       setUpGame: () => Pw
+   42892: (pp, op, gp) => {
+     gp.d(op, {
+       $: () => rp,
+       B: () => Rp,
+       E: () => Lp,
+       G: () => Vp,
+       K: () => vp,
+       M: () => ip,
+       O: () => yp,
+       R: () => Mp,
+       U: () => qp,
+       X: () => Wp,
+       ab: () => Up,
+       c: () => Tp,
+       db: () => dp,
+       e: () => Xp,
+ ... (10 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L113-L156` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L998) · [Before (L113-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L113-L156)

```diff
-     var dT = NT(1466),
-       yT = NT(714),
-       rT = NT(26),
-       xT = NT(6742),
-       YT = NT(40204),
-       GT = NT(991),
-       oT = NT(6079),
-       VT = NT(5397),
-       hT = NT(5411),
-       mT = NT(5364),
-       WT = NT(5427);
-     var BT = NT(120),
-       FT = NT(46),
-       RT = NT(5418);
-     const ST = "shaderPackListingCheckedAt",
-       AT = 36e5;
- ... (28 more removed lines; see GitHub link above)
+     var Zp = gp(3905);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L158-L179` → after: `L1000-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1000-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1000-L1028) · [Before (L158-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L158-L179)

```diff
-         timeout: {
-           ok: "retry_ok:timeout",
-           failed: "retry_failed:timeout",
-           unreadable: "retry_skipped_flag_unreadable:timeout"
-         },
-         network: {
-           ok: "retry_ok:network",
-           failed: "retry_failed:network",
-           unreadable: "retry_skipped_flag_unreadable:network"
-         },
-         matchmake: {
-           ok: "retry_ok:matchmake",
-           failed: "retry_failed:matchmake",
-           unreadable: "retry_skipped_flag_unreadable:matchmake"
-         },
-         place_gone: {
- ... (6 more removed lines; see GitHub link above)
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
+ ... (13 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L182-L194` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1031) · [Before (L182-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L182-L194)

```diff
-       if (!TT.isError() || wT.direct || wT.review) return null;
-       const {
-         code: NT,
-         debugResult: dT
-       } = TT.asError(), {
-         Vd: rT,
-         gameRefused: xT,
-         rematch: YT,
-         gameServerUnreachable: GT,
-         joinFailure: oT,
-         error: VT
-       } = dT;
-       return !0 === rT || !0 === xT || !0 === YT ? null : NT === yT.r.REQUEST_TO_MATCHMAKING ? (0, CT.i)(VT) && !wT.updateRejoin && !0 !== dT.serverWaitEnded ? "matchmake" : null : NT !== yT.r.CONNECT_TO_GAME_SERVER || void 0 === oT ? null : "refused" === oT.at ? oT.code === nT.c … [truncated]
+       return !ArrayBuffer.isView(pp) || pp instanceof DataView ? Array.isArray(pp) ? pp.map((pp => op(pp))) : pp : Array.from(pp, (pp => op(pp)))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L196-L236` → after: `L1033-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1033-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1033-L1040) · [Before (L196-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L196-L236)

```diff
-     const QT = {
-       readFlag: () => (0, OT.p)(vT.c, {
-         timeoutMs: 2e3,
-         maxAgeMs: 3e4
-       }),
-       pageHidden: () => "hidden" === document.visibilityState,
-       route: jT.g,
-       reportFailure: JT.f,
-       reportOutcome: lT.s,
-       now: () => performance.now()
-     };
-     async function HT(TT, wT, NT) {
-       var dT;
-       let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QT;
-       const rT = await TT(!1),
-         xT = tT(rT, wT);
- ... (25 more removed lines; see GitHub link above)
+ 
+     function Op(pp) {
+       if ("string" !== typeof pp) return pp;
+       for (let op = 0; op < pp.length; op++) {
+         const gp = pp.charCodeAt(op);
+         if (gp >= 55296 && gp <= 57343) return ap.decode(Dp.encode(pp))
+       }
+       return pp
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L240` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1046) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L240)

```diff
-       null !== TT && jT.g.afterAliasJoinLeft(performance.now() - TT)
+       return pp
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L243-L247` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1050-L1051) · [Before (L243-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L243-L247)

```diff
-     function ww() {
-       return dT.c.errorWithCode("Left the game while it loaded", yT.r.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         Vd: !0
-       })
+     function lp(pp) {
+       return null === pp || "object" !== typeof pp ? pp : [Op(pp.policy), Op(pp.fD)]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L250-L256` → after: `L1054-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1054-L1055) · [Before (L250-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L250-L256)

```diff
-     function Nw(TT, wT, NT, dT, yT) {
-       const rT = dw(TT);
-       !(0, DT.s)(rT) && (0, zT.j)() && iT.e.getLobbyKnownPlayers(NT, wT, rT).then((TT => {
-         !0 !== (null === dT || void 0 === dT ? void 0 : dT.aborted) && (0, zT.l)(TT.knownPlayers, yT)
-       })).catch((TT => {
-         console.warn("Couldn't read the lobby's friends and network players", TT), !0 !== (null === dT || void 0 === dT ? void 0 : dT.aborted) && (0, zT.l)([], yT)
-       }))
+     function bp(pp) {
+       return null === pp || "object" !== typeof pp ? pp : [zp(pp.Fg, Bp), zp(pp.Ga, Bp)]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L260` → after: `L1059-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1059-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1059-L1060) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L260)

```diff
-       return TT instanceof MT.g ? TT.getLobbyName() : TT
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.dD), Op(op.VD)];
+       var op
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L267-L311` → after: `L1063-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1063-L1065) · [Before (L267-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L267-L311)

```diff
-     function rw(TT, wT, NT, rT) {
-       let xT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         YT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xT,
-         GT = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         oT = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       (0, bT.k)();
-       const VT = performance.now();
-       return (0, aT.f)(async function(TT, wT, NT, rT) {
-         let xT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           YT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           GT = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           oT = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-         if (!(0, DT.s)(TT) && !(TT instanceof MT.g) && TT.length > fT.D) return console.error("Invalid lobby ID:", TT), dT.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", yT.r.REQUEST_TO_MATCHMAKING, {
-           severity: "low"
-         });
-         let VT = (0, zT.d)(xT);
- ... (29 more removed lines; see GitHub link above)
+     function qp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [op.id, op.ta];
+       var op
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L315-L318` → after: `L1069-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1069-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1069-L1070) · [Before (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L315-L318)

```diff
-       const wT = cT.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(TT);
-       return wT.isError() ? dT.c.errorWithCode(wT.asError().message, yT.r.CONNECT_TO_GAME_SERVER, {
-         severity: "medium"
-       }) : dT.c.value(wT.getValue())
+       return null === (op = pp) || "object" !== typeof op ? op : [op.dz, Op(op.Vz), op.vz, Op(op.Fz), op.Jz, op.Lz, op.IO, Op(op.lO), Op(op.bO)];
+       var op
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L330-L331` → after: `L1073-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1073-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1073-L1075) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L330-L331)

```diff
-     function Ww() {
-       return !1 !== Yw.b.get("canCustomiseChar")
+     function ip(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [zp(op.vO, Bp), op.SO];
+       var op
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L342-L346` → after: `L1078-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1078-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1078-L1080) · [Before (L342-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L342-L346)

```diff
-     function fw() {
-       return {
-         joinStarted: xT.e,
-         language: Rw.f.get().getCurrentLanguageCode()
-       }
+     function Up(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [zp(op.oB, (pp => Op(pp))), Op(op.gB), op.ZB];
+       var op
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L349-L352` → after: `L1083-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1083-L1085) · [Before (L349-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L349-L352)

```diff
-     function kw() {
-       return new Promise((TT => {
-         (0, Fw.q)(TT)
-       }))
+     function rp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [zp(op.kD, Bp), Op(op.MD), Op(op.nD), op.XD];
+       var op
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L355-L358` → after: `L1088-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1088-L1090) · [Before (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L355-L358)

```diff
-     function Xw() {
-       (0, xT.e)() || (0, Mw.loadWasmPlayAhead)().catch((TT => {
-         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", TT)
-       }))
+     function dp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.bZ), Op(op.jZ)];
+       var op
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L362-L365` → after: `L1094-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1094-L1095) · [Before (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L362-L365)

```diff
-       uw || (0, Aw.b)({
-         step: "skip",
-         reason: TT
-       })
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.vD)];
+       var op
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L368-L378` → after: `L1098-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1098-L1099) · [Before (L368-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L368-L378)

```diff
-     function lw() {
-       (0, xT.e)() ? Uw("join_first"): (0, Mw.importClientLoad)().then((async TT => {
-         if ((0, xT.e)()) return void Uw("join_first");
-         uw = !0, (0, Dw.o)("prefetch");
-         const wT = TT.startLoadAheadOfJoin(fw());
-         (0, Sw.e)((() => {
-           (0, xT.e)() || TT.probeWebgl2AheadOfJoin()
-         })), await wT, (0, Sw.e)(Xw)
-       }), (TT => {
-         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", TT), Uw("chunk_failed")
-       }))
+     function vp(pp) {
+       return Op(pp)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L384-L387` → after: `L1102-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1102-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1102-L1104) · [Before (L384-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L384-L387)

```diff
-     function Lw() {
-       ew.userContextManager.getCurrentUserContext().then((TT => {
-         TT.markTrafficCodeWanted()
-       }), (() => {}))
+     function Sp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.tD), Op(op.eD), Op(op.policy), Op(op.fD), zp(op.KD, (pp => Op(pp)))];
+       var op
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L391-L396` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1107-L1108) · [Before (L391-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L391-L396)

```diff
-     function iw(TT, wT) {
-       (Ew ??= (0, OT.p)(vT.r).then((TT => !0 === TT), (() => !1)), Ew).then((async NT => {
-         if (!NT || !wT()) return;
-         const dT = await (0, Mw.loadWasmPlay)();
-         wT() && dT.loadGameAheadOfCode(TT, wT)
-       })).catch((() => {}))
+     function Rp(pp) {
+       return lp(pp)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L399-L400` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1111-L1112) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L399-L400)

```diff
-     function Kw() {
-       return Promise.all([NT.e(270), NT.e(277)]).then((() => NT(53312)))
+     function Fp(pp) {
+       return lp(pp)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L403-L404` → after: `L1115-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1115-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1115-L1117) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L403-L404)

```diff
-     function jw() {
-       return NT.e(270).then((() => NT(53316)))
+     function Ap(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.zD)];
+       var op
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L406-L422` → after: `L1119-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1119-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1119-L1121) · [Before (L406-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L406-L422)

```diff
-     async function Pw() {
-       return await async function() {
-         if ((0, Fw.d)()) {
-           if ((0, YT.e)()) try {
-             await (0, Fw.p)("wasm loads ahead");
-             const TT = await (0, Mw.importClientLoad)();
-             uw = !0, await Promise.race([TT.startLoadAheadOfJoin(fw()), kw()]), await (0, Fw.p)("wasm previews");
-             const {
-               pagePreviews: wT
-             } = await Promise.all([NT.e(196), NT.e(104), NT.e(119), NT.e(266), NT.e(285), NT.e(178), NT.e(125), NT.e(264), NT.e(263), NT.e(107), NT.e(56), NT.e(177), NT.e(288), NT.e(82)]).then((() => NT(53329)));
-             wT().prefetch((0, Fw.d)() ? Fw.p : void 0)
-           } catch (TT) {
-             console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", TT)
-           }
-           await kw()
-         }
- ... (1 more removed lines; see GitHub link above)
+ 
+     function yp(pp) {
+       return pp
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L663-L664` → after: `L1124-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1124-L1126) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L663-L664)

```diff
-     function sw() {
-       return (0, Mw.loadWasmPlay)().catch((() => {})), zw(...arguments)
+     function sp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.RO), Op(op.FO)];
+       var op
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L666-L687` → after: `L1128-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1128-L1130) · [Before (L666-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L666-L687)

```diff
-   },
-   8849: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => VT,
-       g: () => WT
-     });
-     var dT = NT(8857),
-       yT = NT(46),
-       rT = NT(792),
-       xT = NT(1444),
-       YT = NT(2378),
-       GT = NT(8851),
-       oT = NT(2309);
-     const VT = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
-       hT = "gameServerRoute";
-     async function mT(TT) {
- ... (6 more removed lines; see GitHub link above)
+ 
+     function Jp(pp) {
+       return Op(pp)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L876-L878` → after: `L1133-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1133-L1134) · [Before (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L876-L878)

```diff
-     function VT() {
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
-       (0, rT.j)(TT, YT)
+     function Lp(pp) {
+       return bp(pp)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L881-L882` → after: `L1137-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1137-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1137-L1138) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L881-L882)

```diff
-     function hT() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).setItem(oT, !0)
+     function kp(pp) {
+       return bp(pp)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L885-L887` → after: `L1141-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1141-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1141-L1143) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L885-L887)

```diff
-     function mT() {
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
-       return (0, rT.d)(TT, YT)
+     function Mp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.OD)];
+       var op
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L891-L910` → after: `L1147-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1147-L1150) · [Before (L891-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L891-L910)

```diff
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xT.k;
-       const NT = (0, rT.d)(wT, YT),
-         VT = function(TT) {
-           const wT = TT.getItem(GT);
-           return "string" !== typeof wT ? null : wT
-         }(wT),
-         hT = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).getItem(oT)
-         }(wT);
-       let mT;
-       return mT = null !== NT && null !== VT && (0, rT.f)(wT, YT) && function(TT, wT, NT) {
-           const yT = (0, dT._b)(TT),
-             rT = (0, dT._b)(wT),
-             xT = (0, dT.Ub)(TT),
-             YT = (0, dT.Ub)(wT);
-           return !(yT !== rT || !NT) || yT === rT && xT === YT
- ... (4 more removed lines; see GitHub link above)
+       return (Ip ??= (0, Zp.d)().map((pp => pp.name)), Ip).map((op => {
+         return "string" === typeof(gp = pp[op]) ? Op(gp) : zp(gp, Bp);
+         var gp
+       }))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L940-L942` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1153-L1154) · [Before (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L940-L942)

```diff
-     function XT() {
-       var TT, wT;
-       return [...null !== (TT = navigator.languages) && void 0 !== TT ? TT : [null !== (wT = navigator.language) && void 0 !== wT ? wT : "none"], "en-gb"]
+     function Xp(pp) {
+       return Op(pp)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L945-L997` → after: `L1157-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1157-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1157-L1159) · [Before (L945-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L945-L997)

```diff
-     function UT(TT, wT, NT, UT, lT) {
-       const bT = (0, dT.l)(wT) ? (0, dT.s)(wT) : null,
-         gT = TT.isLoggedIn() && void 0 !== (0, yT.b)(rT.m, BT.siteUsed) ? (0, uT.c)() : null,
-         {
-           review: eT
-         } = (0, kT.e)(),
-         LT = {
-           cookies: (0, FT.getAllCookiesForGameNameWithVariation)(wT),
-           isMobile: (0, WT.isMobile)(),
-           isUsingCustomGameTexturePack: null !== bT && lT(bT),
-           generalCookies: {
-             joinDiscord: !!AT.i.getItem("DiscordPressed"),
-             newGo: mT.e,
-             ...(0, MT.i)(TT.getMetricsCookies()),
-             trafficCode: UT,
-             compliance: WT.compliance
- ... (37 more removed lines; see GitHub link above)
+     function mp(pp) {
+       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.Ea), Op(op.ha)];
+       var op
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1007-L1019` → after: `L1163-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1163-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1163-L1164) · [Before (L1007-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L1007-L1019)

```diff
-       const wT = Math.round(performance.now());
-       if ("finish" === TT.step) {
-         const {
-           tookMs: NT,
-           ...yT
-         } = TT;
-         (0, dT.logClientMeasurement)("wasm_load_ahead", {
-           ms: wT,
-           took: Math.round(NT)
-         }, yT)
-       } else(0, dT.logClientMeasurement)("wasm_load_ahead", {
-         ms: wT
-       }, TT)
+       return null === (op = pp) || "object" !== typeof op ? op : [op.oa, op.ga, op.Ta];
+       var op
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1022-L1031` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1167) · [Before (L1022-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L1022-L1031)

```diff
-   8857: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => GT,
-       f: () => yT,
-       g: () => rT,
-       h: () => xT,
-       j: () => YT
-     });
-     const dT = "cf-";
- 
+   41747: (pp, op, gp) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1033` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1169) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L1033)

```diff
-       return `${dT}${TT}`
+       return pp.includes("Leaf Bed")
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1037` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1173) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L1037)

```diff
-       return TT.slice(dT.length)
+       return / Bed(?: Head)?(?:\||$)/.test(pp) && !Zp(pp)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1041` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1177) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L1041)

```diff
-       return TT.startsWith(yT("game-server-"))
+       return pp.includes(" Strongbed")
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1045` → after: `L1181-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1181-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1181-L1229) · [Before (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L1045)

```diff
-       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(TT)
+       return Zp(pp) || Tp(pp) || zp(pp)
+     }
+     gp.d(op, {
+       b: () => Op,
+       e: () => Zp,
+       i: () => zp,
+       l: () => Tp
+     })
+   },
+   41740: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Dp
+     });
+     var Zp = gp(41747),
+       Tp = gp(12357);
+     let zp = null;
+ ... (33 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1049` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1232) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L1049)

```diff
-   40231: (TT, wT, NT) => {
+   42964: (pp, op, gp) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1053` → after: `L1237-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1237-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1237-L1240) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L1053)

```diff
-     var dT = NT(143);
+     var Zp = gp(441),
+       Tp = gp(12454);
+     const zp = new Set(Tp.o),
+       Op = new Map;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1055-L1057` → after: `L1242-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1242-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/156.js#L1242-L1246) · [Before (L1055-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/156.js#L1055-L1057)

```diff
-     function yT(TT) {
-       var wT, NT;
-       return null !== (wT = null === (NT = (0, dT.k)(TT)) || void 0 === NT ? void 0 : NT.defaultListedVariation) && void 0 !== wT ? wT : TT
+     function Dp(pp, op) {
+       let gp = Op.get(op);
+       void 0 === gp && (gp = new Map, Op.set(op, gp));
+       let Tp = gp.get(pp);
+       return void 0 === Tp && (Tp = `${pp}${(0,Zp.z)(op)}`, gp.set(pp, Tp)), Tp
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L4)

```diff
-   8851: (TT, wT, NT) => {
+   9408: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7-L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L7) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L7-L8)

```diff
-       f: () => yT,
-       h: () => rT
+       f: () => Dp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10-L14` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L9-L14) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L10-L14)

```diff
-     var dT = NT(1118);
-     class yT extends Error {
-       constructor(TT) {
-         super("The game server didn't answer in time"), this.leg = TT, this.name = "SeatRequestTimedOut"
-       }
+     var Zp = gp(106);
+     const Tp = "AW-16469618203",
+       zp = !(0, Zp.isMobileApp)();
+ 
+     function Op() {
+       zp && window.gtag("config", Tp)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L16-L64` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L16-L20) · [Before (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L16-L64)

```diff
-     const rT = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
-       add() {
-         this.count++;
-         for (const TT of this.waiting) TT()
-       }
-       remove() {
-         this.count--
- ... (33 more removed lines; see GitHub link above)
+ 
+     function Dp() {
+       zp && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Tp}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L67` → after: `L23-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L23-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L23-L47) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L67)

```diff
-   39539: (TT, wT, NT) => {
+   41261: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => zp,
+       h: () => Op,
+       l: () => Dp
+     });
+     let Zp = !1;
+     const Tp = [];
+ 
+     function zp() {
+       return Zp
+     }
+ 
+     function Op(pp) {
+       if (Zp === pp) return !1;
+       Zp = pp;
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L73-L74` → after: `L53-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L53-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L53-L69) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L73-L74)

```diff
-     const dT = 1024,
-       yT = 1024 * dT;
+     var Zp = gp(41246);
+     let Tp = 0;
+     const zp = new Set;
+ 
+     function Op(pp) {
+       Tp++;
+       const op = (0, Zp.f)(),
+         gp = () => {
+           if (op(), Tp--, 0 === Tp)
+             for (const pp of [...zp]) pp()
+         };
+       return pp.then(gp, gp), pp
+     }
+ 
+     function Dp() {
+       return Tp > 0
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L77` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L72-L79) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L77)

```diff
-       return (TT / yT).toFixed(1)
+       return new Promise((op => {
+         let gp = !1;
+         const Zp = () => {
+             gp || (gp = !0, clearTimeout(Op), zp.delete(Zp), setTimeout(op, 0))
+           },
+           Op = setTimeout(Zp, pp);
+         0 !== Tp ? zp.add(Zp) : Zp()
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L80` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L82) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L80)

```diff
-   39801: (TT, wT, NT) => {
+   41227: (pp, op, gp) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L83-L87` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L85) · [Before (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L83-L87)

```diff
-       g: () => GT,
-       i: () => YT,
-       m: () => xT,
-       n: () => oT,
-       p: () => VT
+       i: () => zp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L89-L99` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L87) · [Before (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L89-L99)

```diff
-     var dT = NT(884);
-     const yT = 32 * NT(39539).h,
-       rT = 6144,
-       xT = 4608,
-       YT = 512,
-       GT = function() {
-         const TT = mT(dT.e.maxChunkHorizAddDistance + 1, dT.e.maxChunkVertAddDistance + 1);
-         let wT = TT;
-         for (; hT(wT) < TT;) wT++;
-         return wT
-       }();
+     const Zp = 2;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L102` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L90-L91) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L102)

```diff
-       return Math.floor(yT * TT / rT)
+       var op;
+       return !0 !== (null === pp || void 0 === pp ? void 0 : pp.saveData) && !/2g$/.test(null !== (op = null === pp || void 0 === pp ? void 0 : pp.effectiveType) && void 0 !== op ? op : "")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L105-L114` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L94-L95) · [Before (L105-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L105-L114)

```diff
-     function VT(TT) {
-       const wT = hT(TT);
-       let NT = dT.e.maxChunkHorizAddDistance,
-         yT = dT.e.maxChunkVertAddDistance;
-       if (mT(NT + 1, yT + 1) <= wT) return null;
-       for (; mT(NT + 1, yT + 1) > wT && (NT > 0 || yT > 0);) NT > yT ? NT-- : yT--;
-       return {
-         horizontal: NT,
-         vertical: yT
-       }
+     function zp() {
+       return Tp(navigator.connection)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L118` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L99-L101) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L118)

```diff
-       return TT - Math.floor(TT / 6)
+       return function(pp, op, gp) {
+         return void 0 !== pp && Tp(pp) && "cellular" !== pp.type && (gp || void 0 !== op && op > 0 && op <= Zp)
+       }(navigator.connection, navigator.hardwareConcurrency, pp)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L122-L128` → after: `L182-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L182-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L182-L247) · [Before (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L122-L128)

```diff
-       const NT = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && wT >= 2 && TT >= 2.5,
-         dT = Math.max(TT, wT);
-       let yT = 0;
-       for (let rT = -dT; rT <= dT; rT++)
-         for (let xT = -dT; xT <= dT; xT++)
-           for (let YT = -dT; YT <= dT; YT++) WT(TT, wT, rT, NT && 1 === Math.abs(xT) ? 0 : xT, YT) && yT++;
-       return yT
+       if (!pp.isError() || op.direct || op.review) return null;
+       const {
+         code: gp,
+         debugResult: Zp
+       } = pp.asError(), {
+         Qo: zp,
+         gameRefused: Op,
+         rematch: Dp,
+         gameServerUnreachable: ap,
+         joinFailure: Bp,
+         error: Ip
+       } = Zp;
+       return !0 === zp || !0 === Op || !0 === Dp ? null : gp === Tp.o.REQUEST_TO_MATCHMAKING ? (0, tp.f)(Ip) && !op.updateRejoin && !0 !== Zp.serverWaitEnded ? "matchmake" : null : gp !== Tp.o.CONNECT_TO_GAME_SERVER || void 0 === Bp ? null : "refused" === Bp.at ? Bp.code === xp.d … [truncated]
+     }
+     const Np = {
+       readFlag: () => (0, hp.i)(Qp.b, {
+ ... (50 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L132-L133` → after: `L251-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L251-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L251-L256) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L132-L133)

```diff
-       const rT = NT * NT + yT * yT;
-       return TT === wT ? rT + dT * dT <= TT * TT : TT > wT ? Math.abs(dT) <= wT && rT + dT * dT <= TT * TT : rT <= TT * TT && rT + dT * dT <= wT * wT
+       const zp = To(pp);
+       !(0, dp.G)(zp) && (0, wp.g)() && np.d.getLobbyKnownPlayers(gp, op, zp).then((pp => {
+         !0 !== (null === Zp || void 0 === Zp ? void 0 : Zp.aborted) && (0, wp.j)(pp.knownPlayers, Tp)
+       })).catch((pp => {
+         console.warn("Couldn't read the lobby's friends and network players", pp), !0 !== (null === Zp || void 0 === Zp ? void 0 : Zp.aborted) && (0, wp.j)([], Tp)
+       }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L154` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L260) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L154)

```diff
-       return "footprint" !== TT && "gcPressure" !== TT
+       return pp instanceof Vp.h ? pp.getLobbyName() : pp
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L157-L158` → after: `L267-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L267-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L267-L311) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L157-L158)

```diff
-     function mT(TT) {
-       return hT(TT) ? "wasm memory was refused" : "gcPressure" === TT ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+     function Oo(pp, op, gp, zp) {
+       let Op = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Dp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Op,
+         ap = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         Bp = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, sp.k)();
+       const Ip = performance.now();
+       return (0, Hp.h)(async function(pp, op, gp, zp) {
+         let Op = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Dp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           ap = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           Bp = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+         if (!(0, dp.G)(pp) && !(pp instanceof Vp.h) && pp.length > Sp.E) return console.error("Invalid lobby ID:", pp), Zp.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", Tp.o.REQUEST_TO_MATCHMAKING, {
+           severity: "low"
+         });
+         let Ip = (0, wp.d)(Op);
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L167-L168` → after: `L315-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L315-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L315-L358) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L167-L168)

```diff
-       const wT = RT + (0, yT.n)(TT) + TT * ST;
-       return Math.ceil((2 * FT + wT) / rT) * rT
+       const op = Xp.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(pp);
+       return op.isError() ? Zp.b.errorWithCode(op.asError().message, Tp.o.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : Zp.b.value(op.getValue())
+     }
+     window.leaveGame = () => {
+       (0, Mp.m)("/")
+     };
+     var ao = gp(2637),
+       Bo = gp(432),
+       Io = gp(41261),
+       bo = gp(2353),
+       jo = gp(2147),
+       qo = gp(2573);
+ 
+     function Co() {
+ ... (28 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L181` → after: `L362-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L362-L365) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L181)

```diff
-       return TT >= yT.e ? DT : MT
+       Fo || (0, vo.c)({
+         step: "skip",
+         reason: pp
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L185-L186` → after: `L368-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L368-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L368-L378) · [Before (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L185-L186)

```diff
-     function kT(TT, wT, NT) {
-       return TT + wT + fT > NT
+     function Lo() {
+       (0, Op.d)() ? Jo("join_first"): (0, Ro.importClientLoad)().then((async pp => {
+         if ((0, Op.d)()) return void Jo("join_first");
+         Fo = !0, (0, So.r)("prefetch");
+         const op = pp.startLoadAheadOfJoin(Ao());
+         (0, Vo.d)((() => {
+           (0, Op.d)() || pp.probeWebgl2AheadOfJoin()
+         })), await op, (0, Vo.d)(so)
+       }), (pp => {
+         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", pp), Jo("chunk_failed")
+       }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L188-L206` → after: `L380-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L380-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L380-L420) · [Before (L188-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L188-L206)

```diff
-     const XT = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? TT => {
-         requestIdleCallback(TT)
-       } : null
-     };
-     class UT {
-       constructor(TT, wT, NT) {
-         let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XT;
-         this.memory = TT, this.readPeakStoredChunks = wT, this.onError = NT, this.clock = dT, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(TT, wT, NT) {
-         this.shedding = {
- ... (3 more removed lines; see GitHub link above)
+     var ko = gp(6194),
+       Mo = gp(1314),
+       no = gp(1446);
+ 
+     function Xo() {
+       no.userContextManager.getCurrentUserContext().then((pp => {
+         pp.markTrafficCodeWanted()
+       }), (() => {}))
+     }
+     let mo = null;
+ 
+     function Wo(pp, op) {
+       (mo ??= (0, hp.i)(Qp.q).then((pp => !0 === pp), (() => !1)), mo).then((async gp => {
+         if (!gp || !op()) return;
+         const Zp = await (0, Ro.loadWasmPlay)();
+         op() && Zp.loadGameAheadOfCode(pp, op)
+ ... (25 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L209-L216` → after: `L634-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L634-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L634-L653) · [Before (L209-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L209-L216)

```diff
-       get shedCount() {
-         return this.sheds
-       }
-       shedDistanceInUse() {
-         return this.distanceInUse
-       }
-       setFootprint(TT) {
-         this.footprint = TT
+     }((async function(pp, op) {
+       let {
+         place: gp,
+         userContext: zp,
+         direct: Op,
+         matchedAt: Dp,
+         rematch: ap
+       } = pp;
+       const Bp = Op ? 1 / 0 : Dp;
+       let Ip;
+       try {
+         Ip = await (0, Ro.loadWasmPlay)()
+       } catch (lp) {
+         return console.error("The wasm client did not load:", lp), (0, Mp.o)({
+           websocketUrl: null
+         }), Zp.b.errorWithCode(String(lp), Tp.o.CONNECT_TO_GAME_SERVER, {
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L218-L223` → after: `L655-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L655-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L655-L684) · [Before (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L218-L223)

```diff
-       setGcPressure(TT) {
-         this.gcPressure = {
-           highEpisode: TT,
-           shedEpisode: null,
-           nextAt: null
-         }
+       return Ip.playWasmGame({
+         userContext: zp,
+         place: gp,
+         matchedAt: Bp,
+         rematch: ap
+       }, op)
+     }));
+ 
+     function uo() {
+       return (0, Ro.loadWasmPlay)().catch((() => {})), Ho(...arguments)
+     }
+   },
+   9088: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Ip,
+       f: () => jp
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L225-L228` → after: `L686-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L686-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L686-L691) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L225-L228)

```diff
-       setCeiling(TT) {
-         this.ceilingBytes = TT, this.call((() => {
-           this.memory.setCeiling(TT)
-         }), void 0)
+       const op = await pp.json().catch((() => null));
+       return "object" === typeof op && null !== op && Number.isFinite(op.version) ? "ours" : "other"
+     }
+     const jp = new class {
+       constructor(pp) {
+         this.deps = pp, this.autoRetriesLeft = 1, this.aliasFailedAt = null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L230-L232` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L693-L694) · [Before (L230-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L230-L232)

```diff
-       ceilingMayRefuse(TT, wT) {
-         var NT;
-         return kT(this.memory.memoryBytes(), TT, null !== (NT = this.ceilingBytes) && void 0 !== NT ? NT : wT)
+       hostFor(pp) {
+         return (0, Zp.m)(pp) && this.holdsAlias() ? (0, Zp.e)(pp) : pp
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L234-L248` → after: `L696-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L696-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L696-L700) · [Before (L234-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L234-L248)

```diff
-       reserveAtJoin(TT) {
-         let {
-           targetBytes: wT,
-           leastBytes: NT
-         } = TT;
-         const dT = this.memory.memoryBytes(),
-           yT = dT + NT,
-           rT = Math.max(wT + (this.ballastOn() ? VT : 0), yT),
-           xT = this.call((() => this.memory.reserveUpFront(rT) ? "target" : rT > yT && this.memory.reserveUpFront(yT) ? "least" : "none"), "none");
-         if (this.stopped) return !1;
-         if ("target" !== xT) {
-           const TT = "least" === xT ? `took ${yT} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${rT} bytes was refused at ${dT} bytes; ${TT}`)
-         }
-         return this.joinReserveTaken = xT, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== xT && this.shedFor("joinReserve"), "none" !== xT
+       async afterJoinFailed(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         if (!this.deps.enabled) return null;
+         const Tp = new URL(pp).hostname;
+         return (0, Zp.j)(Tp) ? await this.afterAliasJoinFailed(Tp, op, gp) : void 0 !== op.gameServerUnreachable && this.checksJoinsTo(Tp) && this.settle(await this.check(Tp)) ? "reroute" : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L250-L263` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L702-L703) · [Before (L250-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L250-L263)

```diff
-       afterFrame() {
-         if (this.stopped) return;
-         const TT = this.clock.now(),
-           wT = null !== this.stepsHeldUntil && TT >= this.stepsHeldUntil;
-         if (wT && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
-         if (null === this.stepsHeldUntil && TT >= this.ballastCheckAt && (this.takeBallast(TT), this.stopped)) return;
-         const NT = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
-           dT = wT && "now" === NT ? "none" : NT,
-           {
-             requestIdle: yT
-           } = this.clock;
-         "now" === dT || null !== this.pendingSince && TT - this.pendingSince >= 500 ? this.step() : "idle" === dT && null === this.pendingSince && (null === yT ? this.step() : (this.pendingSince = TT, yT((() => {
-           null !== this.pendingSince && this.step()
-         })))), TT - this.statsAt >= 1e3 && (this.statsAt = TT, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(TT))
+       holdsAlias() {
+         return this.deps.enabled && "cloudflare" === this.heldRoute()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L265-L270` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L705-L706) · [Before (L265-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L265-L270)

```diff
-       refreshStats() {
-         this.call((() => {
-           var TT, wT;
-           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (wT = this.shedding.readDistanceInUse()) && void 0 !== wT ? wT : this.distanceInUse);
-           null === (TT = this.footprint) || void 0 === TT || TT.read(this.memory.memoryBytes() + this.workersMemoryBytes())
-         }), void 0)
+       aliasFailurePending() {
+         return null !== this.aliasFailedAt
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L272-L273` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L708-L709) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L272-L273)

```diff
-       stop() {
-         this.stopped = !0, this.pendingSince = null
+       hasAutoRetry() {
+         return this.autoRetriesLeft > 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L275-L276` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L711-L712) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L275-L276)

```diff
-       noteMeshWorker(TT, wT) {
-         this.noteWorker(`Mesh${TT}`, wT)
+       takeAutoRetry() {
+         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L278-L279` → after: `L714-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L714-L716) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L278-L279)

```diff
-       meshWorkerGone(TT) {
-         this.workerGone(`Mesh${TT}`)
+       async waitToRetry(pp) {
+         const op = 1e3 + 2e3 * this.deps.random();
+         return await this.deps.sleep(op, pp).then((() => !0), (() => !1))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L281-L282` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L718-L719) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L281-L282)

```diff
-       noteWorldgen(TT) {
-         this.noteWorker("Worldgen", TT)
+       afterAutoRetryJoined(pp) {
+         this.deps.enabled && this.deps.bl("game_server_route", "cf_retry_joined", pp)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L284-L285` → after: `L721-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L721-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L721-L727) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L284-L285)

```diff
-       worldgenGone() {
-         this.workerGone("Worldgen")
+       afterAutoRetryFailed(pp) {
+         if (!this.deps.enabled) return;
+         if (null === pp) return void this.deps.bl("game_server_route", "cf_retry_failed:matchmake", 0);
+         const {
+           joinFailure: op
+         } = pp;
+         void 0 === op ? this.deps.bl("game_server_route", "cf_retry_failed:other", 0) : "refused" === op.at ? this.deps.bl("game_server_route", "cf_retry_failed:refused", op.code) : this.deps.bl("game_server_route", `cf_retry_failed:${op.at}`, op.code)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L287-L292` → after: `L729-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L729-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L729-L732) · [Before (L287-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L287-L292)

```diff
-       noteWorker(TT, wT) {
-         const NT = this.workers.get(TT);
-         null !== NT && void 0 !== NT && NT.gone && (this.replacedRefusals.reserves += NT.stats.reservesRefused, this.replacedRefusals.allocations += NT.stats.allocationsRefused), this.workers.set(TT, {
-           stats: wT,
-           gone: !1
-         })
+       afterMatchmade(pp) {
+         if (!this.deps.enabled || null === this.aliasFailedAt) return;
+         const op = (0, Zp.j)(new URL(pp).hostname);
+         this.deps.bl("game_server_route", op ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L294-L296` → after: `L734-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L734-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L734-L739) · [Before (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L294-L296)

```diff
-       workerGone(TT) {
-         const wT = this.workers.get(TT);
-         wT && (wT.gone = !0)
+       async checkStalledJoin(pp, op, gp) {
+         const Zp = new URL(pp).hostname;
+         if (!this.deps.enabled || !this.checksJoinsTo(Zp) || !await this.deps.seatLegs.whenSlow(op)) return null;
+         const Tp = this.deps.seatLegs.answered,
+           zp = await this.check(Zp);
+         return gp() ? this.settle(zp) ? "blocked" : "reported" : "blocked" !== zp.outcome || op.aborted || this.deps.seatLegs.answered !== Tp ? null : (this.settle(zp), "blocked")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L298-L318` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L741-L742) · [Before (L298-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L298-L318)

```diff
-       details() {
-         var TT, wT;
-         const NT = this.memory.memoryBytes(),
-           yT = {
-             wasmMemoryNow: `${(0,dT.i)(NT)} MiB`,
-             wasmMemoryMiB: String(Math.floor(NT / dT.h))
-           };
-         null !== this.joinReserveTaken && (yT.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (yT.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const rT = this.main;
-         if (rT) {
-           yT.wasmMemoryMain = lT(rT);
-           const TT = Math.max(0, rT.peakLiveBytes - this.ballastPeakBytes),
-             wT = 0 === this.peakStoredChunks ? "-" : (TT / this.peakStoredChunks / dT.d).toFixed(1);
-           yT.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${wT} KiB`
-         }
-         for (const [dT, {
- ... (5 more removed lines; see GitHub link above)
+       afterAliasJoinLeft(pp) {
+         this.deps.enabled && this.deps.bl("game_server_route", "cf_join_left", pp)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L320-L336` → after: `L744-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L744-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L744-L754) · [Before (L320-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L320-L336)

```diff
-       pageKillSnapshot() {
-         var TT, wT, NT, yT, rT;
-         let xT = (null !== (TT = null === (wT = this.main) || void 0 === wT ? void 0 : wT.reservesRefused) && void 0 !== TT ? TT : 0) + this.replacedRefusals.reserves,
-           YT = (null !== (NT = null === (yT = this.main) || void 0 === yT ? void 0 : yT.allocationsRefused) && void 0 !== NT ? NT : 0) + this.replacedRefusals.allocations;
-         for (const {
-             stats: dT
-           }
-           of this.workers.values()) xT += dT.reservesRefused, YT += dT.allocationsRefused;
-         return {
-           wasmMainMiB: Number((0, dT.i)(this.memory.memoryBytes())),
-           wasmWorkersMiB: Number((0, dT.i)(this.workersMemoryBytes())),
-           peakStoredChunks: this.peakStoredChunks,
-           refusedReserves: xT,
-           refusedAllocations: YT,
-           sheds: this.sheds,
-           ...null === (rT = this.footprint) || void 0 === rT ? void 0 : rT.snapshot()
- ... (1 more removed lines; see GitHub link above)
+       afterJoined(pp) {
+         if (!this.deps.enabled) return;
+         this.aliasFailedAt = null;
+         const op = new URL(pp).hostname,
+           gp = (0, Zp.j)(op);
+         if (gp) this.deps.bl("game_server_route", "cf_join", 0);
+         else if (!(0, Zp.m)(op) || this.deps.random() >= .01) return;
+         const Tp = gp ? (0, Zp.f)(op) : op;
+         this.deps.delay(2e4).then((async () => {
+           await this.reportRtt(Tp, "direct", "direct_failed"), await this.reportRtt((0, Zp.e)(Tp), "cf", "cf_failed")
+         }))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L338-L345` → after: `L756-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L756-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L756-L765) · [Before (L338-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L338-L345)

```diff
-       workersMemoryBytes() {
-         let TT = 0;
-         for (const {
-             stats: wT,
-             gone: NT
-           }
-           of this.workers.values()) TT += NT ? 0 : wT.memoryBytes;
-         return TT
+       async afterAliasJoinFailed(pp, op, gp) {
+         var Zp;
+         let {
+           gameServerUnreachable: Tp,
+           joinFailure: zp
+         } = op;
+         return void 0 === zp ? null : "refused" === zp.at ? (this.deps.bl("game_server_route", "cf_join_refused", zp.code), null) : (this.deps.bl("game_server_route", `cf_join_failed:${zp.at}`, zp.code), null !== gp && this.deps.bl("game_server_route", "cf_failed_since_route", gp … [truncated]
+           route: "direct",
+           until: this.deps.now() + 36e5
+         }), null))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L347-L348` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L767-L768) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L347-L348)

```diff
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
+       checksJoinsTo(pp) {
+         return (0, Zp.m)(pp) && "direct" !== this.heldRoute()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L350-L356` → after: `L770-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L770-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L770-L778) · [Before (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L350-L356)

```diff
-       checkGcPressure(TT) {
-         const wT = this.gcPressure;
-         if (null === wT) return;
-         if (null !== wT.nextAt || "undefined" !== typeof document && document.hidden || (wT.nextAt = TT + 6e4), null === wT.nextAt || TT < wT.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const NT = wT.highEpisode();
-         null !== NT && NT !== wT.shedEpisode && (wT.shedEpisode = NT, wT.nextAt = TT + 3e4, this.shedFor("gcPressure"))
+       settle(pp) {
+         let {
+           outcome: op,
+           cfMs: gp
+         } = pp;
+         return this.deps.bl("game_server_route", op, gp), "blocked" === op && (this.store({
+           route: "cloudflare",
+           until: this.deps.now() + 1728e5
+         }), !0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L358-L359` → after: `L780-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L780-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L780-L799) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L358-L359)

```diff
-       step() {
-         this.pendingSince = null, this.call((() => this.memory.reserveAhead(oT)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
+       async check(pp) {
+         const op = this.probeHost((0, Zp.e)(pp));
+         if ("none" !== (await this.probeHost(pp)).answer) return {
+           outcome: "direct_reachable",
+           cfMs: 0
+         };
+         const {
+           answer: gp,
+           ms: Tp
+         } = await op;
+         return "ours" !== gp && "ipv6Refused" !== gp ? {
+           outcome: "cf_unreachable",
+           cfMs: 0
+         } : "none" !== (await this.probeHost(pp)).answer ? {
+           outcome: "direct_reachable",
+           cfMs: Tp
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L361-L362` → after: `L801-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L801-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L801-L803) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L361-L362)

```diff
-       ballastOn() {
-         return null !== this.shedding
+       async reportRtt(pp, op, gp) {
+         const Zp = "ours" === (await this.probeHost(pp)).answer ? await this.probeHost(pp) : null;
+         "ours" === (null === Zp || void 0 === Zp ? void 0 : Zp.answer) ? this.deps.bl("game_server_rtt", op, Zp.ms): this.deps.bl("game_server_rtt", gp, 0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L364-L368` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L805-L806) · [Before (L364-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L364-L368)

```diff
-       takeBallast(TT) {
-         if (!this.ballastOn() || null === this.joinReserveTaken) return;
-         this.ballastCheckAt = TT + 1e3;
-         const wT = this.call((() => this.memory.takeBallast()), 0);
-         this.ballastPeakBytes = Math.max(this.ballastPeakBytes, wT)
+       probeHost(pp) {
+         return this.deps.probe(`https://${pp}/version`, 8e3)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L370-L371` → after: `L808-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L808-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L808-L819) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L370-L371)

```diff
-       takePressure() {
-         return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
+       stored() {
+         return function(pp) {
+           if ("object" !== typeof pp || null === pp) return null;
+           const {
+             route: op,
+             until: gp
+           } = pp;
+           return "cloudflare" !== op && "direct" !== op || "number" !== typeof gp ? null : {
+             route: op,
+             until: gp
+           }
+         }(this.deps.storage.getItem(lp))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L373-L374` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L821-L823) · [Before (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L373-L374)

```diff
-       stopSteps(TT) {
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${TT}: frames grow on demand from here`)
+       heldRoute() {
+         const pp = this.stored();
+         return null !== pp && pp.until > this.deps.now() ? pp.route : null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L376-L387` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L825-L826) · [Before (L376-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L376-L387)

```diff
-       shedFor(TT) {
-         const {
-           shedding: wT
-         } = this;
-         if (null === wT) return;
-         this.pendingSince = null;
-         const NT = this.call((() => wT.shed(TT)), null);
-         if (this.stopped) return;
-         if (null === NT) return void(hT(TT) && this.stopSteps("nothing is left to shed"));
-         this.sheds++, this.shedCap = NT, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
-         const dT = "gcPressure" === TT ? ++this.gcSheds : this.sheds - this.gcSheds;
-         wT.Kh(TT, dT, this.details())
+       store(pp) {
+         this.deps.storage.setItem(lp, pp)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L389-L394` → after: `L828-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L828-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L828-L843) · [Before (L389-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L389-L394)

```diff
-       call(TT, wT) {
-         if (this.stopped) return wT;
-         try {
-           return TT()
-         } catch (NT) {
-           return this.stop(), this.onError(NT), wT
+     }({
+       storage: Tp.j,
+       probe: async function(pp, op) {
+         const gp = performance.now(),
+           Zp = await (0, Op.p)(pp, {
+             cache: "no-store"
+           }, op, (async pp => {
+             const op = Math.round(performance.now() - gp);
+             return {
+               answer: await bp(pp),
+               ms: op
+             }
+           }));
+         return null !== Zp && void 0 !== Zp ? Zp : {
+           answer: "none",
+           ms: 0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L400-L401` → after: `L1056-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L1056-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/157.js#L1056-L1057) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/157.js#L400-L401)

```diff
-       const wT = (TT, wT) => `${TT}/${(0,dT.i)(wT)}`;
-       return `memory ${(0,dT.i)(TT.memoryBytes)} live ${(0,dT.i)(TT.liveBytes)} peak ${(0,dT.i)(TT.peakLiveBytes)} unused ${(0,dT.i)(TT.unusedBytes)} ceiling ${(0,dT.i)(TT.ceilingBytes)} MiB; grows upFront ${wT(TT.grows.upFront,TT.grownBytes.upFront)} ahead ${wT(TT.grows.ahead,TT … [truncated]
+       var op, gp;
+       return null !== (op = null === (gp = (0, Zp.o)(pp)) || void 0 === gp ? void 0 : gp.defaultListedVariation) && void 0 !== op ? op : pp
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L4)

```diff
-   40013: (TT, wT, NT) => {
+   9091: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L6-L295` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L6-L8) · [Before (L6-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L6-L295)

```diff
-       e: () => MT
-     });
-     var dT = NT(1501),
-       yT = NT(1311),
-       rT = NT(1318),
-       xT = NT.n(rT),
-       YT = NT(78),
-       GT = NT(1876),
-       oT = NT(4709),
-       VT = NT(1414),
-       hT = NT(3873),
-       mT = NT(1842),
-       WT = NT(4643),
-       BT = NT(4381),
-       FT = NT(4767),
-       RT = NT(1337),
- ... (274 more removed lines; see GitHub link above)
+       d: () => Op,
+       g: () => Tp,
+       h: () => zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L297-L669` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L10-L13) · [Before (L297-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L297-L669)

```diff
-     var dT = NT(1501),
-       yT = NT(425),
-       rT = NT(4863),
-       xT = NT(4825),
-       YT = NT(4880),
-       GT = NT(6070),
-       oT = NT(1414),
-       VT = NT(46),
-       hT = NT(2230),
-       mT = NT(1734),
-       WT = NT(1828),
-       BT = NT(1318),
-       FT = NT.n(BT),
-       RT = NT(2139),
-       ST = NT(78),
-       AT = NT(93),
- ... (357 more removed lines; see GitHub link above)
+     var Zp = gp(1190);
+     class Tp extends Error {
+       constructor(pp) {
+         super("The game server didn't answer in time"), this.leg = pp, this.name = "SeatRequestTimedOut"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L672-L859` → after: `L16-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L16-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L16-L36) · [Before (L672-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L672-L859)

```diff
- 
-     function jw(TT) {
-       var wT, NT, dT;
-       return null !== (wT = null !== (NT = (0, ew.o)() ? function(TT) {
-         for (const [wT, NT] of Object.entries(Lw)) {
-           const dT = [wT, ...NT.map((TT => (0, Tw.Xb)(wT, TT)))];
-           if (dT.includes(TT)) return dT
-         }
-         return null
-       }(TT) : null) && void 0 !== NT ? NT : null === (dT = Yw.c[TT]) || void 0 === dT ? void 0 : dT.listedVariations) && void 0 !== wT ? wT : null
-     }
-     const Pw = (0, Gw.c)() ? (0, ST.lazy)((() => Promise.all([NT.e(296), NT.e(327), NT.e(295), NT.e(307), NT.e(275)]).then((() => NT(53017))))) : null;
- 
-     function qw() {
-       const {
-         gameNameWithVariation: TT
- ... (172 more removed lines; see GitHub link above)
+     const zp = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const pp of this.waiting) pp()
+       }
+       remove() {
+         this.count--
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L861-L910` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L38-L39) · [Before (L861-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L861-L910)

```diff
-         return document.addEventListener("pointerdown", TT, !0), document.addEventListener("keydown", wT, !0), () => {
-           document.removeEventListener("pointerdown", TT, !0), document.removeEventListener("keydown", wT, !0)
-         }
-       }), []), (0, kT.e)("Enter", (TT => {
-         const wT = TT.target instanceof Element ? TT.target : null;
-         if (TT.defaultPrevented || null !== wT && void 0 !== wT && wT.closest("input, textarea, select")) return;
-         const NT = null === wT || void 0 === wT ? void 0 : wT.closest("a, button");
-         NT && NT !== mN.current || (TT.preventDefault(), kN())
-       })), (0, XT.e)(JT.navigateToHomePage);
-       const WN = TN.length > 0 || wN.length > 0,
-         BN = TN[0],
-         FN = Dw.asksLeader || !tw.useRejoinLastLobbyButton || 0 === TN.length,
-         RN = aw && null === tw.ownerSocialPreviewWithoutLocation,
-         SN = CT.getPlayerName() === (null === qw || void 0 === qw || null === (wT = qw.owner) || void 0 === wT ? void 0 : wT.name),
-         AN = null !== (NT = null === (YT = tw.badges.find((TT => "event" === TT.type))) || void 0 === YT ? void 0 : YT.event) && void 0 !== NT ? NT : null,
-         DN = FN ? WT.m : WT.f,
- ... (34 more removed lines; see GitHub link above)
+           this.waiting.add(gp), pp.addEventListener("abort", gp, {
+             once: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L912-L1423` → after: `L41-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L41-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L41-L64) · [Before (L912-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L912-L1423)

```diff
-         });
-       (0, ST.useEffect)((() => {
-         if (!aw || QT) return;
-         let TT = !0;
-         const wT = (0, HT.s)(Aw.gameNameWithVariation);
-         return sT.e.getGame(CT, wT).then((wT => {
-           TT && (wT.takenDown ? Cw({
-             ownGame: wT
-           }) : hN(wT))
-         })).catch((wT => {
-           const NT = null !== (0, sT.l)(wT);
-           NT || console.error("Failed to get Custom Game information", wT), TT && (NT ? Cw({
-             ownGame: null
-           }) : (0, JT.navigateToHomePage)())
-         })), sT.e.getFavouriteGames(CT).then((NT => {
-           TT && Iw((TT => ({
- ... (496 more removed lines; see GitHub link above)
+         }))
+       }
+     };
+     class Op {
+       constructor(pp) {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Zp.b(45e3, pp), this.slow = new Zp.b(8e3, (() => {
+           this.countedSlow = !0, zp.add()
+         }))
+       }
+       restart() {
+         zp.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       }
+       answered() {
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1426` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L67) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1426)

```diff
-   8865: (TT, wT, NT) => {
+   40561: (pp, op, gp) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1428` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L69-L71) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1428)

```diff
-       d: () => DT
+       c: () => Zp,
+       f: () => Tp,
+       j: () => zp
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1430-L1441` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L73-L74) · [Before (L1430-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1430-L1441)

```diff
-     var dT = NT(78),
-       yT = NT(1828),
-       rT = NT(1876),
-       xT = NT(2820),
-       YT = NT(1337),
-       GT = NT(1842),
-       oT = NT(1734),
-       VT = NT(1763),
-       hT = NT(1318),
-       mT = NT.n(hT),
-       WT = NT(8862),
-       BT = NT(1513);
+     const Zp = 1024,
+       Tp = 1024 * Zp;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1444-L1485` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L77) · [Before (L1444-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1444-L1485)

```diff
-       let {
-         info: wT,
-         className: NT
-       } = TT;
-       const {
-         statusText: dT,
-         rowText: yT
-       } = (0, WT.f)();
-       return (0, BT.jsxs)("div", {
-         className: mT()("GameApprovalInfoDetails", NT),
-         children: [(0, BT.jsxs)("div", {
-           className: mT()("GameApprovalInfoSummary", wT.overallPassed ? "Passed" : "Failed"),
-           children: [(0, BT.jsx)(VT.d, {
-             name: wT.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, BT.jsx)("span", {
-             children: dT(wT.status)
- ... (26 more removed lines; see GitHub link above)
+       return (pp / Tp).toFixed(1)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1487-L1489` → after: `L79-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L79-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L79-L99) · [Before (L1487-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1487-L1489)

```diff
-     var RT = NT(1414),
-       ST = NT(1720),
-       AT = NT(1535);
+   },
+   40835: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => zp,
+       f: () => ap,
+       g: () => Dp,
+       h: () => Op,
+       j: () => Bp,
+       m: () => Ip
+     });
+     var Zp = gp(937);
+     const Tp = 32 * gp(40561).f,
+       zp = 6144,
+       Op = 4608,
+       Dp = 512,
+       ap = function() {
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1492-L1499` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L102) · [Before (L1492-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1492-L1499)

```diff
-       ST.NotificationProvider.showCustomPopup({
-         body: () => (0, BT.jsx)(MT, {
-           ...TT
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
+       return Math.floor(Tp * pp / zp)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1503-L1616` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L106-L110) · [Before (L1503-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1503-L1616)

```diff
-       let {
-         schematicId: wT,
-         canOverride: NT,
-         onApprovalChanged: hT
-       } = TT;
-       const {
-         t: mT
-       } = (0, RT.G)(), {
-         userContext: WT
-       } = (0, YT.b)(), ST = (0, xT.c)(), [DT, MT] = (0, dT.useState)(null), [uT, fT] = (0, dT.useState)(null), [kT, XT] = (0, dT.useState)(!1), UT = (0, dT.useCallback)((() => {
-         fT(null), rT.e.getGameApprovalInfo(WT, wT).then((TT => {
-           ST.current && MT(TT)
-         })).catch((TT => {
-           console.error("Failed to get game approval info", TT), ST.current && fT(mT("studio:approvalLoadFailed"))
-         }))
-       }), [WT, wT, ST, mT]);
- ... (98 more removed lines; see GitHub link above)
+       const op = lp(pp);
+       let gp = Zp.e.maxChunkHorizAddDistance,
+         Tp = Zp.e.maxChunkVertAddDistance;
+       if (bp(gp + 1, Tp + 1) <= op) return null;
+       for (; bp(gp + 1, Tp + 1) > op && (gp > 0 || Tp > 0);) gp > Tp ? gp-- : Tp--;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1618-L1670` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L112-L113) · [Before (L1618-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1618-L1670)

```diff
-         statusText: wT => TT(rT[wT]),
-         rowText: NT => {
-           const rT = (TT, NT) => (0, dT.hb)((0, yT.o)(wT.code, TT), 0, NT),
-             xT = (wT, NT) => null === NT ? wT : TT("studio:approvalWithMinDays", {
-               value: wT,
-               days: NT
-             });
-           switch (NT.kind) {
-             case "ownerAccountAge": {
-               const wT = NT.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
-                 label: TT("studio:approvalAccountAgeLabel"),
-                 value: xT(TT(wT, {
-                   age: rT(wT, NT.accountAgeMs)
-                 }), NT.minAccountAgeDays)
-               }
- ... (37 more removed lines; see GitHub link above)
+         horizontal: gp,
+         vertical: Tp
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1675-L1747` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L118) · [Before (L1675-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1675-L1747)

```diff
-       return null === TT.manualOverride && TT.rows.some((TT => "reportHold" === TT.kind && !TT.passed))
-     }
-   },
-   37438: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => rT
-     });
-     var dT = NT(78),
-       yT = NT(5962);
- 
-     function rT() {
-       const [TT, wT] = (0, dT.useState)(!1);
-       return (0, dT.useLayoutEffect)((() => {
-         let TT = !0;
-         return (0, yT.h)().then((() => {
-           TT && wT(!0)
- ... (57 more removed lines; see GitHub link above)
+       return pp - Math.floor(pp / 6)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1751-L1772` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L122-L128) · [Before (L1751-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1751-L1772)

```diff
-       !0 !== (null === wT || void 0 === wT ? void 0 : wT.takenDown) ? uT(TT, TT("general:cantJoinThisGame"), yT.c.customGameTakenDown.text) : DT(TT, "lock", TT("studio:gameTakenDownTitle", {
-         game: wT.name
-       }), TT("studio:viewInStudio"), wT.schematicId)
-     }
- 
-     function AT() {
-       return (0, rT.s)(GT.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function DT(TT, wT, NT, dT, yT) {
-       !0 === await hT.NotificationProvider.showPromptPopup({
-         icon: wT,
-         title: NT,
-         confirmText: dT,
-         cancelText: TT("general:cancel")
-       }).getResult() && (0, BT.navigatePreserveSearch)((0, FT.m)((0, xT.d)(yT), "manage"))
-     }
- ... (6 more removed lines; see GitHub link above)
+       const gp = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && op >= 2 && pp >= 2.5,
+         Zp = Math.max(pp, op);
+       let Tp = 0;
+       for (let zp = -Zp; zp <= Zp; zp++)
+         for (let Op = -Zp; Op <= Zp; Op++)
+           for (let Dp = -Zp; Dp <= Zp; Dp++) jp(pp, op, zp, gp && 1 === Math.abs(Op) ? 0 : Op, Dp) && Tp++;
+       return Tp
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1775-L1782` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L131-L133) · [Before (L1775-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1775-L1782)

```diff
-     function uT(TT, wT, NT) {
-       hT.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: wT,
-         subtitle: NT,
-         confirmText: TT("general:ok"),
-         cancelText: ""
-       })
+     function jp(pp, op, gp, Zp, Tp) {
+       const zp = gp * gp + Tp * Tp;
+       return pp === op ? zp + Zp * Zp <= pp * pp : pp > op ? Math.abs(Zp) <= op && zp + Zp * Zp <= pp * pp : zp <= pp * pp && zp + Zp * Zp <= op * op
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1785` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L136) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1785)

```diff
-   11687: (TT, wT, NT) => {
+   40843: (pp, op, gp) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1791-L1793` → after: `L140-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L140-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L140-L142) · [Before (L1791-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1791-L1793)

```diff
-       m: () => hT,
-       o: () => WT,
-       p: () => mT
+       n: () => rp,
+       r: () => Rp,
+       w: () => bp
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1795-L1796` → after: `L144-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L144-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L144-L151) · [Before (L1795-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1795-L1796)

```diff
-     var dT = NT(884),
-       yT = NT(6587);
+     var Zp = gp(40561),
+       Tp = gp(40835);
+     const zp = 64 * Zp.c,
+       Op = 40 * Zp.f,
+       Dp = 36 * Zp.f,
+       ap = 20 * Zp.f,
+       Bp = 2 * Zp.f,
+       Ip = 5 * Zp.f;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1799` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L154) · [Before (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1799)

```diff
-       return xT(TT) === dT.c.gameOrPluginOnPlayerAuthRejected.code
+       return "footprint" !== pp && "gcPressure" !== pp
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1803` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L158) · [Before (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1803)

```diff
-       return "object" === typeof TT && null !== TT ? TT.code : void 0
+       return lp(pp) ? "wasm memory was refused" : "gcPressure" === pp ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1805` → after: `L160-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L160-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L160-L164) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1805)

```diff
-     const YT = new Set([dT.c.failedConnectionArgs.code, dT.c.failedConnectionArgs2.code, dT.c.failedConnectionArgs4.code, dT.c.failedConnectionArgs5.code]);
+     const jp = 2 * Zp.f,
+       qp = 4 * Zp.f,
+       Cp = 35 * Zp.f + jp + qp,
+       ip = 6.5 * Zp.f,
+       Up = 132.5 * Zp.c;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1808-L1813` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L167-L168) · [Before (L1808-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1808-L1813)

```diff
-       return "refused" === (null === TT || void 0 === TT ? void 0 : TT.at) && YT.has(TT.code)
-     }
-     let oT = 0;
- 
-     function VT() {
-       return oT++, 1 === oT ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       const op = ip + (0, Tp.j)(pp) + pp * Up;
+       return Math.ceil((2 * Cp + op) / zp) * zp
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1817-L1818` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L181) · [Before (L1817-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1817-L1818)

```diff
-       var wT;
-       return null !== (wT = Object.keys(yT.e).find((wT => yT.e[wT] === TT))) && void 0 !== wT ? wT : null
+       return pp >= Tp.e ? dp : Vp
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1821-L1822` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L185-L186) · [Before (L1821-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1821-L1822)

```diff
-     function mT(TT) {
-       return "notWhitelisted" === TT ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     function Rp(pp, op, gp) {
+       return pp + op + Sp > gp
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1825-L1828` → after: `L189-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L189-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/158.js#L189-L401) · [Before (L1825-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/158.js#L1825-L1828)

```diff
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? pp => {
+         requestIdleCallback(pp)
+       } : null
+     };
+     class Ap {
+       constructor(pp, op, gp) {
+         let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fp;
+         this.memory = pp, this.readPeakStoredChunks = op, this.onError = gp, this.clock = Zp, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(pp, op, gp) {
+         this.shedding = {
+           shed: pp,
+ ... (197 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L4)

```diff
-   37167: (TT, wT, NT) => {
+   41018: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L6-L11)

```diff
-       c: () => GT,
-       g: () => mT,
-       k: () => VT,
-       l: () => YT,
-       o: () => hT,
-       r: () => xT
+       d: () => Vp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L13-L15` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L8-L24) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L13-L15)

```diff
-     var dT = NT(2230);
-     let yT = !1;
-     const rT = [];
+     var Zp = gp(1607),
+       Tp = gp(1390),
+       zp = gp(1396),
+       Op = gp.n(zp),
+       Dp = gp(64),
+       ap = gp(2011),
+       Bp = gp(4861),
+       Ip = gp(1521),
+       lp = gp(4036),
+       bp = gp(1962),
+       jp = gp(4782),
+       qp = gp(4537),
+       Cp = gp(4904),
+       ip = gp(1437),
+       Up = gp(1620);
+     const rp = 15e3,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L18-L21` → after: `L27-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L27-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L27-L242) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L18-L21)

```diff
-       if (TT !== yT) {
-         yT = TT;
-         for (const TT of rT) TT()
-       }
+       var op;
+       let {
+         eventName: gp,
+         inPlace: zp = !1,
+         children: Vp
+       } = pp;
+       const {
+         t: Sp
+       } = (0, Ip.D)(), Rp = Tp.h[gp], [Fp, Ap] = (0, Dp.useState)((() => Date.now() >= Rp.endsAt.getTime())), [yp, sp] = (0, Dp.useState)("overall"), Jp = function(pp, op) {
+         const {
+           userContext: gp,
+           isUserContextUpdating: Zp
+         } = (0, ip.d)(), Tp = `${pp}:${op}`, [zp, Op] = (0, Dp.useState)({
+           requestKey: Tp,
+           leaderboard: {
+             status: "loading"
+ ... (200 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L25` → after: `L246-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L246-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L246-L290) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L25)

```diff
-       rT.push(TT)
+       let {
+         event: op,
+         progress: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Ip.D)(), Tp = null !== gp && op.prizeGoals.some(((pp, op) => gp[op] >= pp.target));
+       let zp = 1 === op.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return Tp && (zp = "gameEvents:prizeEarned"), (0, Up.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, Up.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: Zp(zp)
+         }), (0, Up.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: op.prizeGoals.map(((pp, op) => {
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L28-L29` → after: `L330-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L330-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L330-L424) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L28-L29)

```diff
-     function GT() {
-       return yT
+     function Wp(pp) {
+       let {
+         gameNameWithVariation: op
+       } = pp;
+       const gp = (0, Lp.D)(op),
+         [Zp, Tp] = (0, Up.useState)(null);
+       if ((0, Up.useEffect)((() => {
+           if (!gp) return;
+           let pp = !0;
+           return (0, kp.l)(gp).then((op => {
+             pp && Tp(op)
+           })).catch((pp => {
+             console.error(`Failed to load the page copy for ${gp.name}`, pp)
+           })), () => {
+             pp = !1
+           }
+ ... (79 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L31` → after: `L426-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L426-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L426-L454) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L31)

```diff
-     const oT = [];
+     var cp = gp(1962),
+       Gp = gp(1875),
+       wp = gp(106),
+       Pp = gp(2011),
+       Hp = gp(1446),
+       Yp = gp(38401),
+       xp = gp(2211),
+       Qp = gp(2030),
+       Ep = gp(2023),
+       hp = gp(2123),
+       tp = gp(1972),
+       ep = gp(1840),
+       fp = gp(3023),
+       Kp = gp(4782),
+       Np = gp(804),
+       po = gp(792),
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L33-L34` → after: `L456-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L456-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L456-L478) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L33-L34)

```diff
-     function VT() {
-       for (const TT of oT) TT()
+     function Co(pp) {
+       let {
+         preview: op,
+         isBroken: gp
+       } = pp;
+       const Zp = null === op ? null : (0, Op.f)(op, "small"),
+         Tp = (0, zp.c)(null !== Zp && void 0 !== Zp ? Zp : Op.p);
+       return null === op ? (0, mp.jsx)("div", {
+         className: Cp()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: gp
+         }),
+         children: (0, mp.jsx)(Gp.e, {
+           name: gp ? "triangle-exclamation" : "star"
+         })
+       }) : (0, mp.jsx)("div", {
+         className: Cp()("FeaturedGamesPopupSlotThumbnail", ap.j),
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L38` → after: `L482-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L482-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L482-L588) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L38)

```diff
-       oT.push(TT)
+       let {
+         schematicId: op,
+         gameName: gp
+       } = pp;
+       const {
+         userContext: Zp
+       } = (0, Sp.d)(), zp = (0, jo.d)(), [Op, Dp] = (0, Up.useState)(null), [ap, Bp] = (0, Up.useState)(null), [Ip, lp] = (0, Up.useState)(!1), bp = (0, Up.useCallback)((() => {
+         Bp(null), Pp.d.getFeaturedGames(Zp).then((pp => {
+           zp.current && Dp(pp.slots)
+         })).catch((pp => {
+           console.error("Failed to get featured games", pp), zp.current && Bp("Failed to load featured games")
+         }))
+       }), [Zp, zp]);
+       (0, Up.useEffect)((() => {
+         bp()
+       }), [bp]);
+ ... (91 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L41-L43` → after: `L596-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L596-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L596-L619) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L41-L43)

```diff
-     function mT() {
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return yT || (0, dT.isTextEntry)(TT)
+     function Ro(pp) {
+       let {
+         customLobbies: op,
+         favouriteLobbies: gp,
+         toggleLikeLobby: Zp,
+         showReport: Tp
+       } = pp;
+       const [zp, Op] = (0, Up.useState)(vo);
+       return (0, Up.useEffect)((() => {
+         if (zp >= op.length) return;
+         let pp = !0;
+         return (0, Vo.f)().then((() => {
+           pp && Op(zp + So)
+         })), () => {
+           pp = !1
+         }
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L45-L63` → after: `L621-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L621-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L621-L650) · [Before (L45-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L45-L63)

```diff
-   },
-   11424: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => xT,
-       d: () => rT
-     });
-     var dT = NT(2470);
-     const yT = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       rT = TT => "string" === typeof TT.icon && "" !== TT.icon && "string" === typeof TT.keycode && yT.test(TT.keycode),
-       xT = TT => "Space" === TT ? "_" : dT.j[TT]
-   },
-   40239: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => rT,
-       e: () => xT,
-       h: () => YT
- ... (3 more removed lines; see GitHub link above)
+     var Fo = gp(6721),
+       Ao = gp(6742),
+       yo = gp(6699),
+       so = gp(6324),
+       Jo = gp(6898),
+       Lo = gp(3042),
+       ko = gp(2153);
+     var Mo = gp(11974);
+     var no = gp(399);
+     const Xo = {
+       skyblock: [gp(41027).d]
+     };
+     var mo = gp(776);
+     const Wo = {
+       listedVariations: null,
+       backgroundImage: Op.p,
+ ... (14 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L65-L66` → after: `L652-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L652-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L652-L670) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L65-L66)

```diff
-     function rT() {
-       return dT
+     function co(pp, op) {
+       const gp = ao.h[pp.schematicId];
+       return {
+         listedVariations: [],
+         backgroundImage: (0, Op.f)(pp, "large"),
+         badges: [],
+         category: pp.gameCategory,
+         title: void 0 !== (null === gp || void 0 === gp ? void 0 : gp.title) ? op(gp.title) : pp.name,
+         variationTitle: null,
+         description: void 0 !== (null === gp || void 0 === gp ? void 0 : gp.description) ? op(gp.description) : pp.description,
+         ownerSocialPreviewWithoutLocation: "owner" in pp ? pp.owner : null,
+         ccu: pp.ccu,
+         favourites: pp.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in pp ? pp.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L70-L73` → after: `L674-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L674-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L674-L681) · [Before (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L70-L73)

```diff
-       if (dT === TT) return !1;
-       dT = TT;
-       for (const wT of yT) wT();
-       return !0
+       var op, gp, Zp;
+       return null !== (op = null !== (gp = (0, no.j)() ? function(pp) {
+         for (const [op, gp] of Object.entries(Xo)) {
+           const Zp = [op, ...gp.map((pp => (0, oo.Mb)(op, pp)))];
+           if (Zp.includes(pp)) return Zp
+         }
+         return null
+       }(pp) : null) && void 0 !== gp ? gp : null === (Zp = ao.e[pp]) || void 0 === Zp ? void 0 : Zp.listedVariations) && void 0 !== op ? op : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L76-L123` → after: `L685-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L685-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L685-L693) · [Before (L76-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L76-L123)

```diff
-     function YT(TT) {
-       yT.push(TT)
-     }
-   },
-   40903: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => dT
-     });
-     class dT {
-       constructor(TT) {
-         this.events = TT, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(TT, wT) {
-         if (null === TT) return this.recent.length = 0, void this.endEpisode(wT);
-         if (this.sampleSum += TT, this.sampleCount++, this.recent.push(TT), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, TT), this.episode.sum += TT, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const NT = function(TT) {
- ... (32 more removed lines; see GitHub link above)
+     function Po() {
+       const {
+         gameNameWithVariation: pp
+       } = (0, Qp.x)();
+       if ((0, Up.useEffect)(so.m, []), pp && (0, Np.v)(pp)) return (0, mp.jsx)(Ho, {
+         urlId: pp
+       }, pp);
+       const op = pp && (0, po.l)(pp) ? pp : "firstParty";
+       return (0, mp.jsx)(Yo, {}, op)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L127` → after: `L697-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L697-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L697-L733) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L127)

```diff
-       return TT < 15 ? "<15" : TT < 30 ? "15-30" : TT < 50 ? "30-50" : "50+"
+       let {
+         urlId: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Bp.D)(), {
+         userContext: Zp,
+         isUserContextUpdating: Tp
+       } = (0, Sp.d)(), zp = (0, Up.useMemo)((() => (0, xp.i)(op)), [op]);
+       (0, Up.useMemo)((() => {
+         if (null === zp) return;
+         const pp = Hp.userContextManager.peekCurrentUserContext();
+         (null !== pp ? Pp.d.getGame(pp, zp.schematicId) : Hp.userContextManager.getCurrentUserContext().then((pp => Pp.d.getGame(pp, zp.schematicId)))).catch((pp => {
+           null === (0, Pp.j)(pp) && console.error(`Failed to get the custom game ${zp.schematicId}`, pp), (0, xp.f)(op)
+         }))
+       }), [zp, op]);
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L130-L131` → after: `L736-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L736-L737) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L130-L131)

```diff
-     function rT(TT) {
-       return Math.round(10 * TT) / 10
+     function uo(pp, op) {
+       (0, Ep.navigateToHomePage)(), (0, Mo.f)(pp, op)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L141-L232` → after: `L741-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L741-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L741-L809) · [Before (L141-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L141-L232)

```diff
-       if ("error" === TT.type) {
-         const {
-           error: wT,
-           filename: NT
-         } = TT;
-         return wT instanceof Error && (NT.startsWith(window.location.origin) || NT.startsWith("wasm://"))
-       }
-       const wT = TT.reason;
-       if (wT instanceof Error) {
-         var NT;
-         const TT = `${wT.name}: ${wT.message}`;
-         return !(0, dT.r)(null !== (NT = wT.stack) && void 0 !== NT ? NT : "") && !(0, dT.l)(TT) && !(0, dT.p)(TT)
-       }
-       return "string" === typeof wT && !(0, dT.l)(wT)
-     }
-   },
- ... (76 more removed lines; see GitHub link above)
+       var op, gp, Dp, qp, kp, Mp, np, Xp;
+       let {
+         gameNameWithVariation: cp,
+         knownCustomGame: Hp = null
+       } = pp;
+       const {
+         t: Yp
+       } = (0, Bp.D)();
+       (0, Do.m)();
+       const xp = (0, Do.u)(),
+         {
+           userContext: tp,
+           isUserContextUpdating: Np
+         } = (0, Sp.d)(),
+         Bo = (0, yo.f)(),
+         jo = (0, Ep.useNavigatePreserveSearch)(),
+ ... (53 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L234-L246` → after: `L811-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L811-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L811-L818) · [Before (L234-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L234-L246)

```diff
-         return !1
-       }
-       listen(TT, wT) {
-         this.doc = wT, this.typingTarget = wT.activeElement, this.typing = this.source.isTyping(wT.activeElement), this.pointerLocked = null !== wT.pointerLockElement;
-         const NT = {
-           capture: !0,
-           passive: !0
-         };
-         TT.addEventListener("keydown", (TT => {
-           this.updateTyping(UT(TT)), TT.isComposing || this.typing || this.keyDown(TT.code, TT.altKey || TT.ctrlKey || TT.metaKey)
-         }), NT), TT.addEventListener("keyup", (TT => {
-           this.typing || ("MetaLeft" === TT.code || "MetaRight" === TT.code ? this.releaseAll() : this.keyUp((0, AT.d)(TT.code)))
-         }), NT);
+       }(vo.gameNameWithVariation, xp, Yp)), [Yo, vo.gameNameWithVariation, xp, Yp]), [Eo, ho] = (0, Up.useState)(!1), [to, eo] = (0, Up.useState)(null), [fo, Ko] = (0, Up.useState)((() => Hp ? co(Hp, Yp) : Wo)), No = null !== Qo && void 0 !== Qo ? Qo : fo, [pg] = (0, Up.useState) … [truncated]
+         keepPrevious: !0,
+         decode: !0
+       }), {
+         recentlyPlayedPublicLobbies: gg,
+         recentlyPlayedCustomLobbies: Zg
+       } = (0, Up.useMemo)((() => function(pp, op, gp, Zp) {
+         var Tp;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L248-L276` → after: `L820-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L820-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L820-L833) · [Before (L248-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L248-L276)

```diff
-           if ("pointerdown" === TT.type ? this.pointersDown.set(TT.pointerId, this.source.now()) : "pointerup" === TT.type && this.pointersDown.delete(TT.pointerId), "mouse" === TT.pointerType && TT.isTrusted) {
-             const wT = ("pointerdown" === TT.type || 0 !== this.gameButtons) && this.source.isOnGame(UT(TT));
-             this.setMouseButtons(TT.buttons, TT.altKey || TT.ctrlKey || TT.metaKey, wT)
-           }
-         };
-         TT.addEventListener("pointerdown", dT, NT), TT.addEventListener("pointermove", dT, NT), TT.addEventListener("pointerup", dT, NT), TT.addEventListener("pointercancel", (TT => {
-           this.pointersDown.delete(TT.pointerId)
-         }), NT), TT.addEventListener("focusin", (TT => {
-           this.updateTyping(UT(TT))
-         }), NT), TT.addEventListener("focusout", (TT => {
-           this.updateTyping(TT.relatedTarget)
-         }), NT), TT.addEventListener("blur", (wT => {
-           wT.target === TT && this.releaseAll()
-         }), NT), wT.addEventListener("visibilitychange", (() => {
-           wT.hidden && this.releaseAll()
-         })), wT.addEventListener("pointerlockchange", (() => {
- ... (13 more removed lines; see GitHub link above)
+             const gp = (0, po.t)(pp),
+               Zp = op.find((op => "custom" === op.type ? op.schematicId === gp : op.gameNameWithVariation === pp));
+             return Zp ? [...Zp.recentLobbies] : []
+           },
+           Op = (0, lp.getRecentGameNameWithVariationLobbiesKey)(pp),
+           Dp = null !== (Tp = Ip.j.getItem(Op)) && void 0 !== Tp ? Tp : [],
+           ap = [...zp(pp), ...Dp],
+           Bp = [];
+         for (const Ip of ap)(0, Io.y)(Ip) && !Bp.includes(Ip) && Bp.push(Ip);
+         let bp = ap;
+         if (gp) {
+           const pp = zp("classic_worlds"),
+             op = ap.filter((op => !pp.includes(op)));
+           bp = [...pp, ...op]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L278-L299` → after: `L835-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L835-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L835-L840) · [Before (L278-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L278-L299)

```diff
-       }
-       keyUp(TT) {
-         const wT = this.source.now();
-         this.release(TT, wT) && this.updateActionBits(wT)
-       }
-       setMouseButtons(TT, wT, NT) {
-         const dT = TT ^ this.mouseButtons;
-         if (0 === dT) return;
-         const yT = dT & TT;
-         this.gameButtons = this.gameButtons & ~yT & TT | (NT ? yT : 0), this.mouseButtons = TT, this.mouseShortcut = wT;
-         for (const [rT, xT] of kT) 0 !== (dT & rT) && (0 === (TT & rT) ? this.keyUp((0, AT.d)(xT)) : !this.typing && this.source.isInPlay() && this.keyDown(xT, wT))
-       }
-       reconcile() {
-         const TT = this.playStateChangedAtMs,
-           wT = this.typingTarget;
-         if (this.updateTyping(function(TT) {
- ... (6 more removed lines; see GitHub link above)
+         const jp = [],
+           qp = !1 === Zp ? [] : bp;
+         for (const Ip of qp)(0, Io.y)(Ip) || jp.includes(Ip) || jp.push(Ip);
+         return {
+           recentlyPlayedPublicLobbies: Bp,
+           recentlyPlayedCustomLobbies: jp
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L301-L303` → after: `L842-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L842-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L842-L862) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L301-L303)

```diff
-         for (const [dT, yT] of kT) {
-           const TT = (0, AT.d)(yT);
-           0 !== (this.gameButtons & dT) && 0 === this.held[TT] && this.press(TT, this.mouseShortcut, NT)
+       }(vo.gameNameWithVariation, Bo, No.showWorldsInsteadOfCustomLobbies, No.canCreateCustomLobbies)), [vo.gameNameWithVariation, Bo, No.showWorldsInsteadOfCustomLobbies, No.canCreateCustomLobbies]), [Tg, zg] = (0, Up.useState)(!0), [Og, Dg] = (0, Up.useState)([]), [ag, Bg] = (0 … [truncated]
+         (0, rp.unstable_batchedUpdates)((() => {
+           Ho(pp), Ko((op => ({
+             ...co(pp, Yp),
+             isFavourite: op.isFavourite
+           })))
+         }))
+       }), [Yp]);
+       (0, Up.useEffect)((() => {
+         null === Oo.b.get("gameEntrySource") && (0, Oo.j)("gameInformationPageDirect")
+       }), []);
+       const qg = (0, Up.useRef)(null);
+       (0, Up.useEffect)((() => {
+         const pp = pp => {
+             qg.current = pp.target instanceof Element ? pp.target.closest("a, button") : null
+           },
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L305-L336` → after: `L864-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L864-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L864-L888) · [Before (L305-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L305-L336)

```diff
-         this.updateActionBits(NT)
-       }
-       releaseAll() {
-         this.pointersDown.clear();
-         const TT = this.source.now();
-         let wT = !1;
-         for (let NT = 0; this.heldCount > 0 && NT < this.held.length; NT++) wT = this.release(NT, TT) || wT;
-         this.mouseButtons = 0, this.gameButtons = 0, wT && this.updateActionBits(TT)
-       }
-       press(TT, wT, NT) {
-         const dT = this.source.isInPlay(),
-           yT = dT ? this.getKeyTable() : null,
-           rT = null === yT || wT || 1 === yT.bound[TT],
-           xT = null !== yT && 0 !== yT.actionBits[TT];
-         return this.held[TT] = 1 + (rT ? 1 : 0) + (dT ? 2 : 0) + (xT ? 4 : 0), this.heldCount++, this.emit(TT, !0, rT, dT, xT, NT), xT
-       }
- ... (16 more removed lines; see GitHub link above)
+       }), []), (0, Rp.c)("Enter", (pp => {
+         const op = pp.target instanceof Element ? pp.target : null;
+         if (pp.defaultPrevented || null !== op && void 0 !== op && op.closest("input, textarea, select")) return;
+         const gp = null === op || void 0 === op ? void 0 : op.closest("a, button");
+         gp && gp !== qg.current || (pp.preventDefault(), Ag())
+       })), (0, Fp.e)(Ep.navigateToHomePage);
+       const Cg = gg.length > 0 || Zg.length > 0,
+         ig = gg[0],
+         Ug = So.asksLeader || !No.useRejoinLastLobbyButton || 0 === gg.length,
+         rg = Yo && null === No.ownerSocialPreviewWithoutLocation,
+         dg = tp.getPlayerName() === (null === Po || void 0 === Po || null === (op = Po.owner) || void 0 === op ? void 0 : op.name),
+         Vg = null !== (gp = null === (Dp = No.badges.find((pp => "event" === pp.type))) || void 0 === Dp ? void 0 : Dp.event) && void 0 !== gp ? gp : null,
+         vg = Ug ? jp.m : jp.d,
+         Sg = function(pp, op, gp, Zp) {
+           const Tp = void 0 === op || gp ? null : Zp("homePage:rejoinLobbyNumber", {
+             number: op
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L339-L341` → after: `L936-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L936-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L936-L965) · [Before (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L339-L341)

```diff
-         if (wT !== this.actionBits) {
-           this.actionBits = wT, this.lastRecordMs = Math.max(this.lastRecordMs, TT);
-           for (const NT of this.actionsListeners) NT(wT, TT)
+       }), [Yo, Np, vo.gameNameWithVariation, jg, tp]), (0, Up.useEffect)((() => {
+         null !== to && uo(Yp, to.ownGame)
+       }), [to, Yp]);
+       const Fg = !Yo && null === Qo;
+ 
+       function Ag(pp) {
+         (0, Lo.m)(vo.gameNameWithVariation, null !== pp && void 0 !== pp ? pp : null, "game_page", void 0 !== pp) || function(pp) {
+           (0, Jo.g)();
+           const op = void 0 === pp ? (0, zo.e)() : null;
+           jo(null !== op && void 0 !== op ? op : (0, Vp.c)(vo.gameNameWithVariation, pp))
+         }(pp)
+       }(0, Up.useEffect)((() => {
+         Fg && (0, Ep.navigateToHomePage)()
+       }), [Fg]), (0, Up.useEffect)((() => {
+         if (!1 === No.canCreateCustomLobbies) return;
+         let pp = !0;
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L343-L361` → after: `L967-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L967-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L967-L975) · [Before (L343-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L343-L361)

```diff
-       }
-       getKeyTable() {
-         return this.keyTable ??= function(TT, wT) {
-           const NT = new Uint8Array(AT.c.length),
-             dT = new Uint16Array(AT.c.length);
-           NT[0] = 1;
-           for (const yT of uT) NT[(0, AT.d)(yT)] = 1;
-           for (const [yT, rT] of Object.entries(TT)) {
-             if (wT.has(yT)) continue;
-             const TT = fT[yT],
-               xT = void 0 === TT ? 0 : (0, AT.g)(TT);
-             for (const wT of rT) {
-               const TT = (0, AT.d)(wT);
-               NT[TT] = 1, 0 !== TT && (dT[TT] |= xT)
-             }
-           }
- ... (3 more removed lines; see GitHub link above)
+       }), [Np, vo, Ig, No.showWorldsInsteadOfCustomLobbies, No.canCreateCustomLobbies, tp]);
+       const yg = (0, Up.useCallback)((async pp => {
+           try {
+             if (!ag) return;
+             ag.includes(pp) ? (Pp.d.unfavouriteLobby(tp, pp), Bg(ag.filter((op => op !== pp)))) : (Pp.d.favouriteLobby(tp, pp).catch((pp => {
+               console.error("Failed to favourite lobby", pp)
+             })), Bg([...ag, pp]))
+           } catch (op) {
+             console.error("Failed to like lobby", op)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L363-L375` → after: `L977-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L977-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L977-L1386) · [Before (L363-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L363-L375)

```diff
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(TT) {
-         this.typingTarget = TT, this.setTyping(this.source.isTyping(TT))
-       }
-       setTyping(TT) {
-         TT && !this.typing ? (this.typing = !0, this.releaseAll()) : !TT && this.typing && this.playStateChanged(), this.typing = TT
-       }
-       emit(TT, wT, NT, dT, yT, rT) {
-         const xT = AT.c[TT];
-         this.lastRecordMs = Math.max(this.lastRecordMs, rT);
-         for (const YT of this.keyListeners) YT(xT, wT, NT, dT, yT, rT)
-       }
+         }), [tp, ag]),
+         sg = (null === Po || void 0 === Po ? void 0 : Po.schematicId) === (0, po.t)(Vo.gameNameWithVariation) ? Po : null,
+         Jg = sg && (0, Lp.G)(Vo.gameNameWithVariation, (pp => Yp(pp)), sg);
+       (0, hp.f)(sg && (0, Lp.y)(Vo.gameNameWithVariation, sg));
+       const Lg = wp.featureFlags.canUseCustomLobbies && !0 === No.canCreateCustomLobbies;
+       (0, Up.useEffect)((() => {
+         Lg && (0, fp.i)()
+       }), [Lg]);
+       const kg = (0, mp.jsx)("div", {
+         className: "GameInformationPageContentAnchor",
+         children: (0, mp.jsx)(Wp, {
+           gameNameWithVariation: vo.gameNameWithVariation
+         })
+       });
+       return (0, mp.jsx)(mp.Fragment, {
+         children: (0, mp.jsxs)("article", {
+ ... (394 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L379-L407` → after: `L1390-L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1390-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1390-L1406) · [Before (L379-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L379-L407)

```diff
-       var wT;
-       return null !== (wT = TT.composedPath()[0]) && void 0 !== wT ? wT : TT.target
-     }
- 
-     function lT(TT, wT) {
-       return TT.push(wT), () => {
-         const NT = TT.indexOf(wT); - 1 !== NT && TT.splice(NT, 1)
-       }
-     }
-     const bT = "replayInput",
-       gT = new Set([...FT.F, ...FT.j].filter((TT => "replayViewerOpen" !== TT && "toggleFreeCam" !== TT)));
-     let eT = null;
- 
-     function LT() {
-       var TT;
-       return (null !== (TT = yT.b.get("customButtons")) && void 0 !== TT ? TT : []).filter(VT.d).map((TT => TT.keycode))
- ... (13 more removed lines; see GitHub link above)
+       let {
+         variation: op,
+         isSelected: gp,
+         children: Tp
+       } = pp;
+       const Bp = ao.e[op],
+         lp = (0, Op.k)(op, (0, Op.o)(Bp)),
+         bp = (0, zp.c)(lp),
+         jp = (0, Dp.f)([(0, Op.h)(op, (0, Op.e)(Bp))]);
+       return (0, mp.jsxs)(Zp.b, {
+         as: Ep.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, Lp.y)(op),
+         replace: !0,
+         className: Cp()("GameInformationVariation", ap.j, {
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L409-L411` → after: `L1408-L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1408-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1408-L1411) · [Before (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L409-L411)

```diff
-         ignoredActions: gT,
-         onBindingsChanged: TT => {
-           xT.h.subscribe("customBindingsChanged", TT), yT.b.subscribe("customButtons", TT), yT.b.subscribeReset(TT), (0, GT.g)(TT)
+         onClick: pp => {
+           if (!(0, tp.e)(pp)) return;
+           const gp = (0, dp.h)(op);
+           Ip.j.setItem(gp, op)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L413-L418` → after: `L1413-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1413-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1413-L1423) · [Before (L413-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L413-L418)

```diff
-         onPlayStateChanged: TT => {
-           (0, oT.l)(TT), (0, rT.h)(TT), (0, YT.I)(TT), xT.h.subscribe("appManagerUpdated|gameState", TT)
-         },
-         isOnGame: TT => TT instanceof Element && (0, hT.n)(TT) && !(0, mT.j)(TT),
-         now: ST.e
-       }), eT.listen(window, document)), eT
+         onMouseEnter: jp.start,
+         onMouseLeave: jp.cancel,
+         onFocus: jp.start,
+         onBlur: jp.cancel,
+         style: null !== bp.src ? {
+           "--variation-art": `url(${bp.src})`
+         } : void 0,
+         children: [(0, mp.jsx)(ap.c, {
+           image: bp
+         }), Tp]
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L421` → after: `L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1426) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L421)

```diff
-   40319: (TT, wT, NT) => {
+   9112: (pp, op, gp) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L423-L428` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1428) · [Before (L423-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L423-L428)

```diff
-       d: () => xT,
-       f: () => FT,
-       i: () => yT,
-       j: () => YT,
-       k: () => oT,
-       n: () => mT
+       c: () => dp
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L430-L433` → after: `L1430-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1430-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1430-L1441) · [Before (L430-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L430-L433)

```diff
-     var dT = NT(40322);
-     const yT = "data-camera-fade",
-       rT = "data-catches-game-presses",
-       xT = "data-camera-fade-layer";
+     var Zp = gp(64),
+       Tp = gp(1954),
+       zp = gp(2011),
+       Op = gp(2958),
+       Dp = gp(1437),
+       ap = gp(1962),
+       Bp = gp(1847),
+       Ip = gp(1875),
+       lp = gp(1396),
+       bp = gp.n(lp),
+       jp = gp(9105),
+       qp = gp(1620);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L436` → after: `L1444-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1444-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1444-L1485) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L436)

```diff
-       return TT instanceof Element && TT.hasAttribute(rT)
+       let {
+         info: op,
+         className: gp
+       } = pp;
+       const {
+         statusText: Zp,
+         rowText: Tp
+       } = (0, jp.g)();
+       return (0, qp.jsxs)("div", {
+         className: bp()("GameApprovalInfoDetails", gp),
+         children: [(0, qp.jsxs)("div", {
+           className: bp()("GameApprovalInfoSummary", op.overallPassed ? "Passed" : "Failed"),
+           children: [(0, qp.jsx)(Ip.e, {
+             name: op.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, qp.jsx)("span", {
+             children: Zp(op.status)
+ ... (26 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L438` → after: `L1487-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1487-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1487-L1489) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L438)

```diff
-     let GT = null;
+     var ip = gp(1521),
+       Up = gp(1840),
+       rp = gp(1655);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L441-L449` → after: `L1492-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1492-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1492-L1499) · [Before (L441-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L441-L449)

```diff
-       GT = TT
-     }
- 
-     function VT() {
-       const TT = document.createElement("div"),
-         {
-           style: wT
-         } = TT;
-       return wT.position = "absolute", wT.left = "0", wT.right = "0", wT.pointerEvents = "none", TT
+       Up.NotificationProvider.showCustomPopup({
+         body: () => (0, qp.jsx)(Vp, {
+           ...pp
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L453-L454` → after: `L1503-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1503-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1503-L1593) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L453-L454)

```diff
-       const wT = VT();
-       return wT.style[TT] = "0", wT.style.height = 100 * dT.b + "%", wT.style.background = "#000000", wT.style.pointerEvents = "auto", mT(wT), wT
+       let {
+         schematicId: op,
+         canOverride: gp,
+         onApprovalChanged: lp
+       } = pp;
+       const {
+         t: bp
+       } = (0, ip.D)(), {
+         userContext: jp
+       } = (0, Dp.d)(), Up = (0, Op.d)(), [dp, Vp] = (0, Zp.useState)(null), [vp, Sp] = (0, Zp.useState)(null), [Rp, Fp] = (0, Zp.useState)(!1), Ap = (0, Zp.useCallback)((() => {
+         Sp(null), zp.d.getGameApprovalInfo(jp, op).then((pp => {
+           Up.current && Vp(pp)
+         })).catch((pp => {
+           console.error("Failed to get game approval info", pp), Up.current && Sp(bp("studio:approvalLoadFailed"))
+         }))
+       }), [jp, op, Up, bp]);
+ ... (75 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L457-L464` → after: `L1612-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1612-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1612-L1670) · [Before (L457-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L457-L464)

```diff
-     function mT(TT) {
-       TT.setAttribute(rT, "");
-       const wT = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       TT.addEventListener("mousedown", BT), TT.addEventListener("contextmenu", WT);
-       for (const NT of wT) TT.addEventListener(NT, WT);
-       return () => {
-         TT.removeAttribute(rT), TT.removeEventListener("mousedown", BT), TT.removeEventListener("contextmenu", WT);
-         for (const NT of wT) TT.removeEventListener(NT, WT)
+     function Op() {
+       const {
+         t: pp,
+         selectedLanguage: op
+       } = (0, Tp.D)();
+       return {
+         statusText: op => pp(zp[op]),
+         rowText: gp => {
+           const zp = (pp, gp) => (0, Zp.bb)((0, Tp.o)(op.code, pp), 0, gp),
+             Op = (op, gp) => null === gp ? op : pp("studio:approvalWithMinDays", {
+               value: op,
+               days: gp
+             });
+           switch (gp.kind) {
+             case "ownerAccountAge": {
+               const op = gp.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+ ... (43 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L469-L535` → after: `L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1675) · [Before (L469-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L469-L535)

```diff
-       TT.preventDefault(), TT.stopPropagation()
-     }
- 
-     function BT(TT) {
-       WT(TT);
-       const wT = document.activeElement;
-       wT instanceof HTMLElement && wT !== document.body && wT.blur()
-     }
-     class FT {
-       constructor(TT) {
-         this.getContainer = TT, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(TT, wT) {
-         var NT;
-         if (!this.elements && wT <= 0) return;
-         const {
- ... (51 more removed lines; see GitHub link above)
+       return null === pp.manualOverride && pp.rows.some((pp => "reportHold" === pp.kind && !pp.passed))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L538` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1678) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L538)

```diff
-   40322: (TT, wT, NT) => {
+   38401: (pp, op, gp) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L540-L541` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1680) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L540-L541)

```diff
-       b: () => dT,
-       d: () => yT
+       b: () => zp
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L543-L544` → after: `L1682-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1682-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1682-L1695) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L543-L544)

```diff
-     const dT = .12,
-       yT = 1 - 2 * dT
+     var Zp = gp(64),
+       Tp = gp(6194);
+ 
+     function zp() {
+       const [pp, op] = (0, Zp.useState)(!1);
+       return (0, Zp.useLayoutEffect)((() => {
+         let pp = !0;
+         return (0, Tp.f)().then((() => {
+           pp && op(!0)
+         })), () => {
+           pp = !1
+         }
+       }), []), pp
+     }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L546` → after: `L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1697) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L546)

```diff
-   40890: (TT, wT, NT) => {
+   11974: (pp, op, gp) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L548-L550` → after: `L1699-L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1699-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1699-L1700) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L548-L550)

```diff
-       c: () => xT,
-       e: () => YT,
-       g: () => GT
+       d: () => ip,
+       f: () => Up
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L552-L553` → after: `L1702-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1702-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1702-L1714) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L552-L553)

```diff
-     const dT = new Map,
-       yT = [];
+     var Zp = gp(762),
+       Tp = gp(937),
+       zp = gp(792),
+       Op = gp(1362),
+       Dp = gp(421),
+       ap = gp(2611),
+       Bp = gp(3048),
+       Ip = gp(2011),
+       lp = gp(1840),
+       bp = gp(1446),
+       jp = gp(11970),
+       qp = gp(2023),
+       Cp = gp(2050);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L555-L556` → after: `L1716-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1716-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1716-L1747) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L555-L556)

```diff
-     function rT() {
-       for (const TT of yT) TT()
+     function ip(pp, op) {
+       const gp = !0 === op.debugResult.gameRefused,
+         zp = gp || op.code === Zp.o.REQUEST_TO_MATCHMAKING ? (0, jp.o)(op.message) : null;
+       if (null !== zp) return vp(pp, pp((0, jp.t)(zp)), pp(jp.q[zp])), !0;
+       if (gp) return async function(pp) {
+         const {
+           gameNameWithVariation: op,
+           lobbyName: gp,
+           shownLobbyName: Zp
+         } = ap.gameBridge.latest("connectedGame"), Tp = "classic" === op && (0, Dp.u)(gp) ? Zp : await (0, Bp.e)(pp, op, gp);
+         return "" !== Tp ? pp("general:cantJoinGame", {
+           game: Tp
+         }) : pp("general:cantJoinThisGame")
+       }(pp).then((gp => {
+         vp(pp, gp, op.message)
+       })), !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L559-L564` → after: `L1750-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1750-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1750-L1753) · [Before (L559-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L559-L564)

```diff
-     function xT(TT) {
-       var wT;
-       return dT.set(TT, (null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : 0) + 1), rT(), () => {
-         const wT = dT.get(TT) - 1;
-         0 === wT ? dT.delete(TT) : dT.set(TT, wT), rT()
-       }
+     function Up(pp, op) {
+       !0 !== (null === op || void 0 === op ? void 0 : op.takenDown) ? vp(pp, pp("general:cantJoinThisGame"), Tp.d.customGameTakenDown.text) : dp(pp, "lock", pp("studio:gameTakenDownTitle", {
+         game: op.name
+       }), pp("studio:viewInStudio"), op.schematicId)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L568` → after: `L1757-L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1757-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1757-L1772) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L568)

```diff
-       return [...dT.keys()]
+       return (0, zp.t)(ap.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function dp(pp, op, gp, Zp, Tp) {
+       !0 === await lp.NotificationProvider.showPromptPopup({
+         icon: op,
+         title: gp,
+         confirmText: Zp,
+         cancelText: pp("general:cancel")
+       }).getResult() && (0, qp.navigatePreserveSearch)((0, Cp.q)((0, Op.c)(Tp), "manage"))
+     }
+     async function Vp(pp) {
+       try {
+         return await Ip.d.getGame(await bp.userContextManager.getCurrentUserContext(), pp, !0)
+       } catch (op) {
+         return (0, Ip.f)(op) || console.error(`Failed to get game ${pp}`, op), null
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L571-L572` → after: `L1775-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1775-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1775-L1782) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L571-L572)

```diff
-     function GT(TT) {
-       yT.push(TT)
+     function vp(pp, op, gp) {
+       lp.NotificationProvider.showPromptPopup({
+         icon: "lock",
+         title: op,
+         subtitle: gp,
+         confirmText: pp("general:ok"),
+         cancelText: ""
+       })
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L575` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1785) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L575)

```diff
-   40894: (TT, wT, NT) => {
+   11970: (pp, op, gp) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L578` → after: `L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1788) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L578)

```diff
-       i: () => YT,
+       g: () => ap,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L580` → after: `L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1790) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L580)

```diff
-       n: () => oT,
+       m: () => Ip,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L582-L583` → after: `L1792-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1792-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1792-L1793) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L582-L583)

```diff
-       p: () => VT,
-       r: () => GT
+       q: () => jp,
+       t: () => bp
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L585-L587` → after: `L1795-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1795-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1795-L1796) · [Before (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L585-L587)

```diff
-     let dT = null,
-       yT = null,
-       rT = null;
+     var Zp = gp(937),
+       Tp = gp(6752);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L590-L594` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1799) · [Before (L590-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L590-L594)

```diff
-       dT = TT
-     }
- 
-     function YT() {
-       return dT
+       return Op(pp) === Zp.d.gameOrPluginOnPlayerAuthRejected.code
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L598-L602` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1803) · [Before (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L598-L602)

```diff
-       yT = TT
-     }
- 
-     function oT() {
-       return yT
+       return "object" === typeof pp && null !== pp ? pp.code : void 0
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L606` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1808) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L606)

```diff
-       rT = TT
+       return "refused" === (null === pp || void 0 === pp ? void 0 : pp.at) && Dp.has(pp.code)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L610` → after: `L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1813) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L610)

```diff
-       return rT
+       return Bp++, 1 === Bp ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L613-L615` → after: `L1816-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1816-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1816-L1818) · [Before (L613-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L613-L615)

```diff
-     function mT() {
-       var TT, wT;
-       return !0 === (null === (TT = yT) || void 0 === TT || null === (wT = TT.currentViewer) || void 0 === wT ? void 0 : wT.inPlayback)
+     function lp(pp) {
+       var op;
+       return null !== (op = Object.keys(Tp.e).find((op => Tp.e[op] === pp))) && void 0 !== op ? op : null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L633` → after: `L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1822) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L633)

```diff
-       return void 0 === TT ? -1 : yT.indexOf(TT)
+       return "notWhitelisted" === pp ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L635-L637` → after: `L1824-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1824-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1824-L1828) · [Before (L635-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L635-L637)

```diff
- 
-     function GT(TT, wT) {
-       return YT(wT) > YT(TT) ? wT : TT
+     const jp = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L640` → after: `L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1831) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L640)

```diff
-   8892: (TT, wT, NT) => {
+   41027: (pp, op, gp) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L644-L645` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1834) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L644-L645)

```diff
-       f: () => YT,
-       g: () => oT
+       h: () => Zp
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L647-L669` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/159.js#L1836-L1837) · [Before (L647-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/159.js#L647-L669)

```diff
-     const dT = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((TT => `Key${TT}`)), ...Array.from({
-         length: 10
-       }, ((TT, wT) => `Digit${wT}`)), ...Array.from({
-         length: 12
-       }, ((TT, wT) => `F${wT+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((TT, wT) => `Numpad${wT}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       yT = new Map(dT.map(((TT, wT) => [TT, wT])));
- 
-     function rT(TT) {
-       var wT;
-       return null !== (wT = yT.get(TT)) && void 0 !== wT ? wT : 0
-     }
-     const xT = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
- 
-     function YT(TT) {
- ... (7 more removed lines; see GitHub link above)
+     const Zp = "skyblockSkills",
+       Tp = "skills_test_gym"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/160.js#L4-L46) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   8925: (TT, wT, NT) => {
+   37774: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => ap,
+       g: () => bp,
+       i: () => Ip,
+       k: () => Dp,
+       l: () => lp,
+       n: () => Op
+     });
+     var Zp = gp(2348);
+     let Tp = !1;
+     const zp = [];
+ 
+     function Op(pp) {
+       if (pp !== Tp) {
+         Tp = pp;
+ ... (27 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L9-L24` → after: `L84-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L84-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/160.js#L84-L115) · [Before (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/160.js#L9-L24)

```diff
-     var dT = NT(4709),
-       yT = NT(3867),
-       rT = NT(4861),
-       xT = NT(1513);
- 
-     function YT(TT) {
-       let {
-         item: wT
-       } = TT;
-       if ("giftVoucher" === wT.kind) {
-         const TT = (0, dT.d)(wT.pack);
-         return null === TT ? null : (0, xT.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: TT,
-           alt: "",
-           draggable: !1
+     class Zp {
+       constructor(pp) {
+         this.events = pp, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(pp, op) {
+         if (null === pp) return this.recent.length = 0, void this.endEpisode(op);
+         if (this.sampleSum += pp, this.sampleCount++, this.recent.push(pp), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, pp), this.episode.sum += pp, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const gp = function(pp) {
+           let op = 0;
+           for (const gp of pp) op += gp;
+           return op / pp.length
+         }(this.recent);
+         this.minWindowAvg = null === this.minWindowAvg ? gp : Math.min(this.minWindowAvg, gp), null === this.episode && gp < 20 ? (this.episode = {
+           startedAtMs: op - 5e3,
+           minFps: Math.min(...this.recent),
+           sum: 5 * gp,
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L27-L38` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L118-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/160.js#L118-L121) · [Before (L27-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/160.js#L27-L38)

```diff
-       const NT = function(TT) {
-         switch (TT.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: TT.multiplier
-             };
-           case "gameGold":
-             return {
-               kind: "gameCurrency", currency: TT.currency, amount: TT.amount
-             };
-           default:
-             return null
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: Tp(this.minWindowAvg),
+           fps_avg_bucket: Tp(this.sampleSum / this.sampleCount)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L40-L43` → after: `L123-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L123-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/160.js#L123-L380) · [Before (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/160.js#L40-L43)

```diff
-       }(wT);
-       return null === NT ? null : (0, xT.jsx)(rT.d, {
-         reward: NT
-       })
+       }
+     }
+ 
+     function Tp(pp) {
+       return pp < 15 ? "<15" : pp < 30 ? "15-30" : pp < 50 ? "30-50" : "50+"
+     }
+ 
+     function zp(pp) {
+       return Math.round(10 * pp) / 10
+     }
+   },
+   41869: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Tp
+     });
+     var Zp = gp(1722);
+ ... (242 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L47-L486` → after: `L384-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L384-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/160.js#L384-L577) · [Before (L47-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/160.js#L47-L486)

```diff
-       switch (TT.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, yT.e)(TT.pack), detail: wT("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: wT("metaInventory:xpBoostTitle", {
-               multiplier: TT.multiplier
-             }), detail: wT("metaInventory:xpBoostDetail", {
-               minutes: TT.minutes
-             })
-           };
-         case "gameGold":
-           return {
-             title: wT(`metaInventory:goldTitle_${TT.currency}`, {
- ... (424 more removed lines; see GitHub link above)
+       return pp.push(op), () => {
+         const gp = pp.indexOf(op); - 1 !== gp && pp.splice(gp, 1)
+       }
+     }
+     const sp = "replayInput",
+       Jp = new Set([...Cp.E, ...Cp.j].filter((pp => "replayViewerOpen" !== pp && "toggleFreeCam" !== pp)));
+     let Lp = null;
+ 
+     function kp() {
+       var pp;
+       return (null !== (pp = Tp.d.get("customButtons")) && void 0 !== pp ? pp : []).filter(Ip.d).map((pp => pp.keycode))
+     }
+ 
+     function Mp() {
+       return null === Lp && "0" !== String(ip.j.getItem(sp)) && (Lp = new Fp({
+         isInPlay: () => "inGame" === Zp.b.get("gameState") && !(0, Dp.r)() && !(0, zp.e)() && ! function() {
+ ... (178 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L488-L559` → after: `L579-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L579-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/160.js#L579-L669) · [Before (L488-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/160.js#L488-L559)

```diff
-       h: () => GT
-     });
-     var dT = NT(78),
-       yT = NT(425),
-       rT = NT(26),
-       xT = NT(1720),
-       YT = NT(4991);
- 
-     function GT() {
-       const {
-         openEverythingMenuName: TT
-       } = (0, rT.i)(["openEverythingMenuName"]), wT = function() {
-         const [TT, wT] = (0, dT.useState)((() => xT.NotificationProvider.hasPopup()));
-         return (0, dT.useEffect)((() => {
-           const TT = () => {
-             wT(xT.NotificationProvider.hasPopup())
- ... (56 more removed lines; see GitHub link above)
+       e: () => lp,
+       h: () => Bp,
+       j: () => Op,
+       k: () => Ip,
+       o: () => ap
+     });
+     let Zp = null,
+       Tp = null,
+       zp = null;
+ 
+     function Op(pp) {
+       Zp = pp
+     }
+ 
+     function Dp() {
+       return Zp
+ ... (75 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   8925: (TT, wT, NT) => {
+   9174: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L7)

```diff
-       b: () => YT,
-       c: () => GT
+       c: () => Dp,
+       d: () => ap
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L9-L12) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L9-L12)

```diff
-     var dT = NT(4709),
-       yT = NT(3867),
-       rT = NT(4861),
-       xT = NT(1513);
+     var Zp = gp(4861),
+       Tp = gp(4031),
+       zp = gp(5030),
+       Op = gp(1620);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L19)

```diff
-         const TT = (0, dT.d)(wT.pack);
+         const pp = (0, Zp.e)(op.pack);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L41)

```diff
-       return null === NT ? null : (0, xT.jsx)(rT.d, {
+       return null === gp ? null : (0, Op.jsx)(zp.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L50)

```diff
-             title: (0, yT.e)(TT.pack), detail: wT("metaInventory:voucherDetail")
+             title: (0, Tp.k)(pp.pack), detail: op("metaInventory:voucherDetail")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L62)

```diff
-             title: wT(`metaInventory:goldTitle_${TT.currency}`, {
+             title: op(`metaInventory:goldTitle_${pp.currency}`, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L64)

```diff
-             }), detail: wT(`metaInventory:goldArrives_${TT.currency}`)
+             }), detail: op(`metaInventory:goldArrives_${pp.currency}`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L69-L103` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L69) · [Before (L69-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L69-L103)

```diff
-   8936: (TT, wT, NT) => {
-     function dT(TT) {
-       switch (TT.kind) {
-         case "giftVoucher":
-           return `voucher:${TT.pack}`;
-         case "xpBoost":
-           return `boost:${TT.multiplier}:${TT.minutes}`;
-         case "gameGold":
-           return `gold:${TT.currency}:${TT.amount}`
-       }
-     }
- 
-     function yT(TT) {
-       const wT = new Map;
-       for (const yT of TT) {
-         var NT;
- ... (19 more removed lines; see GitHub link above)
+   9158: (pp, op, gp) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L107-L139` → after: `L73-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L73-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L73-L96) · [Before (L107-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L107-L139)

```diff
-     var dT = NT(78),
-       yT = NT(1901),
-       rT = NT(433),
-       xT = NT(753),
-       YT = NT(2003),
-       GT = NT(1492),
-       oT = NT(1926),
-       VT = NT(1876),
-       hT = NT(5150);
-     const mT = {
-       retries: 2,
-       minTimeout: 2e3
-     };
-     var WT = NT(1332),
-       BT = NT(1995),
-       FT = NT(1337),
- ... (17 more removed lines; see GitHub link above)
+     gp(9166);
+     var Zp = gp(64),
+       Tp = gp(2030),
+       zp = gp(804),
+       Op = gp(2611),
+       Dp = gp(9170),
+       ap = gp(1521),
+       Bp = gp(2167),
+       Ip = gp(1875),
+       lp = gp(1962),
+       bp = gp(2023),
+       jp = gp(1954),
+       qp = gp(6689),
+       Cp = gp(1437),
+       ip = gp(6398),
+       Up = gp(1597),
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L143-L146` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L100-L101) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L143-L146)

```diff
-         icon: wT,
-         label: NT,
-         value: dT,
-         tone: yT
+         item: op,
+         close: gp
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L148-L250` → after: `L103-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L103-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L103-L117) · [Before (L148-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L148-L250)

```diff
-       return (0, iT.jsxs)(ET.d, {
-         level: 3,
-         className: `PlayerProfileStat PlayerProfileStat--${yT}`,
-         children: [(0, iT.jsx)(LT.d, {
-           name: wT,
-           className: "PlayerProfileStatIcon"
-         }), (0, iT.jsxs)("div", {
-           className: "PlayerProfileStatText",
-           children: [(0, iT.jsx)("div", {
-             className: "PlayerProfileStatLabel SmallTextLight",
-             children: NT
-           }), (0, iT.jsx)("div", {
-             className: "PlayerProfileStatValue",
-             children: dT
-           })]
-         })]
- ... (87 more removed lines; see GitHub link above)
+       const {
+         t: Tp
+       } = (0, ap.D)(), {
+         userContext: zp
+       } = (0, Cp.d)(), {
+         friends: Op
+       } = (0, rp.m)(), Dp = (0, Zp.useMemo)((() => (0, rp.h)(Op).slice(0, 5)), [Op]), [lp, bp] = (0, Zp.useState)(""), [qp, ip] = (0, Zp.useState)(null), [dp, yp] = (0, Zp.useState)(null), sp = (0, Zp.useRef)(null), Jp = async pp => {
+         const Zp = pp.trim();
+         if ("" === Zp || null !== qp) return;
+         ip(Zp), yp(null);
+         const Op = await (0, Fp.e)(zp, op.id, Zp);
+         if (ip(null), "gifted" === Op) return Bp.i.showMessage({
+           translationKey: "metaInventory:gifted",
+           params: {
+             name: Zp
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L252-L256` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L119-L129) · [Before (L252-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L252-L256)

```diff
-         }), [tT, CT, RT]);
-         const QT = (0, dT.useCallback)(((TT, wT) => {
-             UT(null === TT ? null : {
-               refusal: TT,
-               day: wT
+         }), void gp();
+         yp(Tp(`metaInventory:giftError_${Op}`))
+       };
+       return (0, Ap.jsxs)("div", {
+         className: "PromptGenericPopup MetaInventoryGiftPopup",
+         children: [(0, Ap.jsxs)("div", {
+           className: "MetaInventoryGiftPopupHead",
+           children: [(0, Ap.jsx)("div", {
+             className: "MetaInventoryItemArt",
+             children: (0, Ap.jsx)(Rp.c, {
+               item: op
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L258-L316` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L131) · [Before (L258-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L258-L316)

```diff
-           }), []),
-           [HT, Tw] = (0, dT.useState)(null),
-           ww = null === XT || null === OT || XT.day !== OT && "dayChanged" !== XT.refusal || "inGame" === XT.refusal && null === tT ? null : XT.refusal,
-           Nw = (0, jT.t)(bT),
-           {
-             weeks: dw,
-             daysPlayed: yw,
-             streak: rw
-           } = (0, dT.useMemo)((() => {
-             const {
-               first: TT,
-               last: wT
-             } = (0, jT.i)(MT, bT);
-             let NT = 0;
-             for (const dT of lT) dT >= TT && dT <= wT && !LT.has(dT) && NT++;
-             return {
- ... (43 more removed lines; see GitHub link above)
+           }), (0, Ap.jsxs)("div", {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L318-L319` → after: `L133-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L133-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L133-L136) · [Before (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L318-L319)

```diff
-               className: "PlayerProfilePlayGraphTitle SmallTextBold",
-               children: AT("homePage:profileDaysPlayed")
+               className: "PromptGenericPopupTitle SmallTextBold",
+               children: Tp("metaInventory:giftTitle", {
+                 name: (0, Vp.k)(op.pack)
+               })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L321-L322` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L138-L139) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L321-L322)

```diff
-               className: "PlayerProfilePlayGraphHidden",
-               children: AT("homePage:profileDaysPlayedHidden")
+               className: "MetaInventoryItemDetail",
+               children: Tp("metaInventory:giftFree")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L425-L490` → after: `L142-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L142-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L142-L184) · [Before (L425-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L425-L490)

```diff
-         })
-       })),
-       OT = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
- ... (50 more removed lines; see GitHub link above)
+         }), Dp.map((pp => pp.isError ? null : (0, Ap.jsx)(vp.i, {
+           playerSocialPreview: pp,
+           isFriend: !0,
+           hideFriendBadge: !0,
+           opensProfileCard: !1,
+           children: (0, Ap.jsx)(jp.d, {
+             disabled: null !== qp,
+             loading: qp === pp.name,
+             onClick: () => {
+               Jp(pp.name)
+             },
+             children: Tp("metaInventory:gift")
+           })
+         }, pp.name))), (0, Ap.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, Ap.jsx)(Sp.b, {
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L492-L498` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L186) · [Before (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L492-L498)

```diff
-     var HT = NT(1720),
-       Tw = NT(4696);
-     const ww = {
-       rare: "PlayerProfileTagRare",
-       epic: "PlayerProfileTagEpic",
-       legendary: "PlayerProfileTagLegendary"
-     };
+     var sp = gp(4981);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L500-L516` → after: `L188-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L188-L196) · [Before (L500-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L500-L516)

```diff
-     function Nw() {
-       const {
-         t: TT,
-         selectedLanguage: wT
-       } = (0, ST.G)(), NT = (0, dT.useMemo)((() => new Intl.DateTimeFormat(wT.code, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })), [wT.code]);
-       return wT => {
-         const {
-           month: dT
-         } = ZT(wT);
-         return TT(tT(wT).nameKey, {
-           month: NT.format(QT(dT))
-         })
- ... (1 more removed lines; see GitHub link above)
+     function Jp(pp, op, gp) {
+       if (null === pp.expiresAt) return op("metaInventory:noExpiry");
+       if (pp.expiresAt <= gp) return op("metaInventory:expired");
+       const Zp = (0, sp.c)(Math.ceil((pp.expiresAt - gp) / 6e4));
+       return "blockPass" === pp.source ? op("metaInventory:expiresWithSeason", {
+         time: Zp
+       }) : op("metaInventory:expiresIn", {
+         time: Zp
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L522` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L203-L205) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L522)

```diff
-         profileTags: NT
+         item: op,
+         busy: gp,
+         onAct: Zp
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L526-L565` → after: `L209-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L209-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L209-L227) · [Before (L526-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L526-L565)

```diff
-       } = (0, ST.G)(), yT = Nw(), rT = null !== (wT = null === NT || void 0 === NT ? void 0 : NT.tags.filter(IT)) && void 0 !== wT ? wT : [];
-       return NT && 0 !== rT.length ? (0, iT.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, iT.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: dT("homePage:profileTagsTitle")
-         }), (0, iT.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: rT.map((TT => {
-             const wT = yT(TT);
-             return (0, iT.jsx)("button", {
-               type: "button",
-               className: eT()("PlayerProfileTag", ww[tT(TT).rarity]),
-               onClick: () => {
-                 var wT;
-                 HT.NotificationProvider.showCustomPopup({
- ... (24 more removed lines; see GitHub link above)
+       } = (0, ap.D)(), zp = () => {
+         Zp(op)
+       };
+       switch (op.kind) {
+         case "xpBoost":
+           return (0, Ap.jsx)(jp.m, {
+             className: "MetaInventoryItemAction",
+             disabled: gp,
+             onClick: zp,
+             children: Tp("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, Ap.jsx)(jp.d, {
+             className: "MetaInventoryItemAction",
+             disabled: gp,
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L615-L624` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L230) · [Before (L615-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L615-L624)

```diff
-     const xw = ["playDays", "timePlayed", "matchesPlayed"],
-       Yw = jT.w;
-     var Gw = NT(40089),
-       ow = NT(4767),
-       Vw = NT(1535);
-     const hw = {
-       playDays: "homePage:profileDaysPlayed",
-       timePlayed: "homePage:profileTimePlayed",
-       matchesPlayed: "homePage:profileMatchesPlayed"
-     };
+     const np = new Set;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L628-L629` → after: `L234-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L234-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L234-L237) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L628-L629)

```diff
-         privacy: wT,
-         setVisibility: NT
+         stack: op,
+         busy: gp,
+         newIds: Tp,
+         onAct: zp
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L633-L636` → after: `L241-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L241-L246) · [Before (L633-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L633-L636)

```diff
-       } = (0, ST.G)(), rT = (0, Gw.h)(wT), xT = (0, dT.useMemo)((() => Yw.map((TT => ({
-         value: TT,
-         label: yT(nT[TT])
-       })))), [yT]);
+       } = (0, ap.D)(), [Dp, Bp] = (0, Zp.useState)(!1), [Ip] = op.items, lp = op.items.some((pp => Tp.has(pp.id))), {
+         title: bp,
+         detail: qp
+       } = (0, Rp.d)(Ip, Op), Cp = () => {
+         Bp((pp => !pp))
+       };
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L638-L640` → after: `L248-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L248-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L248-L278) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L638-L640)

```diff
-         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
-         children: [(0, iT.jsx)(Vw.b, {
-           children: yT("homePage:profilePrivacy")
+         className: "MetaInventoryItem",
+         onClick: Cp,
+         children: [lp && (0, Ap.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: Op("metaInventory:new")
+         }), (0, Ap.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, Ap.jsx)(Rp.c, {
+             item: Ip
+           }), op.items.length > 1 && (0, Ap.jsxs)("span", {
+             className: "MetaInventoryItemCount SmallTextBold",
+             children: ["\xd7", op.items.length]
+           })]
+         }), (0, Ap.jsxs)("div", {
+           ...(0, jp.fb)(),
+           "data-pad-focusable": !0,
+ ... (15 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L642-L659` → after: `L280-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L280-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L280-L288) · [Before (L642-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L642-L659)

```diff
-           className: "PlayerProfilePrivacySections",
-           children: xw.map((TT => {
-             var wT;
-             return (0, iT.jsxs)("div", {
-               className: "PlayerProfilePrivacySection",
-               children: [(0, iT.jsx)("div", {
-                 className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-                 children: yT(hw[TT])
-               }), (0, iT.jsx)(ow.e, {
-                 options: xT,
-                 value: null !== (wT = null === rT || void 0 === rT ? void 0 : rT[TT]) && void 0 !== wT ? wT : null,
-                 onChange: wT => {
-                   NT(TT, wT)
-                 },
-                 ariaLabel: yT(hw[TT])
-               })]
- ... (2 more removed lines; see GitHub link above)
+           className: "MetaInventoryItemActionSlot",
+           onClick: pp => {
+             pp.stopPropagation()
+           },
+           children: (0, Ap.jsx)(Mp, {
+             item: Ip,
+             busy: gp,
+             onAct: zp
+           })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L666-L667` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L295) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L666-L667)

```diff
-         privacy: wT,
-         setVisibility: NT
+         boost: op
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L671-L767` → after: `L299-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L299-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L299-L305) · [Before (L671-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L671-L767)

```diff
-       } = (0, ST.G)(), rT = (0, dT.useMemo)((() => new Gw.e), []);
-       (0, dT.useEffect)((() => {
-         rT.set(wT)
-       }), [rT, wT]);
-       const xT = (0, dT.useRef)(NT);
-       xT.current = NT;
-       const YT = (0, dT.useRef)(null);
-       return (0, dT.useEffect)((() => () => {
-         var TT;
-         null === (TT = YT.current) || void 0 === TT || TT.tearDownNotification()
-       }), []), (0, iT.jsxs)(ET.d, {
-         as: "button",
-         level: 3,
-         surface: "control",
-         type: "button",
-         className: "PlayerProfilePrivacyRow",
- ... (81 more removed lines; see GitHub link above)
+       } = (0, ap.D)();
+       return (0, Ap.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: gp("metaInventory:running", {
+           multiplier: op.multiplier,
+           minutes: Math.max(1, Math.ceil(op.endsInMs / 6e4))
+         })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L852` → after: `L311-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L311-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L311-L316) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L852)

```diff
-         profile: NT
+         title: op,
+         stacks: gp,
+         busy: Zp,
+         newIds: Tp,
+         onAct: zp,
+         note: Op
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L854-L893` → after: `L318-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L318-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L318-L330) · [Before (L854-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L854-L893)

```diff
-       const {
-         t: dT,
-         selectedLanguage: yT
-       } = (0, ST.G)();
-       let xT = dT("homePage:profileUnknown");
-       if (NT.lastOnline) {
-         const TT = (0, ST.o)(yT.code, "homePage:profileTimeAgo");
-         xT = dT("homePage:profileTimeAgo", {
-           time: (0, rT.hb)(TT, NT.lastOnline, Date.now())
-         })
-       }
-       let YT = dT("homePage:profileUnknown");
-       NT.accountCreatedAt && (YT = new Date(NT.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
- ... (24 more removed lines; see GitHub link above)
+       return 0 === gp.length ? null : (0, Ap.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, Ap.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [op, Op]
+         }), (0, Ap.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: gp.map((pp => (0, Ap.jsx)(Xp, {
+             stack: pp,
+             busy: Zp,
+             newIds: Tp,
+             onAct: zp
+           }, pp.key)))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L902-L907` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L338) · [Before (L902-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L902-L907)

```diff
-       } = (0, ST.G)(), gT = (0, kT.useNavigatePreserveSearch)(), ET = (0, WT.l)(), {
-         playerName: cT,
-         playerUrlName: jT
-       } = (0, yT.F)(), PT = (0, yT.z)(), qT = (0, xT.f)(PT.pathname), zT = qT && ("urlId" in qT ? `urlId:${qT.urlId}` : `name:${qT.lowerCaseName}`), sT = (0, dT.useRef)(zT);
-       sT.current = zT;
-       const {
+       } = (0, ap.D)(), op = (0, bp.useNavigatePreserveSearch)(), gp = (0, Tp.r)(), {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L910-L920` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L341-L342) · [Before (L910-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L910-L920)

```diff
-       } = (0, FT.b)(), vT = (0, dT.useRef)(null), OT = (0, dT.useRef)(null), CT = (0, dT.useRef)(null), ZT = (0, dT.useRef)(!1), IT = (0, dT.useRef)(null), tT = (0, dT.useRef)((0, rT.lc)(Lw)), [QT, HT] = (0, dT.useState)((() => {
-         const TT = qT && UT.e.peek(pT, qT);
-         return TT ? {
-           status: "loaded",
-           profile: TT,
-           playerKey: zT
-         } : {
-           status: "loading"
-         }
-       })), [Tw, ww] = (0, dT.useState)(0);
-       (0, dT.useEffect)(XT.i, []), (0, dT.useEffect)((() => {
+       } = (0, Cp.d)(), Vp = (0, Fp.F)(Up), vp = (0, Fp.m)(), [Sp, Rp] = (0, Zp.useState)(!1);
+       (0, Zp.useEffect)((() => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L923-L927` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L345) · [Before (L923-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L923-L927)

```diff
-         }), kw.b.set({
-           gameState: "landingPage",
-           openEverythingMenuName: null,
-           openInGameMenuName: null
-         })
+         }), (0, Lp.e)()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L931` → after: `L349-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L349-L351) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L931)

```diff
-         null === TT || TT.startsWith("/play") ? (0, kT.navigateToHomePage)() : gT(-1)
+         null === pp || pp.startsWith("/play") ? op((0, zp.i)({
+           name: Up.getPlayerName()
+         })) : op(-1)
```
