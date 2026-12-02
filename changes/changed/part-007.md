# Changed — Bundle Modifications Report (Part 007 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `7 / 83` (**284** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 10. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1075-L1136` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/135.js#L83) · [Before (L1075-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/135.js#L1075-L1136)

```diff
-       VV = function(VV) {
-         let XV = (new oV).setGraph(VV.graph());
-         return VV.nodes().forEach((PV => XV.setNode(PV, VV.node(PV)))), VV.edges().forEach((PV => {
-           let tV = XV.edge(PV.v, PV.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             pV = VV.edge(PV);
-           XV.setEdge(PV.v, PV.w, {
-             weight: tV.weight + pV.weight,
-             minlen: Math.max(tV.minlen, pV.minlen)
-           })
-         })), XV
-       }(VV), TX(VV);
-       let XV, PV, tV = nX(VV);
-       for (KX(tV), OX(tV, VV); XV = WX(tV);) PV = dX(tV, VV, XV), aX(tV, VV, XV, PV)
- ... (46 more removed lines; see GitHub link above)
+       return RU.map((oU => oU(UU)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1140-L1190` → after: `L88-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L88-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/135.js#L88-L96) · [Before (L1140-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/135.js#L1140-L1190)

```diff
-       return VV.edges().find((XV => VV.edge(XV).cutvalue < 0))
-     }
- 
-     function dX(VV, XV, PV) {
-       let tV = PV.v,
-         pV = PV.w;
-       XV.hasEdge(tV, pV) || (tV = PV.w, pV = PV.v);
-       let fV = VV.node(tV),
-         IV = VV.node(pV),
-         SV = fV,
-         gV = !1;
-       return fV.lim > IV.lim && (SV = IV, gV = !0), XV.edges().filter((XV => gV === iX(VV, VV.node(XV.v), SV) && gV !== iX(VV, VV.node(XV.w), SV))).reduce(((VV, PV) => wX(XV, PV) < wX(XV, VV) ? PV : VV))
-     }
- 
-     function aX(VV, XV, PV, tV) {
-       let pV = PV.v,
- ... (35 more removed lines; see GitHub link above)
+       const oU = RU.map((oU => new Set(UU.map(oU)))),
+         yU = oU.reduce(((UU, oU) => UU * oU.size), 1),
+         qU = oU.every(((UU, oU) => 1 === UU.size || UU.size === ZU[oU]));
+       if (yU === UU.length && qU) return [RU.filter(((UU, yU) => 1 === oU[yU].size)).map((oU => oU(UU[0])))];
+       let DU = null;
+       for (let VU = 0; VU < RU.length; VU++) {
+         if (1 === oU[VU].size) continue;
+         const yU = TU(UU, RU[VU]).flatMap(nU);
+         (null === DU || yU.length < DU.length) && (DU = yU)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1424-L1596` → after: `L102-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/135.js#L102-L106) · [Before (L1424-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/135.js#L1424-L1596)

```diff
-       let PV = {};
-       return VV.forEach(((VV, XV) => {
-           let tV = {
-             indegree: 0,
-             in: [],
-             out: [],
-             vs: [VV.v],
-             i: XV
-           };
-           void 0 !== VV.barycenter && (tV.barycenter = VV.barycenter, tV.weight = VV.weight), PV[VV.v] = tV
-         })), XV.edges().forEach((VV => {
-           let XV = PV[VV.v],
-             tV = PV[VV.w];
-           void 0 !== XV && void 0 !== tV && (tV.indegree++, XV.out.push(tV))
-         })),
-         function(VV) {
- ... (157 more removed lines; see GitHub link above)
+       const yU = new Map;
+       for (const RU of UU) {
+         var qU;
+         const UU = oU(RU);
+         yU.set(UU, [...null !== (qU = yU.get(UU)) && void 0 !== qU ? qU : [], RU])
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1598-L1641` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/135.js#L108) · [Before (L1598-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/135.js#L1598-L1641)

```diff
-       return Object.defineProperty(KV, "result", {
-         value: KV,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), Object.defineProperty(KV, "usedBias", {
-         value: FV,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), KV
-     }
- 
-     function XP(VV, XV, PV, tV) {
-       tV || (tV = VV.nodes());
-       let pV = function(VV) {
- ... (28 more removed lines; see GitHub link above)
+       return [...yU.values()]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1645-L1786` → after: `L133-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L133-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/135.js#L133-L160) · [Before (L1645-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/135.js#L1645-L1786)

```diff
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof XV.customOrder) return void XV.customOrder(VV, PP);
-       let tV = AV(VV),
-         pV = tP(VV, VX(1, tV + 1), "inEdges"),
-         fV = tP(VV, VX(tV - 1, -1, -1), "outEdges"),
-         IV = MX(VV, PV);
-       if (fP(VV, IV), XV.disableOptimalOrderHeuristic) return;
-       let SV, gV = Number.POSITIVE_INFINITY,
-         jV = XV.constraints || [];
-       for (let ZV = 0, cV = 0; cV < 4; ++ZV, ++cV) {
-         pP(ZV % 2 ? pV : fV, ZV % 4 >= 2, jV, PV), IV = JV(VV);
-         let XV = AX(VV, IV);
-         XV < gV ? (cV = 0, SV = Object.assign({}, IV), gV = XV) : XV === gV && (SV = structuredClone(IV))
-       }
-       fP(VV, SV)
- ... (126 more removed lines; see GitHub link above)
+       var oU, yU, TU;
+       let {
+         existing: FU,
+         onPublished: lU
+       } = UU;
+       const {
+         t: rU
+       } = (0, pU.J)(), {
+         userContext: aU,
+         isUserContextUpdating: OU
+       } = (0, nU.c)(), [JU, GU] = (0, qU.useState)(null), [YU, QU] = (0, qU.useState)(0), [AU, HU] = (0, qU.useState)(null !== (oU = null === FU || void 0 === FU ? void 0 : FU.name) && void 0 !== oU ? oU : ""), bU = (0, qU.useRef)(AU), xU = (0, qU.useRef)(""), NU = UU => {
+         bU.current = UU, HU(UU)
+       }, [zU, vU] = (0, qU.useState)(null !== (yU = null === FU || void 0 === FU ? void 0 : FU.description) && void 0 !== yU ? yU : ""), tU = (0, qU.useRef)(zU), gU = (0, qU.useRef)(""), LU = UU => {
+         tU.current = UU, vU(UU)
+       }, [IU, BU] = (0, qU.useState)(!1), {
+         loading: jU,
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1788-L1854` → after: `L162-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L162-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/135.js#L162-L180) · [Before (L1788-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/135.js#L1788-L1854)

```diff
-           let tV = null != (PV = fV[XV.v]) ? PV : 0,
-             pV = IV.edge(XV);
-           return Math.max(VV, tV + (void 0 !== pV ? pV : 0))
-         }), 0) : 0
-       }), (function(VV) {
-         return IV.predecessors(VV) || []
-       })), gV((function(XV) {
-         let PV = IV.outEdges(XV),
-           tV = Number.POSITIVE_INFINITY;
-         PV && (tV = PV.reduce(((VV, XV) => {
-           let PV = fV[XV.w],
-             tV = IV.edge(XV);
-           return Math.min(VV, (void 0 !== PV ? PV : 0) - (void 0 !== tV ? tV : 0))
-         }), Number.POSITIVE_INFINITY));
-         let pV = VV.node(XV);
-         tV !== Number.POSITIVE_INFINITY && pV.borderType !== SV && (fV[XV] = Math.max(void 0 !== fV[XV] ? fV[XV] : 0, tV))
- ... (51 more removed lines; see GitHub link above)
+           if ("" !== bU.current.trim() && bU.current !== xU.current || (xU.current = (0, RU.X)(UU.manifest.name.trim(), RU.B), NU(xU.current)), "" === tU.current.trim() || tU.current === gU.current) gU.current = (0, RU.X)((null !== (qU = UU.manifest.description) && void 0 !== qU  … [truncated]
+           QU((UU => UU + 1))
+         }
+       })), XU = !OU && !aU.isLoggedIn() && !DU.e.offlineMode, EU = AU.trim(), WU = EU.length < RU.E, cU = null !== JU && !1 !== (null === (TU = JU.validation) || void 0 === TU ? void 0 : TU.ok) && !jU && !WU && !XU && !OU;
+       return (0, KU.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, KU.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: FU ? rU("shaderPackListing:uploadIntro", {
+             minutes: String(RU.I / 6e4)
+           }) : rU("shaderPackListing:publishIntro")
+         }), (0, KU.jsx)(sU, {}), XU && (0, KU.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: rU("shaderPackListing:publishNeedsLogin")
+         }), (0, KU.jsx)(hU.b, {
+           busy: jU,
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1856-L1866` → after: `L182-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L182-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/135.js#L182-L260) · [Before (L1856-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/135.js#L1856-L1866)

```diff
-           return XV.length && XV.reduce((function(XV, PV) {
-             let pV = -1,
-               fV = -1,
-               IV = 0;
-             return PV.forEach(((SV, gV) => {
-               if ("border" === VV.node(SV).dummy) {
-                 let XV = VV.predecessors(SV);
-                 if (XV && XV.length) {
-                   let SV = XV[0];
-                   if (void 0 === SV) return;
-                   fV = VV.node(SV).order, tV(PV, IV, gV, pV, fV), IV = gV, pV = fV
+         }), JU && (0, KU.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, KU.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: JU.pack.manifest.name
+           }), (0, KU.jsxs)("div", {
+             className: "ShaderPackPublishPackSize",
+             children: [rU("shaderPackListing:sizeValue", {
+               kilobytes: String((0, wU.M)(JU.sourceBytes))
+             }), " \xb7", " ", rU("shaderPackListing:filesValue", {
+               files: String(JU.pack.files.length)
+             })]
+           }), (0, KU.jsx)(eU, {
+             picked: JU
+           })]
+         }), !FU && (0, KU.jsxs)(KU.Fragment, {
+ ... (63 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1869-L2553` → after: `L263-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L263-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/135.js#L263-L269) · [Before (L1869-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/135.js#L1869-L2553)

```diff
-               tV(PV, IV, PV.length, fV, XV.length)
-             })), PV
-           })), PV
-         }(VV, tV)),
-         fV = {};
-       ["u", "d"].forEach((IV => {
-         PV = "u" === IV ? tV : Object.values(tV).reverse(), ["l", "r"].forEach((tV => {
-           "r" === tV && (PV = PV.map((VV => Object.values(VV).reverse())));
-           let SV = function(VV, XV, PV, tV, pV) {
-               let fV = {},
-                 IV = {},
-                 SV = {};
-               return XV.forEach((VV => {
-                 VV.forEach(((VV, XV) => {
-                   fV[VV] = VV, IV[VV] = VV, SV[VV] = XV
-                 }))
- ... (669 more removed lines; see GitHub link above)
+             }()
+           },
+           children: [(0, KU.jsx)(kU.c, {
+             name: "upload"
+           }), " ", rU(FU ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
+         })]
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L2557-L2561` → after: `L273-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L273-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/135.js#L273-L312) · [Before (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/135.js#L2557-L2561)

```diff
-       let XV = {};
-       return VV && Object.entries(VV).forEach((VV => {
-         let [PV, tV] = VV;
-         "string" == typeof PV && (PV = PV.toLowerCase()), XV[PV] = tV
-       })), XV
+       let {
+         picked: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, pU.J)(), {
+         validation: qU
+       } = oU;
+       return null === qU ? (0, KU.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: yU("shaderPackListing:publishUnchecked")
+       }) : qU.ok ? (0, KU.jsxs)(KU.Fragment, {
+         children: [(0, KU.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, KU.jsx)(kU.c, {
+             name: "circle-check"
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L2563-L2581` → after: `L314-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L314-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/135.js#L314-L331) · [Before (L2563-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/135.js#L2563-L2581)

```diff
- 
-     function WP(VV) {
-       let XV = JV(VV),
-         PV = new oV({
-           compound: !0,
-           multigraph: !0
-         }).setGraph({});
-       return VV.nodes().forEach((XV => {
-         PV.setNode(XV, {
-           label: XV
-         }), PV.setParent(XV, "layer" + VV.node(XV).rank)
-       })), VV.edges().forEach((VV => PV.setEdge(VV.v, VV.w, {}, VV.name))), XV.forEach(((VV, XV) => {
-         let tV = "layer" + XV;
-         PV.setNode(tV, {
-           rank: "same"
-         }), VV.reduce(((VV, XV) => (PV.setEdge(VV, XV, {
- ... (3 more removed lines; see GitHub link above)
+     const lU = "\0";
+ 
+     function sU() {
+       const {
+         t: UU
+       } = (0, pU.J)(), [oU, yU] = UU("shaderPackListing:bloxdhubHelp", {
+         site: lU
+       }).split(lU);
+       return (0, KU.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [oU, (0, KU.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: RU.g,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: RU.c
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (222 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L6` → after: `L5-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L5-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L5-L443) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L6)

```diff
-   39564: (VV, XV, PV) => {
-     function tV(VV, XV, PV, tV) {
-       return !(PV && !VV.aimable) && (!XV || VV.gun && "head" !== tV)
+   7663: function(UU, oU, yU) {
+     var qU;
+     ! function() {
+       var RU, DU = 1e9,
+         VU = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         kU = !0,
+         MU = "[DecimalError] ",
+         ZU = MU + "Invalid argument: ",
+         nU = MU + "Exponent out of range: ",
+         TU = Math.floor,
+ ... (423 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L10` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L455-L460) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L10)

```diff
-       return Math.max(.1 * VV, 1)
+       var oU = -1,
+         yU = null == UU ? 0 : UU.length;
+       for (this.clear(); ++oU < yU;) {
+         var qU = UU[oU];
+         this.set(qU[0], qU[1])
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L13-L14` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L475-L481) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L13-L14)

```diff
-     function fV(VV, XV) {
-       return !VV && XV
+     function MU(UU) {
+       var oU = -1,
+         yU = null == UU ? 0 : UU.length;
+       for (this.clear(); ++oU < yU;) {
+         var qU = UU[oU];
+         this.set(qU[0], qU[1])
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L16-L20` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L483) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L16-L20)

```diff
-     PV.d(XV, {
-       c: () => fV,
-       d: () => pV,
-       e: () => tV
-     })
+     MU.prototype.clear = qU, MU.prototype.delete = RU, MU.prototype.get = DU, MU.prototype.has = VU, MU.prototype.set = kU, UU.exports = MU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L22-L46` → after: `L485-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L485-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L485-L496) · [Before (L22-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L22-L46)

```diff
-   39571: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => SV,
-       e: () => IV
-     });
-     let tV = null;
-     const pV = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       fV = {
-         crosshairAccuracy: VV => {
-           const XV = pV.crosshairAccuracy.at(-1);
-           XV ? XV.hook(VV) : tV = VV
-         },
- ... (9 more removed lines; see GitHub link above)
+   7262: (UU, oU, yU) => {
+     var qU = yU(6729)(yU(6594), "Promise");
+     UU.exports = qU
+   },
+   7271: (UU, oU, yU) => {
+     var qU = yU(6729)(yU(6594), "Set");
+     UU.exports = qU
+   },
+   7098: (UU, oU, yU) => {
+     var qU = yU(6704),
+       RU = yU(7100),
+       DU = yU(7104);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L48-L55` → after: `L498-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L498-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L498-L541) · [Before (L48-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L48-L55)

```diff
-     function IV(VV, XV) {
-       const PV = {
-           hook: XV
-         },
-         IV = pV[VV];
-       if (IV.push(PV), "crosshairAccuracy" === VV && null !== tV) {
-         const VV = tV;
-         tV = null, fV.crosshairAccuracy(VV)
+     function VU(UU) {
+       var oU = -1,
+         yU = null == UU ? 0 : UU.length;
+       for (this.__data__ = new qU; ++oU < yU;) this.add(UU[oU])
+     }
+     VU.prototype.add = VU.prototype.push = RU, VU.prototype.has = DU, UU.exports = VU
+   },
+   7048: (UU, oU, yU) => {
+     var qU = yU(6784),
+       RU = yU(7057),
+       DU = yU(7063),
+       VU = yU(7070),
+       kU = yU(7073),
+       MU = yU(7077);
+ 
+     function ZU(UU) {
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L57-L58` → after: `L543-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L543-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L543-L557) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L57-L58)

```diff
-       return () => {
-         const VV = IV.indexOf(PV); - 1 !== VV && IV.splice(VV, 1)
+       return UU.apply(oU, yU)
+     }
+   },
+   7736: UU => {
+     UU.exports = function(UU, oU) {
+       for (var yU = -1, qU = null == UU ? 0 : UU.length; ++yU < qU;)
+         if (!oU(UU[yU], yU, UU)) return !1;
+       return !0
+     }
+   },
+   7173: UU => {
+     UU.exports = function(UU, oU) {
+       for (var yU = -1, qU = null == UU ? 0 : UU.length, RU = 0, DU = []; ++yU < qU;) {
+         var VU = UU[yU];
+         oU(VU, yU, UU) && (DU[RU++] = VU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L61-L62` → after: `L561-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L561-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L561-L591) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L61-L62)

```diff
- 
-     function SV() {
+   },
+   7481: (UU, oU, yU) => {
+     var qU = yU(7485);
+     UU.exports = function(UU, oU) {
+       return !!(null == UU ? 0 : UU.length) && qU(UU, oU, 0) > -1
+     }
+   },
+   7512: UU => {
+     UU.exports = function(UU, oU, yU) {
+       for (var qU = -1, RU = null == UU ? 0 : UU.length; ++qU < RU;)
+         if (yU(oU, UU[qU])) return !0;
+       return !1
+     }
+   },
+   7187: (UU, oU, yU) => {
+     var qU = yU(7195),
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L66-L74` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L595-L598) · [Before (L66-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L66-L74)

```diff
-   36374: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => fV,
-       e: () => pV
-     });
-     var tV = PV(24);
- 
-     function pV(VV, XV) {
-       return VV && !XV
+   6886: UU => {
+     UU.exports = function(UU, oU) {
+       for (var yU = -1, qU = null == UU ? 0 : UU.length, RU = Array(qU); ++yU < qU;) RU[yU] = oU(UU[yU], yU, UU);
+       return RU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L76-L78` → after: `L600-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L600-L604) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L76-L78)

```diff
- 
-     function fV() {
-       return pV(tV.b.get("isTouchScreen"), tV.b.get("clientEscMenuOptions").touchActionButtons)
+   },
+   7014: UU => {
+     UU.exports = function(UU, oU) {
+       for (var yU = -1, qU = oU.length, RU = UU.length; ++yU < qU;) UU[RU + yU] = oU[yU];
+       return UU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L81-L1154` → after: `L607-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L607-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L607-L2504) · [Before (L81-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L81-L1154)

```diff
-   40689: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => cV,
-       h: () => IV
-     });
-     var tV = PV(11082),
-       pV = PV(11060),
-       fV = PV(411);
-     const IV = {
-       "Maple Door": {
-         positions: [{
-           block: "Maple Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
- ... (1058 more removed lines; see GitHub link above)
+   7109: UU => {
+     UU.exports = function(UU, oU) {
+       for (var yU = -1, qU = null == UU ? 0 : UU.length; ++yU < qU;)
+         if (oU(UU[yU], yU, UU)) return !0;
+       return !1
+     }
+   },
+   7569: UU => {
+     UU.exports = function(UU) {
+       return UU.split("")
+     }
+   },
+   6803: (UU, oU, yU) => {
+     var qU = yU(6812);
+     UU.exports = function(UU, oU) {
+       for (var yU = UU.length; yU--;)
+ ... (1882 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1156-L1167` → after: `L2506-L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2506-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L2506-L2807) · [Before (L1156-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1156-L1167)

```diff
-       "Mango Door|meta|rot2|closed": {
-         positions: [{
-           block: "Mango Door|meta|rot2|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot2|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       xU = Object.prototype.toString;
+ 
+     function NU(UU) {
+       let {
+         areArrayBuffersEqual: oU,
+         areArraysEqual: yU,
+         areDataViewsEqual: qU,
+         areDatesEqual: RU,
+         areErrorsEqual: DU,
+         areFunctionsEqual: VU,
+         areMapsEqual: kU,
+         areNumbersEqual: MU,
+         areObjectsEqual: ZU,
+         arePrimitiveWrappersEqual: nU,
+         areRegExpsEqual: TU,
+         areSetsEqual: hU,
+ ... (286 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1169-L1180` → after: `L2809-L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2809-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L2809-L2812) · [Before (L1169-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1169-L1180)

```diff
-       "Mango Door|meta|rot2|open": {
-         positions: [{
-           block: "Mango Door|meta|rot2|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot2|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       EU = function(UU, oU) {
+         return Object.keys(oU).reduce((function(yU, qU) {
+           return dU(dU({}, yU), {}, uU({}, qU, UU(qU, oU[qU])))
+         }), {})
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1182-L1193` → after: `L2814-L2879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2814-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L2814-L2879) · [Before (L1182-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1182-L1193)

```diff
-       "Mango Door|meta|rot3|closed": {
-         positions: [{
-           block: "Mango Door|meta|rot3|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot3|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       WU = function(UU, oU, yU) {
+         return UU.map((function(UU) {
+           return "".concat((qU = UU, qU.replace(/([A-Z])/g, (function(UU) {
+             return "-".concat(UU.toLowerCase())
+           }))), " ").concat(oU, "ms ").concat(yU);
+           var qU
+         })).join(",")
+       };
+ 
+     function cU(UU, oU) {
+       return function(UU) {
+         if (Array.isArray(UU)) return UU
+       }(UU) || function(UU, oU) {
+         var yU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+         if (null != yU) {
+           var qU, RU, DU, VU, kU = [],
+ ... (50 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1195-L1206` → after: `L2881-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2881-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L2881-L2886) · [Before (L1195-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1195-L1206)

```diff
-       "Mango Door|meta|rot3|open": {
-         positions: [{
-           block: "Mango Door|meta|rot3|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot3|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       qo = function(UU, oU) {
+         return UU.map((function(UU, yU) {
+           return UU * Math.pow(oU, yU)
+         })).reduce((function(UU, oU) {
+           return UU + oU
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1208-L1219` → after: `L2888-L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2888-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L2888-L2892) · [Before (L1208-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1208-L1219)

```diff
-       "Mango Door|meta|rot4|closed": {
-         positions: [{
-           block: "Mango Door|meta|rot4|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot4|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Ro = function(UU, oU) {
+         return function(yU) {
+           var qU = yo(UU, oU);
+           return qo(qU, yU)
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1221-L1232` → after: `L2894-L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2894-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L2894-L2945) · [Before (L1221-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1221-L1232)

```diff
-       "Mango Door|meta|rot4|open": {
-         positions: [{
-           block: "Mango Door|meta|rot4|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot4|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Do = function() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         var qU = oU[0],
+           RU = oU[1],
+           DU = oU[2],
+           VU = oU[3];
+         if (1 === oU.length) switch (oU[0]) {
+           case "linear":
+             qU = 0, RU = 0, DU = 1, VU = 1;
+             break;
+           case "ease":
+             qU = .25, RU = .1, DU = .25, VU = 1;
+             break;
+           case "ease-in":
+             qU = .42, RU = 0, DU = 1, VU = 1;
+             break;
+ ... (36 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1234-L1245` → after: `L2947-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2947-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L2947-L3086) · [Before (L1234-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1234-L1245)

```diff
-       "White Bed": {
-         positions: [{
-           block: "White Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       Vo = function() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         var qU = oU[0];
+         if ("string" === typeof qU) switch (qU) {
+           case "ease":
+           case "ease-in-out":
+           case "ease-out":
+           case "ease-in":
+           case "linear":
+             return Do(qU);
+           case "spring":
+             return function() {
+               var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+                 oU = UU.stiff,
+                 yU = void 0 === oU ? 100 : oU,
+                 qU = UU.damping,
+ ... (124 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1247-L1258` → after: `L3088-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3088-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L3088-L3089) · [Before (L1247-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1247-L1258)

```diff
-       "White Bed|meta|rot2": {
-         positions: [{
-           block: "White Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       Co = function(UU) {
+         return UU.from !== UU.to
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1260-L1271` → after: `L3091-L5126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3091-L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L3091-L5126) · [Before (L1260-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1260-L1271)

```diff
-       "White Bed|meta|rot3": {
-         positions: [{
-           block: "White Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       wo = function UU(oU, yU, qU) {
+         var RU = EU((function(UU, yU) {
+           if (Co(yU)) {
+             var qU = ho(oU(yU.from, yU.to, yU.HC), 2),
+               RU = qU[0],
+               DU = qU[1];
+             return no(no({}, yU), {}, {
+               from: RU,
+               HC: DU
+             })
+           }
+           return yU
+         }), yU);
+         return qU < 1 ? EU((function(UU, oU) {
+           return Co(oU) ? no(no({}, oU), {}, {
+             HC: mo(oU.HC, RU[UU].HC, qU),
+ ... (2020 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1273-L1284` → after: `L5128-L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L5128-L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L5128-L5417) · [Before (L1273-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1273-L1284)

```diff
-       "White Bed|meta|rot4": {
-         positions: [{
-           block: "White Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       orientation: "bottom",
+       ticks: [],
+       stroke: "#666",
+       tickLine: !0,
+       axisLine: !0,
+       NT: !0,
+       mirror: !1,
+       minTickGap: 5,
+       tickSize: 6,
+       tickMargin: 2,
+       interval: "preserveEnd"
+     })
+   },
+   7871: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => AU
+ ... (274 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1286-L1297` → after: `L5419-L5432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L5419-L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L5419-L5432) · [Before (L1286-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1286-L1297)

```diff
-       "Orange Bed": {
-         positions: [{
-           block: "Orange Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       YU = function(UU, oU) {
+         var yU = UU.yAxis,
+           qU = UU.width,
+           RU = UU.height,
+           DU = UU.offset;
+         return (0, ZU.z)((0, nU.b)(wU(wU(wU({}, TU.b.defaultProps), yU), {}, {
+           ticks: (0, ZU.R)(yU, !0),
+           viewBox: {
+             x: 0,
+             y: 0,
+             width: qU,
+             height: RU
+           }
+         })), DU.top, DU.top + DU.height, oU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1299-L1301` → after: `L5434-L6770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L5434-L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L5434-L6770) · [Before (L1299-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1299-L1301)

```diff
-       "Orange Bed|meta|rot2": {
-         positions: [{
-           block: "Orange Bed|meta|rot2",
+       QU = {
+         horizontal: !0,
+         vertical: !0,
+         horizontalPoints: [],
+         verticalPoints: [],
+         stroke: "#ccc",
+         fill: "none",
+         verticalFill: [],
+         horizontalFill: []
+       };
+ 
+     function AU(UU) {
+       var oU, yU, RU, MU, ZU, nU, TU = (0, hU.j)(),
+         PU = (0, hU.g)(),
+         pU = (0, hU.n)(),
+         CU = wU(wU({}, UU), {}, {
+ ... (1321 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1304-L1310` → after: `L6773-L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L6773-L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L6773-L6820) · [Before (L1304-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1304-L1310)

```diff
-           z: 0
-         }, {
-           block: "_Orange Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+           width: yU,
+           height: MU
+         },
+         ticksGenerator: function(UU) {
+           return (0, kU.R)(UU, !0)
+         }
+       }))
+     }
+     var KU = function(UU) {
+       function oU() {
+         return function(UU, oU) {
+           if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+         }(this, oU), nU(this, oU, arguments)
+       }
+       return function(UU, oU) {
+         if ("function" !== typeof oU && null !== oU) throw new TypeError("Super expression must either be null or a function");
+ ... (32 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1312-L1323` → after: `L6822-L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L6822-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L6822-L6934) · [Before (L1312-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1312-L1323)

```diff
-       "Orange Bed|meta|rot3": {
-         positions: [{
-           block: "Orange Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       allowDataOverflow: !1,
+       scale: "auto",
+       reversed: !1,
+       allowDuplicatedCategory: !0
+     })
+   },
+   7866: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => KU
+     });
+     var qU = yU(68),
+       RU = yU(6577),
+       DU = yU(7820),
+       VU = yU(7848),
+       kU = yU(7606);
+ 
+ ... (97 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1325-L1336` → after: `L6936-L6976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R6936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L6936-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L6936-L6976) · [Before (L1325-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1325-L1336)

```diff
-       "Orange Bed|meta|rot4": {
-         positions: [{
-           block: "Orange Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       KU = function(UU) {
+         function oU() {
+           return function(UU, oU) {
+             if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+           }(this, oU), nU(this, oU, arguments)
+         }
+         return function(UU, oU) {
+           if ("function" !== typeof oU && null !== oU) throw new TypeError("Super expression must either be null or a function");
+           UU.prototype = Object.create(oU && oU.prototype, {
+             constructor: {
+               value: UU,
+               writable: !0,
+               configurable: !0
+             }
+           }), Object.defineProperty(UU, "prototype", {
+             writable: !1
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1338-L1349` → after: `L6978-L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L6978-L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L6978-L8052) · [Before (L1338-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1338-L1349)

```diff
-       "Magenta Bed": {
-         positions: [{
-           block: "Magenta Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       allowDataOverflow: !1,
+       scale: "auto",
+       reversed: !1
+     })
+   },
+   7857: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => mU
+     });
+     var qU = yU(6739),
+       RU = yU.n(qU),
+       DU = yU(6658),
+       VU = yU(7604),
+       kU = yU(7456),
+       MU = yU(7713);
+ 
+ ... (1059 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1351-L1356` → after: `L8054-L8114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8054-L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8054-L8114) · [Before (L1351-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1351-L1356)

```diff
-       "Magenta Bed|meta|rot2": {
-         positions: [{
-           block: "Magenta Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+       XU = function(UU) {
+         function oU(UU) {
+           var yU;
+           return function(UU, oU) {
+             if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+           }(this, oU), SU(yU = LU(this, oU, [UU]), "handleDrag", (function(UU) {
+             yU.leaveTimer && (clearTimeout(yU.leaveTimer), yU.leaveTimer = null), yU.state.isTravellerMoving ? yU.handleTravellerMove(UU) : yU.state.isSlideMoving && yU.handleSlideDrag(UU)
+           })), SU(yU, "handleTouchMove", (function(UU) {
+             null != UU.changedTouches && UU.changedTouches.length > 0 && yU.handleDrag(UU.changedTouches[0])
+           })), SU(yU, "handleDragEnd", (function() {
+             yU.setState({
+               isTravellerMoving: !1,
+               isSlideMoving: !1
+             }, (function() {
+               var UU = yU.props,
+                 oU = UU.endIndex,
+ ... (45 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1358-L1369` → after: `L8116-L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8116-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8116-L8132) · [Before (L1358-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1358-L1369)

```diff
-           block: "_Magenta Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Magenta Bed|meta|rot3": {
-         positions: [{
-           block: "Magenta Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getIndex",
+           value: function(UU) {
+             var yU = UU.startX,
+               qU = UU.endX,
+               RU = this.state.scaleValues,
+               DU = this.props,
+               VU = DU.gap,
+               kU = DU.data.length - 1,
+               MU = Math.min(yU, qU),
+               ZU = Math.max(yU, qU),
+               nU = oU.getIndexInRange(RU, MU),
+               TU = oU.getIndexInRange(RU, ZU);
+             return {
+               startIndex: nU - nU % VU,
+               endIndex: TU === kU ? kU : TU - TU % VU
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1371-L1382` → after: `L8134-L8142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8134-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8134-L8142) · [Before (L1371-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1371-L1382)

```diff
-           block: "_Magenta Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Magenta Bed|meta|rot4": {
-         positions: [{
-           block: "Magenta Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getTextOfTick",
+           value: function(UU) {
+             var oU = this.props,
+               yU = oU.data,
+               qU = oU.tickFormatter,
+               RU = oU.dataKey,
+               DU = (0, GU.$)(yU[UU], RU, UU);
+             return kU()(qU) ? qU(DU, UU) : DU
+           }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1384-L1395` → after: `L8144-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8144-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8144-L8147) · [Before (L1384-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1384-L1395)

```diff
-           block: "_Magenta Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Light Blue Bed": {
-         positions: [{
-           block: "Light Blue Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "attachDragEndListener",
+           value: function() {
+             window.addEventListener("mouseup", this.handleDragEnd, !0), window.addEventListener("touchend", this.handleDragEnd, !0), window.addEventListener("mousemove", this.handleDrag, !0)
+           }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1397-L1408` → after: `L8149-L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8149-L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8149-L8152) · [Before (L1397-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1397-L1408)

```diff
-           block: "_Light Blue Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Light Blue Bed|meta|rot2": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "detachDragEndListener",
+           value: function() {
+             window.removeEventListener("mouseup", this.handleDragEnd, !0), window.removeEventListener("touchend", this.handleDragEnd, !0), window.removeEventListener("mousemove", this.handleDrag, !0)
+           }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1410-L1421` → after: `L8154-L8178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8154-L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8154-L8178) · [Before (L1410-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1410-L1421)

```diff
-           block: "_Light Blue Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Light Blue Bed|meta|rot3": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleSlideDrag",
+           value: function(UU) {
+             var oU = this.state,
+               yU = oU.slideMoveStartX,
+               qU = oU.startX,
+               RU = oU.endX,
+               DU = this.props,
+               VU = DU.x,
+               kU = DU.width,
+               MU = DU.travellerWidth,
+               ZU = DU.startIndex,
+               nU = DU.endIndex,
+               TU = DU.onChange,
+               hU = UU.pageX - yU;
+             hU > 0 ? hU = Math.min(hU, VU + kU - MU - RU, VU + kU - MU - qU) : hU < 0 && (hU = Math.max(hU, VU - qU, VU - RU));
+             var PU = this.getIndex({
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1423-L1434` → after: `L8180-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8180-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8180-L8189) · [Before (L1423-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1423-L1434)

```diff
-           block: "_Light Blue Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Light Blue Bed|meta|rot4": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerDragStart",
+           value: function(UU, oU) {
+             var yU = uU(oU) ? oU.changedTouches[0] : oU;
+             this.setState({
+               isSlideMoving: !1,
+               isTravellerMoving: !0,
+               movingTravellerId: UU,
+               brushMoveStartX: yU.pageX
+             }), this.attachDragEndListener()
+           }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1436-L1447` → after: `L8191-L8221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8191-L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8191-L8221) · [Before (L1436-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1436-L1447)

```diff
-           block: "_Light Blue Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Yellow Bed": {
-         positions: [{
-           block: "Yellow Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerMove",
+           value: function(UU) {
+             var oU = this.state,
+               yU = oU.brushMoveStartX,
+               qU = oU.movingTravellerId,
+               RU = oU.endX,
+               DU = oU.startX,
+               VU = this.state[qU],
+               kU = this.props,
+               MU = kU.x,
+               ZU = kU.width,
+               nU = kU.travellerWidth,
+               TU = kU.onChange,
+               hU = kU.gap,
+               PU = kU.data,
+               pU = {
+ ... (15 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1449-L1460` → after: `L8223-L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8223-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8223-L8244) · [Before (L1449-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1449-L1460)

```diff
-           block: "_Yellow Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Yellow Bed|meta|rot2": {
-         positions: [{
-           block: "Yellow Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerMoveKeyboard",
+           value: function(UU, oU) {
+             var yU = this,
+               qU = this.state,
+               RU = qU.scaleValues,
+               DU = qU.startX,
+               VU = qU.endX,
+               kU = this.state[oU],
+               MU = RU.indexOf(kU);
+             if (-1 !== MU) {
+               var ZU = MU + UU;
+               if (!(-1 === ZU || ZU >= RU.length)) {
+                 var nU = RU[ZU];
+                 "startX" === oU && nU >= VU || "endX" === oU && nU <= DU || this.setState(SU({}, oU, nU), (function() {
+                   yU.props.onChange(yU.getIndex({
+                     startX: yU.state.startX,
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1462-L1473` → after: `L8246-L8263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8246-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8246-L8263) · [Before (L1462-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1462-L1473)

```diff
-           block: "_Yellow Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Yellow Bed|meta|rot3": {
-         positions: [{
-           block: "Yellow Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderBackground",
+           value: function() {
+             var UU = this.props,
+               oU = UU.x,
+               yU = UU.y,
+               RU = UU.width,
+               DU = UU.height,
+               VU = UU.fill,
+               kU = UU.stroke;
+             return qU.createElement("rect", {
+               stroke: kU,
+               fill: VU,
+               x: oU,
+               y: yU,
+               width: RU,
+               height: DU
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1475-L1486` → after: `L8265-L8285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8265-L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8265-L8285) · [Before (L1475-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1475-L1486)

```diff
-           block: "_Yellow Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Yellow Bed|meta|rot4": {
-         positions: [{
-           block: "Yellow Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderPanorama",
+           value: function() {
+             var UU = this.props,
+               oU = UU.x,
+               yU = UU.y,
+               RU = UU.width,
+               DU = UU.height,
+               VU = UU.data,
+               kU = UU.children,
+               MU = UU.padding,
+               ZU = qU.Children.only(kU);
+             return ZU ? qU.cloneElement(ZU, {
+               x: oU,
+               y: yU,
+               width: RU,
+               height: DU,
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1488-L1499` → after: `L8287-L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8287-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8287-L8334) · [Before (L1488-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1488-L1499)

```diff
-           block: "_Yellow Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Lime Bed": {
-         positions: [{
-           block: "Lime Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderTravellerLayer",
+           value: function(UU, yU) {
+             var RU, DU, VU = this,
+               kU = this.props,
+               MU = kU.y,
+               ZU = kU.travellerWidth,
+               nU = kU.height,
+               TU = kU.traveller,
+               hU = kU.ariaLabel,
+               PU = kU.data,
+               pU = kU.startIndex,
+               mU = kU.endIndex,
+               CU = Math.max(UU, this.props.x),
+               wU = tU(tU({}, (0, aU.c)(this.props, !1)), {}, {
+                 x: CU,
+                 y: MU,
+ ... (32 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1501-L1512` → after: `L8336-L8362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8336-L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8336-L8362) · [Before (L1501-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1501-L1512)

```diff
-           block: "_Lime Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Lime Bed|meta|rot2": {
-         positions: [{
-           block: "Lime Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderSlide",
+           value: function(UU, oU) {
+             var yU = this.props,
+               RU = yU.y,
+               DU = yU.height,
+               VU = yU.stroke,
+               kU = yU.travellerWidth,
+               MU = Math.min(UU, oU) + kU,
+               ZU = Math.max(Math.abs(oU - UU) - kU, 0);
+             return qU.createElement("rect", {
+               className: "recharts-brush-slide",
+               onMouseEnter: this.handleEnterSlideOrTraveller,
+               onMouseLeave: this.handleLeaveSlideOrTraveller,
+               onMouseDown: this.handleSlideDragStart,
+               onTouchStart: this.handleSlideDragStart,
+               style: {
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1514-L1525` → after: `L8364-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8364-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8364-L8393) · [Before (L1514-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1514-L1525)

```diff
-           block: "_Lime Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Lime Bed|meta|rot3": {
-         positions: [{
-           block: "Lime Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderText",
+           value: function() {
+             var UU = this.props,
+               oU = UU.startIndex,
+               yU = UU.endIndex,
+               RU = UU.y,
+               DU = UU.height,
+               VU = UU.travellerWidth,
+               kU = UU.stroke,
+               MU = this.state,
+               ZU = MU.startX,
+               nU = MU.endX,
+               TU = {
+                 pointerEvents: "none",
+                 fill: kU
+               };
+ ... (14 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1527-L1538` → after: `L8395-L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8395-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8395-L8464) · [Before (L1527-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1527-L1538)

```diff
-           block: "_Lime Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Lime Bed|meta|rot4": {
-         positions: [{
-           block: "Lime Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "render",
+           value: function() {
+             var UU = this.props,
+               oU = UU.data,
+               yU = UU.className,
+               RU = UU.children,
+               DU = UU.x,
+               VU = UU.y,
+               kU = UU.width,
+               MU = UU.height,
+               ZU = UU.alwaysShowText,
+               nU = this.state,
+               TU = nU.startX,
+               hU = nU.endX,
+               PU = nU.isTextActive,
+               pU = nU.isSlideMoving,
+ ... (54 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1540-L1551` → after: `L8466-L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8466-L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8466-L8469) · [Before (L1540-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1540-L1551)

```diff
-           block: "_Lime Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Pink Bed": {
-         positions: [{
-           block: "Pink Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderTraveller",
+           value: function(UU, yU) {
+             return qU.isValidElement(UU) ? qU.cloneElement(UU, yU) : kU()(UU) ? UU(yU) : oU.renderDefaultTraveller(yU)
+           }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1553-L1564` → after: `L8471-L8537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8471-L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8471-L8537) · [Before (L1553-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1553-L1564)

```diff
-           block: "_Pink Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Pink Bed|meta|rot2": {
-         positions: [{
-           block: "Pink Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getDerivedStateFromProps",
+           value: function(UU, oU) {
+             var yU = UU.data,
+               qU = UU.width,
+               RU = UU.x,
+               DU = UU.travellerWidth,
+               VU = UU.updateId,
+               kU = UU.startIndex,
+               MU = UU.endIndex;
+             if (yU !== oU.prevData || VU !== oU.prevUpdateId) return tU({
+               prevData: yU,
+               prevTravellerWidth: DU,
+               prevUpdateId: VU,
+               prevX: RU,
+               prevWidth: qU
+             }, yU && yU.length ? function(UU) {
+ ... (51 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1566-L1570` → after: `L8539-L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8539-L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8539-L8562) · [Before (L1566-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1566-L1570)

```diff
-           block: "_Pink Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+           key: "getIndexInRange",
+           value: function(UU, oU) {
+             for (var yU = 0, qU = UU.length - 1; qU - yU > 1;) {
+               var RU = Math.floor((yU + qU) / 2);
+               UU[RU] > oU ? qU = RU : yU = RU
+             }
+             return oU >= UU[qU] ? qU : yU
+           }
+         }], RU && gU(yU.prototype, RU), DU && gU(yU, DU), Object.defineProperty(yU, "prototype", {
+           writable: !1
+         }), yU;
+         var yU, RU, DU
+       }(qU.PureComponent);
+     SU(XU, "displayName", "Brush"), SU(XU, "defaultProps", {
+       height: 40,
+       travellerWidth: 5,
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1572-L1583` → after: `L8564-L9015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L8564-L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L8564-L9015) · [Before (L1572-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1572-L1583)

```diff
-       "Pink Bed|meta|rot3": {
-         positions: [{
-           block: "Pink Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       leaveTimeOut: 1e3,
+       alwaysShowText: !1
+     });
+     var EU = yU(7604),
+       WU = yU(7677),
+       cU = yU(7693),
+       iU = yU(7707),
+       fU = yU(7713),
+       Uo = yU(6897);
+ 
+     function oo() {
+       return oo = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var oU = 1; oU < arguments.length; oU++) {
+           var yU = arguments[oU];
+           for (var qU in yU) Object.prototype.hasOwnProperty.call(yU, qU) && (UU[qU] = yU[qU])
+         }
+ ... (436 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1585-L1596` → after: `L9017-L9568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9017-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L9017-L9568) · [Before (L1585-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1585-L1596)

```diff
-       "Pink Bed|meta|rot4": {
-         positions: [{
-           block: "Pink Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       Ao = yU(7702),
+       Ho = yU(6922),
+       bo = yU(32),
+       xo = new(yU.n(bo)()),
+       No = "recharts.syncMouseEvents",
+       zo = yU(6931);
+ 
+     function vo(UU) {
+       return vo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, vo(UU)
+     }
+ 
+     function to(UU, oU) {
+ ... (536 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1598-L1609` → after: `L9570-L9572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9570-L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L9570-L9572) · [Before (L1598-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1598-L1609)

```diff
-       "Gray Bed": {
-         positions: [{
-           block: "Gray Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       Yy = {
+         width: "100%",
+         height: "100%"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1611-L1622` → after: `L9574-L9607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9574-L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L9574-L9607) · [Before (L1611-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1611-L1622)

```diff
-       "Gray Bed|meta|rot2": {
-         positions: [{
-           block: "Gray Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       Qy = {
+         x: 0,
+         y: 0
+       };
+ 
+     function Ay(UU) {
+       return UU
+     }
+     var Hy = function(UU, oU) {
+       var yU = oU.graphicalItems,
+         qU = oU.dataStartIndex,
+         RU = oU.dataEndIndex,
+         DU = (null !== yU && void 0 !== yU ? yU : []).reduce((function(UU, oU) {
+           var yU = oU.props.data;
+           return yU && yU.length ? [].concat(ey(UU), ey(yU)) : UU
+         }), []);
+ ... (18 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1624-L1635` → after: `L9609-L9661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9609-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L9609-L9661) · [Before (L1624-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1624-L1635)

```diff
-       "Gray Bed|meta|rot3": {
-         positions: [{
-           block: "Gray Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       Ny = function(UU, oU, yU, qU) {
+         var RU = qU || {
+             x: UU.chartX,
+             y: UU.chartY
+           },
+           DU = function(UU, oU) {
+             return "horizontal" === oU ? UU.x : "vertical" === oU ? UU.y : "centric" === oU ? UU.angle : UU.radius
+           }(RU, yU),
+           VU = UU.orderedTooltipTicks,
+           kU = UU.tooltipAxis,
+           MU = UU.tooltipTicks,
+           ZU = (0, GU.i)(DU, VU, MU, kU);
+         if (ZU >= 0 && MU) {
+           var nU = MU[ZU] && MU[ZU].value,
+             TU = xy(UU, oU, ZU, nU),
+             hU = function(UU, oU, yU, qU) {
+ ... (37 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1637-L1648` → after: `L9663-L9747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9663-L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L9663-L9747) · [Before (L1637-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1637-L1648)

```diff
-       "Gray Bed|meta|rot4": {
-         positions: [{
-           block: "Gray Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       zy = function(UU, oU) {
+         var yU = oU.axes,
+           qU = oU.graphicalItems,
+           RU = oU.axisType,
+           VU = oU.axisIdKey,
+           kU = oU.stackGroups,
+           MU = oU.dataStartIndex,
+           nU = oU.dataEndIndex,
+           TU = UU.layout,
+           hU = UU.children,
+           PU = UU.stackOffset,
+           pU = (0, GU.bb)(TU, RU);
+         return yU.reduce((function(oU, yU) {
+           var mU, CU = void 0 !== yU.type.defaultProps ? ay(ay({}, yU.type.defaultProps), yU.props) : yU.props,
+             wU = CU.type,
+             KU = CU.dataKey,
+ ... (69 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1650-L1661` → after: `L9749-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9749-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L9749-L9813) · [Before (L1650-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1650-L1661)

```diff
-       "Light Gray Bed": {
-         positions: [{
-           block: "Light Gray Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       vy = function(UU, oU) {
+         var yU = oU.axisType,
+           qU = void 0 === yU ? "xAxis" : yU,
+           RU = oU.AxisComp,
+           DU = oU.graphicalItems,
+           VU = oU.stackGroups,
+           kU = oU.dataStartIndex,
+           MU = oU.dataEndIndex,
+           nU = UU.children,
+           hU = "".concat(qU, "Id"),
+           PU = (0, aU.f)(nU, RU),
+           pU = {};
+         return PU && PU.length ? pU = zy(UU, {
+           axes: PU,
+           graphicalItems: DU,
+           axisType: qU,
+ ... (49 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1663-L1674` → after: `L9815-L9828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9815-L9828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L9815-L9828) · [Before (L1663-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1663-L1674)

```diff
-       "Light Gray Bed|meta|rot2": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       ty = function(UU) {
+         var oU = UU.children,
+           yU = UU.defaultShowTooltip,
+           qU = (0, aU.h)(oU, XU),
+           RU = 0,
+           DU = 0;
+         return UU.data && 0 !== UU.data.length && (DU = UU.data.length - 1), qU && qU.props && (qU.props.startIndex >= 0 && (RU = qU.props.startIndex), qU.props.endIndex >= 0 && (DU = qU.props.endIndex)), {
+           chartX: 0,
+           chartY: 0,
+           dataStartIndex: RU,
+           dataEndIndex: DU,
+           activeTooltipIndex: -1,
+           isTooltipActive: Boolean(yU)
+         }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1676-L1687` → after: `L9830-L9843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9830-L9843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L9830-L9843) · [Before (L1676-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1676-L1687)

```diff
-       "Light Gray Bed|meta|rot3": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       gy = function(UU) {
+         return "horizontal" === UU ? {
+           numericAxisName: "yAxis",
+           cateAxisName: "xAxis"
+         } : "vertical" === UU ? {
+           numericAxisName: "xAxis",
+           cateAxisName: "yAxis"
+         } : "centric" === UU ? {
+           numericAxisName: "radiusAxis",
+           cateAxisName: "angleAxis"
+         } : {
+           numericAxisName: "angleAxis",
+           cateAxisName: "radiusAxis"
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1689-L1700` → after: `L9845-L9846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9845-L9846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L9845-L9846) · [Before (L1689-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1689-L1700)

```diff
-       "Light Gray Bed|meta|rot4": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       Ly = function(UU, oU) {
+         return "xAxis" === oU ? UU[oU].width : "yAxis" === oU ? UU[oU].height : void 0
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1702-L1713` → after: `L9848-L11140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9848-L11140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L9848-L11140) · [Before (L1702-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1702-L1713)

```diff
-       "Cyan Bed": {
-         positions: [{
-           block: "Cyan Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       Iy = function(UU) {
+         var oU = UU.chartName,
+           yU = UU.GraphicalChild,
+           RU = UU.defaultTooltipEventType,
+           VU = void 0 === RU ? "axis" : RU,
+           MU = UU.validateTooltipEventTypes,
+           ZU = void 0 === MU ? ["axis"] : MU,
+           nU = UU.axisComponents,
+           hU = UU.legendContent,
+           pU = UU.formatAxisMap,
+           OU = UU.defaultProps,
+           JU = function(UU, oU) {
+             var yU = oU.graphicalItems,
+               qU = oU.stackGroups,
+               RU = oU.offset,
+               VU = oU.updateId,
+ ... (1277 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1715-L1726` → after: `L11142-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L11142-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L11142-L11173) · [Before (L1715-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1715-L1726)

```diff
-       "Cyan Bed|meta|rot2": {
-         positions: [{
-           block: "Cyan Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       OU = function(UU, oU, yU) {
+         var RU, VU, kU = UU.position,
+           MU = UU.viewBox,
+           ZU = UU.offset,
+           TU = UU.className,
+           hU = MU,
+           mU = hU.cx,
+           CU = hU.cy,
+           wU = hU.innerRadius,
+           KU = hU.outerRadius,
+           FU = hU.startAngle,
+           eU = hU.endAngle,
+           lU = hU.clockWise,
+           sU = (wU + KU) / 2,
+           aU = function(UU, oU) {
+             return (0, PU.z)(oU - UU) * Math.min(Math.abs(oU - UU), 360)
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1728-L1739` → after: `L11175-L11220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R11175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L11175-L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L11175-L11220) · [Before (L1728-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1728-L1739)

```diff
-       "Cyan Bed|meta|rot3": {
-         positions: [{
-           block: "Cyan Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       JU = function(UU) {
+         var oU = UU.viewBox,
+           yU = UU.offset,
+           qU = UU.position,
+           RU = oU,
+           DU = RU.cx,
+           VU = RU.cy,
+           kU = RU.innerRadius,
+           MU = RU.outerRadius,
+           ZU = (RU.startAngle + RU.endAngle) / 2;
+         if ("outside" === qU) {
+           var nU = (0, pU.g)(DU, VU, MU + yU, ZU),
+             TU = nU.x;
+           return {
+             x: TU,
+             y: nU.y,
+ ... (30 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1741-L1752` → after: `L11222-L11336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R11222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L11222-L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L11222-L11336) · [Before (L1741-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1741-L1752)

```diff
-       "Cyan Bed|meta|rot4": {
-         positions: [{
-           block: "Cyan Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       GU = function(UU) {
+         var oU = UU.viewBox,
+           yU = UU.parentViewBox,
+           qU = UU.offset,
+           RU = UU.position,
+           DU = oU,
+           VU = DU.x,
+           kU = DU.y,
+           MU = DU.width,
+           nU = DU.height,
+           TU = nU >= 0 ? 1 : -1,
+           hU = TU * qU,
+           pU = TU > 0 ? "end" : "start",
+           mU = TU > 0 ? "start" : "end",
+           CU = MU >= 0 ? 1 : -1,
+           wU = CU * qU,
+ ... (99 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1754-L1759` → after: `L11338-L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R11338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L11338-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L11338-L11816) · [Before (L1754-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1754-L1759)

```diff
-       "Purple Bed": {
-         positions: [{
-           block: "Purple Bed",
-           x: 0,
-           y: 0,
-           z: 0
+       YU = function(UU) {
+         return "cx" in UU && (0, PU.x)(UU.cx)
+       };
+ 
+     function QU(UU) {
+       var oU, yU = UU.offset,
+         RU = lU({
+           offset: void 0 === yU ? 5 : yU
+         }, FU(UU, CU)),
+         VU = RU.viewBox,
+         MU = RU.position,
+         ZU = RU.value,
+         PU = RU.children,
+         pU = RU.content,
+         mU = RU.className,
+         wU = void 0 === mU ? "" : mU,
+ ... (463 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1761-L1772` → after: `L11818-L11867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R11818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L11818-L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L11818-L11867) · [Before (L1761-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1761-L1772)

```diff
-           block: "_Purple Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Purple Bed|meta|rot2": {
-         positions: [{
-           block: "Purple Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderItems",
+           value: function() {
+             var UU = this,
+               oU = this.props,
+               yU = oU.payload,
+               RU = oU.iconSize,
+               ZU = oU.layout,
+               TU = oU.formatter,
+               PU = oU.inactiveColor,
+               pU = {
+                 x: 0,
+                 y: 0,
+                 width: lU,
+                 height: lU
+               },
+               mU = {
+ ... (34 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1774-L1778` → after: `L11869-L12461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R11869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L11869-L12461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L11869-L12461) · [Before (L1774-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1774-L1778)

```diff
-           block: "_Purple Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+           key: "render",
+           value: function() {
+             var UU = this.props,
+               oU = UU.payload,
+               yU = UU.layout,
+               RU = UU.align;
+             if (!oU || !oU.length) return null;
+             var DU = {
+               padding: 0,
+               margin: 0,
+               textAlign: "horizontal" === yU ? RU : "left"
+             };
+             return qU.createElement("ul", {
+               className: "recharts-default-legend",
+               style: DU
+             }, this.renderItems())
+ ... (577 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1780-L1791` → after: `L12463-L12658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R12463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L12463-L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L12463-L12658) · [Before (L1780-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1780-L1791)

```diff
-       "Purple Bed|meta|rot3": {
-         positions: [{
-           block: "Purple Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       lU = Object.keys(eU),
+       sU = "NaN";
+     var rU = function() {
+       function UU(oU, yU) {
+         ! function(UU, oU) {
+           if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+         }(this, UU), this.num = oU, this.unit = yU, this.num = oU, this.unit = yU, Number.isNaN(oU) && (this.unit = ""), "" === yU || KU.test(yU) || (this.num = NaN, this.unit = ""), lU.includes(yU) && (this.num = function(UU, oU) {
+           return UU * eU[oU]
+         }(oU, yU), this.unit = "px")
+       }
+       return oU = UU, qU = [{
+         key: "parse",
+         value: function(oU) {
+           var yU, qU = hU(null !== (yU = FU.exec(oU)) && void 0 !== yU ? yU : [], 3),
+             RU = qU[1],
+             DU = qU[2];
+ ... (180 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1793-L1803` → after: `L12660-L12662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R12660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L12660-L12662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L12660-L12662) · [Before (L1793-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1793-L1803)

```diff
-       "Purple Bed|meta|rot4": {
-         positions: [{
-           block: "Purple Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
+       vU = function(UU) {
+         return [{
+           words: DU()(UU) ? [] : UU.toString().split(NU)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1806-L1817` → after: `L12665-L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R12665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L12665-L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L12665-L12737) · [Before (L1806-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1806-L1817)

```diff
-       "Blue Bed": {
-         positions: [{
-           block: "Blue Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       tU = function(UU) {
+         var oU = UU.width,
+           yU = UU.scaleToFit,
+           qU = UU.children,
+           RU = UU.style,
+           DU = UU.breakAll,
+           VU = UU.maxLines;
+         if ((oU || yU) && !MU.b.isSsr) {
+           var ZU = zU({
+             breakAll: DU,
+             children: qU,
+             style: RU
+           });
+           return ZU ? function(UU, oU, yU, qU, RU) {
+             var DU = UU.maxLines,
+               VU = UU.children,
+ ... (57 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1819-L1824` → after: `L12739-L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R12739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L12739-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L12739-L13226) · [Before (L1819-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1819-L1824)

```diff
-       "Blue Bed|meta|rot2": {
-         positions: [{
-           block: "Blue Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+       gU = "#808080",
+       LU = function(UU) {
+         var oU = UU.x,
+           yU = void 0 === oU ? 0 : oU,
+           RU = UU.y,
+           DU = void 0 === RU ? 0 : RU,
+           MU = UU.lineHeight,
+           nU = void 0 === MU ? "1em" : MU,
+           TU = UU.capHeight,
+           hU = void 0 === TU ? "0.71em" : TU,
+           PU = UU.scaleToFit,
+           pU = void 0 !== PU && PU,
+           mU = UU.textAnchor,
+           CU = void 0 === mU ? "start" : mU,
+           wU = UU.verticalAnchor,
+           KU = void 0 === wU ? "end" : wU,
+ ... (472 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1826-L1837` → after: `L13228-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13228-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13228-L13231) · [Before (L1826-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1826-L1837)

```diff
-           block: "_Blue Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Blue Bed|meta|rot3": {
-         positions: [{
-           block: "Blue Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "componentDidMount",
+           value: function() {
+             document.addEventListener("keydown", this.handleKeyDown), this.updateBBox()
+           }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1839-L1850` → after: `L13233-L13236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13233-L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13233-L13236) · [Before (L1839-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1839-L1850)

```diff
-           block: "_Blue Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Blue Bed|meta|rot4": {
-         positions: [{
-           block: "Blue Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "componentWillUnmount",
+           value: function() {
+             document.removeEventListener("keydown", this.handleKeyDown)
+           }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1852-L1863` → after: `L13238-L13242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13238-L13242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13238-L13242) · [Before (L1852-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1852-L1863)

```diff
-           block: "_Blue Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Brown Bed": {
-         positions: [{
-           block: "Brown Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "componentDidUpdate",
+           value: function() {
+             var UU, oU;
+             this.props.active && this.updateBBox(), this.state.dismissed && ((null === (UU = this.props.coordinate) || void 0 === UU ? void 0 : UU.x) === this.state.dismissedAtCoordinate.x && (null === (oU = this.props.coordinate) || void 0 === oU ? void 0 : oU.y) === this.state. … [truncated]
+           }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1865-L1869` → after: `L13244-L13516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13244-L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13244-L13516) · [Before (L1865-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1865-L1869)

```diff
-           block: "_Brown Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+           key: "render",
+           value: function() {
+             var UU = this,
+               oU = this.props,
+               yU = oU.active,
+               RU = oU.allowEscapeViewBox,
+               DU = oU.animationDuration,
+               VU = oU.animationEasing,
+               kU = oU.children,
+               MU = oU.coordinate,
+               ZU = oU.hasPayload,
+               nU = oU.isAnimationActive,
+               TU = oU.offset,
+               hU = oU.position,
+               PU = oU.reverseDirection,
+               pU = oU.useTranslate3d,
+ ... (257 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1871-L1882` → after: `L13518-L13523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13518-L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13518-L13523) · [Before (L1871-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1871-L1882)

```diff
-       "Brown Bed|meta|rot2": {
-         positions: [{
-           block: "Brown Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       animationDuration: 400,
+       animationEasing: "ease",
+       contentStyle: {},
+       coordinate: {
+         x: 0,
+         y: 0
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1884-L1895` → after: `L13525-L13534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13525-L13534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13525-L13534) · [Before (L1884-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1884-L1895)

```diff
-       "Brown Bed|meta|rot3": {
-         positions: [{
-           block: "Brown Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       cursor: !0,
+       cursorStyle: {},
+       filterNull: !0,
+       isAnimationActive: !vU.b.isSsr,
+       itemStyle: {},
+       labelStyle: {},
+       offset: 10,
+       reverseDirection: {
+         x: !1,
+         y: !1
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1897-L1908` → after: `L13536-L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13536-L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13536-L13543) · [Before (L1897-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1897-L1908)

```diff
-       "Brown Bed|meta|rot4": {
-         positions: [{
-           block: "Brown Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       separator: " : ",
+       trigger: "hover",
+       useTranslate3d: !1,
+       viewBox: {
+         x: 0,
+         y: 0,
+         height: 0,
+         width: 0
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1910-L1921` → after: `L13545-L13721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13545-L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13545-L13721) · [Before (L1910-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1910-L1921)

```diff
-       "Green Bed": {
-         positions: [{
-           block: "Green Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       wrapperStyle: {}
+     })
+   },
+   7443: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => ZU
+     });
+     var qU = yU(68),
+       RU = yU(6577),
+       DU = yU(6904),
+       VU = ["children", "className"];
+ 
+     function kU() {
+       return kU = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var oU = 1; oU < arguments.length; oU++) {
+           var yU = arguments[oU];
+ ... (161 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1923-L1934` → after: `L13723-L13730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13723-L13730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13723-L13730) · [Before (L1923-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1923-L1934)

```diff
-       "Green Bed|meta|rot2": {
-         positions: [{
-           block: "Green Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       eU = function() {
+         return (0, qU.useContext)(CU)
+       };
+     var lU = function(UU) {
+         var oU = (0, qU.useContext)(hU);
+         null == oU && (0, RU.b)(!1);
+         var yU = oU[UU];
+         return null == yU && (0, RU.b)(!1), yU
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1936-L1947` → after: `L13732-L13734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13732-L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13732-L13734) · [Before (L1936-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1936-L1947)

```diff
-       "Green Bed|meta|rot3": {
-         positions: [{
-           block: "Green Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       sU = function() {
+         var UU = (0, qU.useContext)(hU);
+         return (0, TU.m)(UU)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1949-L1960` → after: `L13736-L13740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13736-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13736-L13740) · [Before (L1949-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1949-L1960)

```diff
-       "Green Bed|meta|rot4": {
-         positions: [{
-           block: "Green Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       rU = function() {
+         var UU = (0, qU.useContext)(PU);
+         return VU()(UU, (function(UU) {
+           return MU()(UU.domain, Number.isFinite)
+         })) || (0, TU.m)(UU)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1962-L1973` → after: `L13742-L13746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13742-L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13742-L13746) · [Before (L1962-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1962-L1973)

```diff
-       "Red Bed": {
-         positions: [{
-           block: "Red Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       aU = function(UU) {
+         var oU = (0, qU.useContext)(PU);
+         null == oU && (0, RU.b)(!1);
+         var yU = oU[UU];
+         return null == yU && (0, RU.b)(!1), yU
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1975-L1986` → after: `L13748-L13749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13748-L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13748-L13749) · [Before (L1975-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1975-L1986)

```diff
-       "Red Bed|meta|rot2": {
-         positions: [{
-           block: "Red Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       OU = function() {
+         return (0, qU.useContext)(pU)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1988-L1999` → after: `L13751-L13752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13751-L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13751-L13752) · [Before (L1988-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L1988-L1999)

```diff
-       "Red Bed|meta|rot3": {
-         positions: [{
-           block: "Red Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       JU = function() {
+         return (0, qU.useContext)(mU)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2001-L2012` → after: `L13754-L13755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13754-L13755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13754-L13755) · [Before (L2001-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2001-L2012)

```diff
-       "Red Bed|meta|rot4": {
-         positions: [{
-           block: "Red Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       GU = function() {
+         return (0, qU.useContext)(KU)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2014-L2025` → after: `L13757-L13786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13757-L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13757-L13786) · [Before (L2014-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2014-L2025)

```diff
-       "Black Bed": {
-         positions: [{
-           block: "Black Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       YU = function() {
+         return (0, qU.useContext)(wU)
+       }
+   },
+   7834: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => WU
+     });
+     var qU = yU(68);
+ 
+     function RU() {}
+ 
+     function DU(UU, oU, yU) {
+       UU._context.bezierCurveTo((2 * UU._x0 + UU._x1) / 3, (2 * UU._y0 + UU._y1) / 3, (UU._x0 + 2 * UU._x1) / 3, (UU._y0 + 2 * UU._y1) / 3, (UU._x0 + 4 * UU._x1 + oU) / 6, (UU._y0 + 4 * UU._y1 + yU) / 6)
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2027-L2038` → after: `L13788-L13789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13788-L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13788-L13789) · [Before (L2027-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2027-L2038)

```diff
-       "Black Bed|meta|rot2": {
-         positions: [{
-           block: "Black Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2040-L2051` → after: `L13791-L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13791-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13791-L13792) · [Before (L2040-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2040-L2051)

```diff
-       "Black Bed|meta|rot3": {
-         positions: [{
-           block: "Black Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2053-L2064` → after: `L13794-L13800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13794-L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13794-L13800) · [Before (L2053-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2053-L2064)

```diff
-       "Black Bed|meta|rot4": {
-         positions: [{
-           block: "Black Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 3:
+             DU(this, this._x1, this._y1);
+           case 2:
+             this._context.lineTo(this._x1, this._y1)
+         }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2066-L2077` → after: `L13802-L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13802-L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13802-L13821) · [Before (L2066-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2066-L2077)

```diff
-       "Tall Grass": {
-         positions: [{
-           block: "Tall Grass",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "Tall Grass|Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       point: function(UU, oU) {
+         switch (UU = +UU, oU = +oU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, oU) : this._context.moveTo(UU, oU);
+             break;
+           case 1:
+             this._point = 2;
+             break;
+           case 2:
+             this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
+           default:
+             DU(this, UU, oU)
+         }
+         this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = oU
+       }
+     }, kU.prototype = {
+ ... (4 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2079-L2090` → after: `L13823-L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13823-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13823-L13833) · [Before (L2079-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2079-L2090)

```diff
-       "Jungle Tall Grass": {
-         positions: [{
-           block: "Jungle Tall Grass",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "Jungle Tall Grass|Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 1:
+             this._context.moveTo(this._x2, this._y2), this._context.closePath();
+             break;
+           case 2:
+             this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
+             break;
+           case 3:
+             this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4)
+         }
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2092-L2103` → after: `L13835-L13853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13835-L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13835-L13853) · [Before (L2092-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2092-L2103)

```diff
-       "White Strongbed": {
-         positions: [{
-           block: "White Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       point: function(UU, oU) {
+         switch (UU = +UU, oU = +oU, this._point) {
+           case 0:
+             this._point = 1, this._x2 = UU, this._y2 = oU;
+             break;
+           case 1:
+             this._point = 2, this._x3 = UU, this._y3 = oU;
+             break;
+           case 2:
+             this._point = 3, this._x4 = UU, this._y4 = oU, this._context.moveTo((this._x0 + 4 * this._x1 + UU) / 6, (this._y0 + 4 * this._y1 + oU) / 6);
+             break;
+           default:
+             DU(this, UU, oU)
+         }
+         this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = oU
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2105-L2116` → after: `L13855-L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13855-L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13855-L13856) · [Before (L2105-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2105-L2116)

```diff
-       "White Strongbed|meta|rot2": {
-         positions: [{
-           block: "White Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2118-L2129` → after: `L13858-L13859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13858-L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13858-L13859) · [Before (L2118-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2118-L2129)

```diff
-       "White Strongbed|meta|rot3": {
-         positions: [{
-           block: "White Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2131-L2142` → after: `L13861-L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13861-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13861-L13862) · [Before (L2131-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2131-L2142)

```diff
-       "White Strongbed|meta|rot4": {
-         positions: [{
-           block: "White Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         (this._line || 0 !== this._line && 3 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2144-L2155` → after: `L13864-L13990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13864-L13990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13864-L13990) · [Before (L2144-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2144-L2155)

```diff
-       "Orange Strongbed": {
-         positions: [{
-           block: "Orange Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       point: function(UU, oU) {
+         switch (UU = +UU, oU = +oU, this._point) {
+           case 0:
+             this._point = 1;
+             break;
+           case 1:
+             this._point = 2;
+             break;
+           case 2:
+             this._point = 3;
+             var yU = (this._x0 + 4 * this._x1 + UU) / 6,
+               qU = (this._y0 + 4 * this._y1 + oU) / 6;
+             this._line ? this._context.lineTo(yU, qU) : this._context.moveTo(yU, qU);
+             break;
+           case 3:
+             this._point = 4;
+ ... (111 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2157-L2168` → after: `L13992-L13993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13992-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13992-L13993) · [Before (L2157-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2157-L2168)

```diff
-       "Orange Strongbed|meta|rot2": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         this._point && this._context.closePath()
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2170-L2181` → after: `L13995-L14000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R13995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L13995-L14000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L13995-L14000) · [Before (L2170-L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2170-L2181)

```diff
-       "Orange Strongbed|meta|rot3": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, oU) {
+         UU = +UU, oU = +oU, this._point ? this._context.lineTo(UU, oU) : (this._point = 1, this._context.moveTo(UU, oU))
+       }
+     }, TU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2183-L2194` → after: `L14002-L14003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14002-L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14002-L14003) · [Before (L2183-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2183-L2194)

```diff
-       "Orange Strongbed|meta|rot4": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2196-L2207` → after: `L14005-L14006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14005-L14006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14005-L14006) · [Before (L2196-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2196-L2207)

```diff
-       "Magenta Strongbed": {
-         positions: [{
-           block: "Magenta Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineStart: function() {
+         this._point = 0
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2209-L2220` → after: `L14008-L14009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14008-L14009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14008-L14009) · [Before (L2209-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2209-L2220)

```diff
-       "Magenta Strongbed|meta|rot2": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2222-L2233` → after: `L14011-L14024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14011-L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14011-L14024) · [Before (L2222-L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2222-L2233)

```diff
-       "Magenta Strongbed|meta|rot3": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, oU) {
+         switch (UU = +UU, oU = +oU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, oU) : this._context.moveTo(UU, oU);
+             break;
+           case 1:
+             this._point = 2;
+           default:
+             this._context.lineTo(UU, oU)
+         }
+       }
+     }, wU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2235-L2246` → after: `L14026-L14027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14026-L14027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14026-L14027) · [Before (L2235-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2235-L2246)

```diff
-       "Magenta Strongbed|meta|rot4": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2248-L2259` → after: `L14029-L14030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14029-L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14029-L14030) · [Before (L2248-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2248-L2259)

```diff
-       "Light Blue Strongbed": {
-         positions: [{
-           block: "Light Blue Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2261-L2272` → after: `L14032-L14039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14032-L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14032-L14039) · [Before (L2261-L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2261-L2272)

```diff
-       "Light Blue Strongbed|meta|rot2": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 2:
+             this._context.lineTo(this._x1, this._y1);
+             break;
+           case 3:
+             CU(this, this._t0, mU(this, this._t0))
+         }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2274-L2285` → after: `L14041-L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14041-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14041-L14064) · [Before (L2274-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2274-L2285)

```diff
-       "Light Blue Strongbed|meta|rot3": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, oU) {
+         var yU = NaN;
+         if (oU = +oU, (UU = +UU) !== this._x1 || oU !== this._y1) {
+           switch (this._point) {
+             case 0:
+               this._point = 1, this._line ? this._context.lineTo(UU, oU) : this._context.moveTo(UU, oU);
+               break;
+             case 1:
+               this._point = 2;
+               break;
+             case 2:
+               this._point = 3, CU(this, mU(this, yU = pU(this, UU, oU)), yU);
+               break;
+             default:
+               CU(this, this._t0, yU = pU(this, UU, oU))
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2287-L2298` → after: `L14066-L14067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14066-L14067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14066-L14067) · [Before (L2287-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2287-L2298)

```diff
-       "Light Blue Strongbed|meta|rot4": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       closePath: function() {
+         this._context.closePath()
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2300-L2311` → after: `L14069-L14070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14069-L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14069-L14070) · [Before (L2300-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2300-L2311)

```diff
-       "Yellow Strongbed": {
-         positions: [{
-           block: "Yellow Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineTo: function(UU, oU) {
+         this._context.lineTo(oU, UU)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2313-L2324` → after: `L14072-L14077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14072-L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14072-L14077) · [Before (L2313-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2313-L2324)

```diff
-       "Yellow Strongbed|meta|rot2": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       bezierCurveTo: function(UU, oU, yU, qU, RU, DU) {
+         this._context.bezierCurveTo(oU, UU, qU, yU, DU, RU)
+       }
+     }, eU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2326-L2337` → after: `L14079-L14080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14079-L14080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14079-L14080) · [Before (L2326-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2326-L2337)

```diff
-       "Yellow Strongbed|meta|rot3": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2339-L2350` → after: `L14082-L14083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14082-L14083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14082-L14083) · [Before (L2339-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2339-L2350)

```diff
-       "Yellow Strongbed|meta|rot4": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineStart: function() {
+         this._x = [], this._y = []
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2352-L2363` → after: `L14085-L14093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14085-L14093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14085-L14093) · [Before (L2352-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2352-L2363)

```diff
-       "Lime Strongbed": {
-         positions: [{
-           block: "Lime Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineEnd: function() {
+         var UU = this._x,
+           oU = this._y,
+           yU = UU.length;
+         if (yU)
+           if (this._line ? this._context.lineTo(UU[0], oU[0]) : this._context.moveTo(UU[0], oU[0]), 2 === yU) this._context.lineTo(UU[1], oU[1]);
+           else
+             for (var qU = lU(UU), RU = lU(oU), DU = 0, VU = 1; VU < yU; ++DU, ++VU) this._context.bezierCurveTo(qU[0][DU], RU[0][DU], qU[1][DU], RU[1][DU], UU[VU], oU[VU]);
+         (this._line || 0 !== this._line && 1 === yU) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2365-L2376` → after: `L14095-L14100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14095-L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14095-L14100) · [Before (L2365-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2365-L2376)

```diff
-       "Lime Strongbed|meta|rot2": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, oU) {
+         this._x.push(+UU), this._y.push(+oU)
+       }
+     }, sU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2378-L2389` → after: `L14102-L14103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14102-L14103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14102-L14103) · [Before (L2378-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2378-L2389)

```diff
-       "Lime Strongbed|meta|rot3": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2391-L2402` → after: `L14105-L14106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14105-L14106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14105-L14106) · [Before (L2391-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2391-L2402)

```diff
-       "Lime Strongbed|meta|rot4": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineStart: function() {
+         this._x = this._y = NaN, this._point = 0
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2404-L2415` → after: `L14108-L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14108-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14108-L14109) · [Before (L2404-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2404-L2415)

```diff
-       "Pink Strongbed": {
-         positions: [{
-           block: "Pink Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineEnd: function() {
+         0 < this._t && this._t < 1 && 2 === this._point && this._context.lineTo(this._x, this._y), (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2417-L2428` → after: `L14111-L14326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14111-L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14111-L14326) · [Before (L2417-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2417-L2428)

```diff
-       "Pink Strongbed|meta|rot2": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, oU) {
+         switch (UU = +UU, oU = +oU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, oU) : this._context.moveTo(UU, oU);
+             break;
+           case 1:
+             this._point = 2;
+           default:
+             if (this._t <= 0) this._context.lineTo(this._x, oU), this._context.lineTo(UU, oU);
+             else {
+               var yU = this._x * (1 - this._t) + UU * this._t;
+               this._context.lineTo(yU, this._y), this._context.lineTo(yU, oU)
+             }
+         }
+         this._x = UU, this._y = oU
+       }
+ ... (200 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2430-L2441` → after: `L14328-L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14328-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14328-L14329) · [Before (L2430-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2430-L2441)

```diff
-       "Pink Strongbed|meta|rot3": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       dU = function(UU) {
+         return UU.x === +UU.x && UU.y === +UU.y
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2443-L2454` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14331-L14332) · [Before (L2443-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2443-L2454)

```diff
-       "Pink Strongbed|meta|rot4": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       uU = function(UU) {
+         return UU.x
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2456-L2467` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14334-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14334-L14335) · [Before (L2456-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2456-L2467)

```diff
-       "Gray Strongbed": {
-         positions: [{
-           block: "Gray Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       XU = function(UU) {
+         return UU.y
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2469-L2480` → after: `L14337-L14369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14337-L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14337-L14369) · [Before (L2469-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2469-L2480)

```diff
-       "Gray Strongbed|meta|rot2": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       EU = function(UU) {
+         var oU, yU = UU.type,
+           qU = void 0 === yU ? "linear" : yU,
+           RU = UU.points,
+           DU = void 0 === RU ? [] : RU,
+           VU = UU.baseLine,
+           kU = UU.layout,
+           MU = UU.connectNulls,
+           ZU = void 0 !== MU && MU,
+           nU = function(UU, oU) {
+             if (xU()(UU)) return UU;
+             var yU = "curve".concat(HU()(UU));
+             return "curveMonotone" !== yU && "curveBump" !== yU || !oU ? SU[yU] || hU : SU["".concat(yU).concat("vertical" === oU ? "Y" : "X")]
+           }(qU, kU),
+           TU = ZU ? DU.filter((function(UU) {
+             return dU(UU)
+ ... (17 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2482-L2493` → after: `L14371-L14544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14371-L14544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14371-L14544) · [Before (L2482-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2482-L2493)

```diff
-       "Gray Strongbed|meta|rot3": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       WU = function(UU) {
+         var oU = UU.className,
+           yU = UU.points,
+           RU = UU.path,
+           DU = UU.pathRef;
+         if ((!yU || !yU.length) && !RU) return null;
+         var VU = yU && yU.length ? EU(UU) : RU;
+         return qU.createElement("path", LU({}, (0, vU.c)(UU, !1), (0, zU.m)(UU), {
+           className: (0, NU.e)("recharts-curve", oU),
+           d: VU,
+           ref: DU
+         }))
+       }
+   },
+   7581: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (158 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2495-L2506` → after: `L14546-L14561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14546-L14561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14546-L14561) · [Before (L2495-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2495-L2506)

```diff
-       "Gray Strongbed|meta|rot4": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       mU = function(UU, oU) {
+         if (!UU || !oU) return !1;
+         var yU = UU.x,
+           qU = UU.y,
+           RU = oU.x,
+           DU = oU.y,
+           VU = oU.width,
+           kU = oU.height;
+         if (Math.abs(VU) > 0 && Math.abs(kU) > 0) {
+           var MU = Math.min(RU, RU + VU),
+             ZU = Math.max(RU, RU + VU),
+             nU = Math.min(DU, DU + kU),
+             TU = Math.max(DU, DU + kU);
+           return yU >= MU && yU <= ZU && qU >= nU && qU <= TU
+         }
+         return !1
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2508-L2519` → after: `L14563-L14573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14563-L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14563-L14573) · [Before (L2508-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2508-L2519)

```diff
-       "Light Gray Strongbed": {
-         positions: [{
-           block: "Light Gray Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       CU = {
+         x: 0,
+         y: 0,
+         width: 0,
+         height: 0,
+         radius: 0,
+         isAnimationActive: !1,
+         isUpdateAnimationActive: !1,
+         animationBegin: 0,
+         animationDuration: 1500,
+         animationEasing: "ease"
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2521-L2532` → after: `L14575-L14762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14575-L14762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14575-L14762) · [Before (L2521-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2521-L2532)

```diff
-       "Light Gray Strongbed|meta|rot2": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       wU = function(UU) {
+         var oU = hU(hU({}, CU), UU),
+           yU = (0, qU.useRef)(),
+           kU = ZU((0, qU.useState)(-1), 2),
+           nU = kU[0],
+           TU = kU[1];
+         (0, qU.useEffect)((function() {
+           if (yU.current && yU.current.getTotalLength) try {
+             var UU = yU.current.getTotalLength();
+             UU && TU(UU)
+           } catch (oU) {}
+         }), []);
+         var PU = oU.x,
+           mU = oU.y,
+           wU = oU.width,
+           KU = oU.height,
+ ... (172 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2534-L2545` → after: `L14764-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14764-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14764-L14898) · [Before (L2534-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2534-L2545)

```diff
-       "Light Gray Strongbed|meta|rot3": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       CU = function(UU) {
+         var oU = TU(TU({}, mU), UU),
+           yU = oU.cx,
+           VU = oU.cy,
+           MU = oU.innerRadius,
+           nU = oU.outerRadius,
+           hU = oU.cornerRadius,
+           CU = oU.forceCornerRadius,
+           wU = oU.cornerIsExternal,
+           KU = oU.startAngle,
+           FU = oU.endAngle,
+           eU = oU.className;
+         if (nU < MU || KU === FU) return null;
+         var lU, sU = (0, RU.e)("recharts-sector", eU),
+           rU = nU - MU,
+           aU = (0, kU.p)(hU, rU, 0, !0);
+ ... (119 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2547-L2558` → after: `L14900-L14904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14900-L14904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14900-L14904) · [Before (L2547-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2547-L2558)

```diff
-       "Light Gray Strongbed|meta|rot4": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       hU = {
+         draw(UU, oU) {
+           const yU = MU(oU / 5) / 2;
+           UU.moveTo(-3 * yU, -yU), UU.lineTo(-yU, -yU), UU.lineTo(-yU, -3 * yU), UU.lineTo(yU, -3 * yU), UU.lineTo(yU, -yU), UU.lineTo(3 * yU, -yU), UU.lineTo(3 * yU, yU), UU.lineTo(yU, yU), UU.lineTo(yU, 3 * yU), UU.lineTo(-yU, 3 * yU), UU.lineTo(-yU, yU), UU.lineTo(-3 * yU, yU) … [truncated]
+         }
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2560-L2571` → after: `L14906-L14913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14906-L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14906-L14913) · [Before (L2560-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2560-L2571)

```diff
-       "Cyan Strongbed": {
-         positions: [{
-           block: "Cyan Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       PU = MU(1 / 3),
+       pU = 2 * PU,
+       mU = {
+         draw(UU, oU) {
+           const yU = MU(oU / pU),
+             qU = yU * PU;
+           UU.moveTo(0, -yU), UU.lineTo(qU, 0), UU.lineTo(0, yU), UU.lineTo(-qU, 0), UU.closePath()
+         }
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2573-L2584` → after: `L14915-L14920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14915-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14915-L14920) · [Before (L2573-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2573-L2584)

```diff
-       "Cyan Strongbed|meta|rot2": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       CU = {
+         draw(UU, oU) {
+           const yU = MU(oU),
+             qU = -yU / 2;
+           UU.rect(qU, qU, yU, yU)
+         }
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2586-L2597` → after: `L14922-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14922-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14922-L14938) · [Before (L2586-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2586-L2597)

```diff
-       "Cyan Strongbed|meta|rot3": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       wU = kU(ZU / 10) / kU(7 * ZU / 10),
+       KU = kU(nU / 10) * wU,
+       FU = -VU(nU / 10) * wU,
+       eU = {
+         draw(UU, oU) {
+           const yU = MU(.8908130915292852 * oU),
+             qU = KU * yU,
+             RU = FU * yU;
+           UU.moveTo(0, -yU), UU.lineTo(qU, RU);
+           for (let DU = 1; DU < 5; ++DU) {
+             const oU = nU * DU / 5,
+               MU = VU(oU),
+               ZU = kU(oU);
+             UU.lineTo(ZU * yU, -MU * yU), UU.lineTo(MU * qU - ZU * RU, ZU * qU + MU * RU)
+           }
+           UU.closePath()
+ ... (1 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2599-L2610` → after: `L14940-L14945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14940-L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14940-L14945) · [Before (L2599-L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2599-L2610)

```diff
-       "Cyan Strongbed|meta|rot4": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lU = MU(3),
+       sU = {
+         draw(UU, oU) {
+           const yU = -MU(oU / (3 * lU));
+           UU.moveTo(0, 2 * yU), UU.lineTo(-lU * yU, -yU), UU.lineTo(lU * yU, -yU), UU.closePath()
+         }
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2612-L2623` → after: `L14947-L15056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14947-L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L14947-L15056) · [Before (L2612-L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2612-L2623)

```diff
-       "Purple Strongbed": {
-         positions: [{
-           block: "Purple Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       rU = -.5,
+       aU = MU(3) / 2,
+       OU = 1 / MU(12),
+       JU = 3 * (OU / 2 + 1),
+       GU = {
+         draw(UU, oU) {
+           const yU = MU(oU / JU),
+             qU = yU / 2,
+             RU = yU * OU,
+             DU = qU,
+             VU = yU * OU + yU,
+             kU = -DU,
+             ZU = VU;
+           UU.moveTo(qU, RU), UU.lineTo(DU, VU), UU.lineTo(kU, ZU), UU.lineTo(rU * qU - aU * RU, aU * qU + rU * RU), UU.lineTo(rU * DU - aU * VU, aU * DU + rU * VU), UU.lineTo(rU * kU - aU * ZU, aU * kU + rU * ZU), UU.lineTo(rU * qU + aU * RU, rU * RU - aU * qU), UU.lineTo(rU * DU … [truncated]
+         }
+       };
+ ... (94 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2625-L2636` → after: `L15058-L15255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15058-L15255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15058-L15255) · [Before (L2625-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2625-L2636)

```diff
-       "Purple Strongbed|meta|rot2": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       IU = Math.PI / 180,
+       BU = function(UU) {
+         var oU = UU.type,
+           yU = void 0 === oU ? "circle" : oU,
+           RU = UU.size,
+           VU = void 0 === RU ? 64 : RU,
+           kU = UU.sizeType,
+           MU = void 0 === kU ? "area" : kU,
+           ZU = vU(vU({}, gU(UU, xU)), {}, {
+             type: yU,
+             size: VU,
+             sizeType: MU
+           }),
+           nU = ZU.className,
+           hU = ZU.cx,
+           PU = ZU.cy,
+ ... (182 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2638-L2649` → after: `L15257-L15266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15257-L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15257-L15266) · [Before (L2638-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2638-L2649)

```diff
-       "Purple Strongbed|meta|rot3": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       aU = {
+         x: 0,
+         y: 0,
+         upperWidth: 0,
+         lowerWidth: 0,
+         height: 0,
+         isUpdateAnimationActive: !1,
+         animationBegin: 0,
+         animationDuration: 1500,
+         animationEasing: "ease"
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2651-L2662` → after: `L15268-L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15268-L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15268-L15333) · [Before (L2651-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2651-L2662)

```diff
-       "Purple Strongbed|meta|rot4": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       OU = function(UU) {
+         var oU = lU(lU({}, aU), UU),
+           yU = (0, qU.useRef)(),
+           RU = KU((0, qU.useState)(-1), 2),
+           DU = RU[0],
+           VU = RU[1];
+         (0, qU.useEffect)((function() {
+           if (yU.current && yU.current.getTotalLength) try {
+             var UU = yU.current.getTotalLength();
+             UU && VU(UU)
+           } catch (oU) {}
+         }), []);
+         var kU = oU.x,
+           MU = oU.y,
+           ZU = oU.upperWidth,
+           nU = oU.lowerWidth,
+ ... (50 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2664-L2675` → after: `L15335-L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15335-L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15335-L15660) · [Before (L2664-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2664-L2675)

```diff
-       "Blue Strongbed": {
-         positions: [{
-           block: "Blue Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       JU = yU(7790),
+       GU = yU(7443),
+       YU = yU(7528),
+       QU = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];
+ 
+     function AU(UU) {
+       return AU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, AU(UU)
+     }
+ 
+     function HU(UU, oU) {
+       if (null == UU) return {};
+       var yU, qU, RU = function(UU, oU) {
+ ... (310 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2677-L2688` → after: `L15662-L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15662-L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15662-L15672) · [Before (L2677-L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2677-L2688)

```diff
-       "Blue Strongbed|meta|rot2": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       KU = function(UU, oU) {
+         var yU = UU.x,
+           qU = UU.y,
+           RU = oU.x,
+           DU = oU.y;
+         return {
+           x: Math.min(yU, RU),
+           y: Math.min(qU, DU),
+           width: Math.abs(RU - yU),
+           height: Math.abs(DU - qU)
+         }
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2690-L2695` → after: `L15674-L15681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15674-L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15674-L15681) · [Before (L2690-L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2690-L2695)

```diff
-       "Blue Strongbed|meta|rot3": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+       FU = function(UU) {
+         var oU = UU.x1,
+           yU = UU.y1,
+           qU = UU.x2,
+           RU = UU.y2;
+         return KU({
+           x: oU,
+           y: yU
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2697-L2701` → after: `L15683-L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15683-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15683-L15685) · [Before (L2697-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2697-L2701)

```diff
-           block: "_Blue Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+           x: qU,
+           y: RU
+         })
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2703-L2708` → after: `L15687-L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15687-L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15687-L15697) · [Before (L2703-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2703-L2708)

```diff
-       "Blue Strongbed|meta|rot4": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+       eU = function() {
+         function UU(oU) {
+           ! function(UU, oU) {
+             if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+           }(this, UU), this.scale = oU
+         }
+         return oU = UU, yU = [{
+           key: "domain",
+           get: function() {
+             return this.scale.domain
+           }
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2710-L2721` → after: `L15699-L15702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15699-L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15699-L15702) · [Before (L2710-L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2710-L2721)

```diff
-           block: "_Blue Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Brown Strongbed": {
-         positions: [{
-           block: "Brown Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "range",
+           get: function() {
+             return this.scale.range
+           }
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2723-L2734` → after: `L15704-L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15704-L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15704-L15707) · [Before (L2723-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2723-L2734)

```diff
-           block: "_Brown Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Brown Strongbed|meta|rot2": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "rangeMin",
+           get: function() {
+             return this.range()[0]
+           }
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2736-L2747` → after: `L15709-L15712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15709-L15712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15709-L15712) · [Before (L2736-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2736-L2747)

```diff
-           block: "_Brown Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Brown Strongbed|meta|rot3": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "rangeMax",
+           get: function() {
+             return this.range()[1]
+           }
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2749-L2760` → after: `L15714-L15717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15714-L15717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15714-L15717) · [Before (L2749-L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2749-L2760)

```diff
-           block: "_Brown Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Brown Strongbed|meta|rot4": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "bandwidth",
+           get: function() {
+             return this.scale.bandwidth
+           }
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2762-L2773` → after: `L15719-L15742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15719-L15742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15719-L15742) · [Before (L2762-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2762-L2773)

```diff
-           block: "_Brown Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Green Strongbed": {
-         positions: [{
-           block: "Green Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "apply",
+           value: function(UU) {
+             var oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+               yU = oU.bandAware,
+               qU = oU.position;
+             if (void 0 !== UU) {
+               if (qU) switch (qU) {
+                 case "start":
+                 default:
+                   return this.scale(UU);
+                 case "middle":
+                   var RU = this.bandwidth ? this.bandwidth() / 2 : 0;
+                   return this.scale(UU) + RU;
+                 case "end":
+                   var DU = this.bandwidth ? this.bandwidth() : 0;
+                   return this.scale(UU) + DU
+ ... (8 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2775-L2779` → after: `L15744-L16227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15744-L16227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L15744-L16227) · [Before (L2775-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2775-L2779)

```diff
-           block: "_Green Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+           key: "isInRange",
+           value: function(UU) {
+             var oU = this.range(),
+               yU = oU[0],
+               qU = oU[oU.length - 1];
+             return yU <= qU ? UU >= yU && UU <= qU : UU >= qU && UU <= yU
+           }
+         }], qU = [{
+           key: "create",
+           value: function(oU) {
+             return new UU(oU)
+           }
+         }], yU && hU(oU.prototype, yU), qU && hU(oU, qU), Object.defineProperty(oU, "prototype", {
+           writable: !1
+         }), oU;
+         var oU, yU, qU
+ ... (468 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2781-L2792` → after: `L16229-L16230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16229-L16230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16229-L16230) · [Before (L2781-L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2781-L2792)

```diff
-       "Green Strongbed|meta|rot2": {
-         positions: [{
-           block: "Green Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       displayable() {
+         return this.rgb().displayable()
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2794-L2805` → after: `L16232-L16235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16232-L16235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16232-L16235) · [Before (L2794-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2794-L2805)

```diff
-       "Green Strongbed|meta|rot3": {
-         positions: [{
-           block: "Green Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       hex: vU,
+       formatHex: vU,
+       formatHex8: function() {
+         return this.rgb().formatHex8()
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2807-L2818` → after: `L16237-L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16237-L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16237-L16238) · [Before (L2807-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2807-L2818)

```diff
-       "Green Strongbed|meta|rot4": {
-         positions: [{
-           block: "Green Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       formatHsl: function() {
+         return cU(this).formatHsl()
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2820-L2831` → after: `L16240-L16244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16240-L16244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16240-L16244) · [Before (L2820-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2820-L2831)

```diff
-       "Red Strongbed": {
-         positions: [{
-           block: "Red Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       formatRgb: tU,
+       toString: tU
+     }), eU(jU, BU, lU(sU, {
+       brighter(UU) {
+         return UU = null == UU ? aU : Math.pow(aU, UU), new jU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2833-L2844` → after: `L16246-L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16246-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16246-L16247) · [Before (L2833-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2833-L2844)

```diff
-       "Red Strongbed|meta|rot2": {
-         positions: [{
-           block: "Red Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       darker(UU) {
+         return UU = null == UU ? rU : Math.pow(rU, UU), new jU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2846-L2857` → after: `L16249-L16250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16249-L16250) · [Before (L2846-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2846-L2857)

```diff
-       "Red Strongbed|meta|rot3": {
-         positions: [{
-           block: "Red Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       rgb() {
+         return this
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2859-L2870` → after: `L16252-L16253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16252-L16253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16252-L16253) · [Before (L2859-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2859-L2870)

```diff
-       "Red Strongbed|meta|rot4": {
-         positions: [{
-           block: "Red Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       clamp() {
+         return new jU(XU(this.r), XU(this.g), XU(this.b), uU(this.opacity))
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2872-L2883` → after: `L16255-L16256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16255-L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16255-L16256) · [Before (L2872-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2872-L2883)

```diff
-       "Black Strongbed": {
-         positions: [{
-           block: "Black Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       displayable() {
+         return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2885-L2896` → after: `L16258-L16261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16258-L16261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16258-L16261) · [Before (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2885-L2896)

```diff
-       "Black Strongbed|meta|rot2": {
-         positions: [{
-           block: "Black Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       hex: SU,
+       formatHex: SU,
+       formatHex8: function() {
+         return `#${EU(this.r)}${EU(this.g)}${EU(this.b)}${EU(255*(isNaN(this.opacity)?1:this.opacity))}`
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2898-L2909` → after: `L16263-L16590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16263-L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16263-L16590) · [Before (L2898-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2898-L2909)

```diff
-       "Black Strongbed|meta|rot3": {
-         positions: [{
-           block: "Black Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       formatRgb: dU,
+       toString: dU
+     })), eU(iU, (function(UU, oU, yU, qU) {
+       return 1 === arguments.length ? cU(UU) : new iU(UU, oU, yU, null == qU ? 1 : qU)
+     }), lU(sU, {
+       brighter(UU) {
+         return UU = null == UU ? aU : Math.pow(aU, UU), new iU(this.h, this.s, this.l * UU, this.opacity)
+       },
+       darker(UU) {
+         return UU = null == UU ? rU : Math.pow(rU, UU), new iU(this.h, this.s, this.l * UU, this.opacity)
+       },
+       rgb() {
+         var UU = this.h % 360 + 360 * (this.h < 0),
+           oU = isNaN(UU) || isNaN(this.s) ? 0 : this.s,
+           yU = this.l,
+           qU = yU + (yU < .5 ? yU : 1 - yU) * oU,
+ ... (312 more added lines; see GitHub link above)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2911-L2922` → after: `L16592-L16605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16592-L16605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16592-L16605) · [Before (L2911-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2911-L2922)

```diff
-       "Black Strongbed|meta|rot4": {
-         positions: [{
-           block: "Black Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       e: (UU, oU) => UU.toExponential(oU),
+       f: (UU, oU) => UU.toFixed(oU),
+       g: (UU, oU) => UU.toPrecision(oU),
+       o: UU => Math.round(UU).toString(8),
+       p: (UU, oU) => vo(100 * UU, oU),
+       r: vo,
+       s: function(UU, oU) {
+         var yU = No(UU, oU);
+         if (!yU) return Qo = void 0, UU.toPrecision(oU);
+         var qU = yU[0],
+           RU = yU[1],
+           DU = RU - (Qo = 3 * Math.max(-8, Math.min(8, Math.floor(RU / 3)))) + 1,
+           VU = qU.length;
+         return DU === VU ? qU : DU > VU ? qU + new Array(DU - VU + 1).join("0") : DU > 0 ? qU.slice(0, DU) + "." + qU.slice(DU) : "0." + new Array(1 - DU).join("0") + No(UU, Math.max(0, oU + DU - 1))[0]
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2924-L2935` → after: `L16607-L17392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16607-L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L16607-L17392) · [Before (L2924-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2924-L2935)

```diff
-       "Leaf Bed": {
-         positions: [{
-           block: "Leaf Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       X: UU => Math.round(UU).toString(16).toUpperCase(),
+       x: UU => Math.round(UU).toString(16)
+     };
+ 
+     function go(UU) {
+       return UU
+     }
+     var Lo, Io, Bo, jo = Array.prototype.map,
+       So = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
+ 
+     function uo(UU) {
+       var oU, yU, qU = void 0 === UU.grouping || void 0 === UU.thousands ? go : (oU = jo.call(UU.grouping, Number), yU = UU.thousands + "", function(UU, qU) {
+           for (var RU = UU.length, DU = [], VU = 0, kU = oU[0], MU = 0; RU > 0 && kU > 0 && (MU + kU + 1 > qU && (kU = Math.max(1, qU - MU)), DU.push(UU.substring(RU -= kU, RU + kU)), !((MU += kU + 1) > qU));) kU = oU[VU = (VU + 1) % oU.length];
+           return DU.reverse().join(yU)
+         }),
+         RU = void 0 === UU.currency ? "" : UU.currency[0] + "",
+ ... (770 more added lines; see GitHub link above)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2937-L2948` → after: `L17394-L18214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R17394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L17394-L18214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L17394-L18214) · [Before (L2937-L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2937-L2948)

```diff
-       "Leaf Bed|meta|rot2": {
-         positions: [{
-           block: "Leaf Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       Aq = /^\s*\d+/,
+       Hq = /^%/,
+       bq = /[\\^$*+?|[\]().{}]/g;
+ 
+     function xq(UU, oU, yU) {
+       var qU = UU < 0 ? "-" : "",
+         RU = (qU ? -UU : UU) + "",
+         DU = RU.length;
+       return qU + (DU < yU ? new Array(yU - DU + 1).join(oU) + RU : RU)
+     }
+ 
+     function Nq(UU) {
+       return UU.replace(bq, "\\$&")
+     }
+ 
+     function zq(UU) {
+ ... (805 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2950-L2961` → after: `L18216-L18217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18216-L18217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18216-L18217) · [Before (L2950-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2950-L2961)

```diff
-       "Leaf Bed|meta|rot3": {
-         positions: [{
-           block: "Leaf Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       WD = {
+         "@@functional/placeholder": !0
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2963-L2974` → after: `L18219-L18220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18219-L18220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18219-L18220) · [Before (L2963-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2963-L2974)

```diff
-       "Leaf Bed|meta|rot4": {
-         positions: [{
-           block: "Leaf Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       cD = function(UU) {
+         return UU === WD
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2976-L2987` → after: `L18222-L18225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18222-L18225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18222-L18225) · [Before (L2976-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2976-L2987)

```diff
-       "Vending Machine": {
-         positions: [{
-           block: "Vending Machine",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       iD = function(UU) {
+         return function oU() {
+           return 0 === arguments.length || 1 === arguments.length && cD(arguments.length <= 0 ? void 0 : arguments[0]) ? oU : UU.apply(void 0, arguments)
+         }
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2989-L3000` → after: `L18227-L18240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18227-L18240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18227-L18240) · [Before (L2989-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L2989-L3000)

```diff
-       "Vending Machine|meta|rot2": {
-         positions: [{
-           block: "Vending Machine|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot2",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       fD = function UU(oU, yU) {
+         return 1 === oU ? yU : iD((function() {
+           for (var qU = arguments.length, RU = new Array(qU), DU = 0; DU < qU; DU++) RU[DU] = arguments[DU];
+           var VU = RU.filter((function(UU) {
+             return UU !== WD
+           })).length;
+           return VU >= oU ? yU.apply(void 0, RU) : UU(oU - VU, iD((function() {
+             for (var UU = arguments.length, oU = new Array(UU), qU = 0; qU < UU; qU++) oU[qU] = arguments[qU];
+             var DU = RU.map((function(UU) {
+               return cD(UU) ? oU.shift() : UU
+             }));
+             return yU.apply(void 0, uD(DU).concat(oU))
+           })))
+         }))
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3002-L3013` → after: `L18242-L18243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18242-L18243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18242-L18243) · [Before (L3002-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3002-L3013)

```diff
-       "Vending Machine|meta|rot3": {
-         positions: [{
-           block: "Vending Machine|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       UV = function(UU) {
+         return fD(UU.length, UU)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3015-L3026` → after: `L18245-L18247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18245-L18247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18245-L18247) · [Before (L3015-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3015-L3026)

```diff
-       "Vending Machine|meta|rot4": {
-         positions: [{
-           block: "Vending Machine|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot4",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       oV = function(UU, oU) {
+         for (var yU = [], qU = UU; qU < oU; ++qU) yU[qU - UU] = qU;
+         return yU
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3028-L3100` → after: `L18249-L18264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18249-L18264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18249-L18264) · [Before (L3028-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3028-L3100)

```diff
-       ...SV("White"),
-       ...SV("Orange"),
-       ...SV("Magenta"),
-       ...SV("Light Blue"),
-       ...SV("Yellow"),
-       ...SV("Lime"),
-       ...SV("Pink"),
-       ...SV("Gray"),
-       ...SV("Light Gray"),
-       ...SV("Cyan"),
-       ...SV("Purple"),
-       ...SV("Blue"),
-       ...SV("Brown"),
-       ...SV("Green"),
-       ...SV("Red"),
-       ...SV("Black"),
- ... (57 more removed lines; see GitHub link above)
+       yV = UV((function(UU, oU) {
+         return Array.isArray(oU) ? oU.map(UU) : Object.keys(oU).map((function(UU) {
+           return oU[UU]
+         })).map(UU)
+       })),
+       qV = function() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         if (!oU.length) return ED;
+         var qU = oU.reverse(),
+           RU = qU[0],
+           DU = qU.slice(1);
+         return function() {
+           return DU.reduce((function(UU, oU) {
+             return oU(UU)
+           }), RU.apply(void 0, arguments))
+         }
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3102-L3128` → after: `L18266-L18267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18266-L18267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18266-L18267) · [Before (L3102-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3102-L3128)

```diff
-       "Auto Miner|meta|rot2": {
-         positions: [{
-           block: "Auto Miner|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot2",
-           x: -1,
-           y: 1,
-           z: 0
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot2",
-           x: -2,
-           y: 1,
-           z: 0
- ... (11 more removed lines; see GitHub link above)
+       RV = function(UU) {
+         return Array.isArray(UU) ? UU.reverse() : UU.split("").reverse.join("")
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3130-L3156` → after: `L18269-L18282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18269-L18282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18269-L18282) · [Before (L3130-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3130-L3156)

```diff
-       "Auto Miner|meta|rot3": {
-         positions: [{
-           block: "Auto Miner|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 1
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 2
- ... (11 more removed lines; see GitHub link above)
+       DV = function(UU) {
+         var oU = null,
+           yU = null;
+         return function() {
+           for (var qU = arguments.length, RU = new Array(qU), DU = 0; DU < qU; DU++) RU[DU] = arguments[DU];
+           return oU && RU.every((function(UU, yU) {
+             return UU === oU[yU]
+           })) ? yU : (oU = RU, yU = UU.apply(void 0, RU))
+         }
+       };
+     const VV = {
+       rangeStep: function(UU, oU, yU) {
+         for (var qU = new(dD())(UU), RU = 0, DU = []; qU.lt(oU) && RU < 1e5;) DU.push(qU.toNumber()), qU = qU.add(yU), RU++;
+         return DU
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3158-L3184` → after: `L18284-L18285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18284-L18285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18284-L18285) · [Before (L3158-L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3158-L3184)

```diff
-       "Auto Miner|meta|rot4": {
-         positions: [{
-           block: "Auto Miner|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot4",
-           x: 1,
-           y: 1,
-           z: 0
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot4",
-           x: 2,
-           y: 1,
-           z: 0
- ... (11 more removed lines; see GitHub link above)
+       getDigitCount: function(UU) {
+         return 0 === UU ? 1 : Math.floor(new(dD())(UU).abs().log(10).toNumber()) + 1
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3186-L3299` → after: `L18287-L18328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18287-L18328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18287-L18328) · [Before (L3186-L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3186-L3299)

```diff
-       ... function() {
-         const VV = "Lunite Auto Miner";
-         return {
-           [VV]: {
-             positions: [{
-               block: VV,
-               x: 0,
-               y: 0,
-               z: 0
-             }, {
-               block: "_Lunite Auto Miner Body",
-               x: 0,
-               y: 1,
-               z: -1
-             }, {
-               block: "_Lunite Auto Miner Drill Front",
- ... (98 more removed lines; see GitHub link above)
+       interpolateNumber: UV((function(UU, oU, yU) {
+         var qU = +UU;
+         return qU + yU * (+oU - qU)
+       })),
+       uninterpolateNumber: UV((function(UU, oU, yU) {
+         var qU = oU - +UU;
+         return (yU - UU) / (qU = qU || 1 / 0)
+       })),
+       uninterpolateTruncation: UV((function(UU, oU, yU) {
+         var qU = oU - +UU;
+         return qU = qU || 1 / 0, Math.max(0, Math.min(1, (yU - UU) / qU))
+       }))
+     };
+ 
+     function kV(UU) {
+       return function(UU) {
+ ... (26 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3302-L3337` → after: `L18331-L18528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18331-L18528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18331-L18528) · [Before (L3302-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3302-L3337)

```diff
-       }(),
-       ... function() {
-         const VV = {
-             1: VV => ({
-               x: 0,
-               z: VV
-             }),
-             2: VV => ({
-               x: VV,
-               z: 0
-             }),
-             3: VV => ({
-               x: 0,
-               z: -VV
-             }),
-             4: VV => ({
- ... (20 more removed lines; see GitHub link above)
+         return yU
+       }(UU, oU) || ZV(UU, oU) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function ZV(UU, oU) {
+       if (UU) {
+         if ("string" === typeof UU) return nV(UU, oU);
+         var yU = Object.prototype.toString.call(UU).slice(8, -1);
+         return "Object" === yU && UU.constructor && (yU = UU.constructor.name), "Map" === yU || "Set" === yU ? Array.from(UU) : "Arguments" === yU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yU) ? nV(UU, oU) : void 0
+       }
+     }
+ 
+     function nV(UU, oU) {
+       (null == oU || oU > UU.length) && (oU = UU.length);
+ ... (182 more added lines; see GitHub link above)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3341-L3364` → after: `L18622-L18647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18622-L18647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18622-L18647) · [Before (L3341-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3341-L3364)

```diff
-       }(),
-       ... function() {
-         const VV = {};
-         for (let XV = 1; XV <= tV.n; XV++) {
-           const PV = (0, tV.fc)(XV),
-             pV = tV.p[XV - 1],
-             fV = [{
-               block: PV,
-               x: 0,
-               y: 0,
-               z: 0
-             }];
-           for (const VV of tV.k)
-             for (let XV = 1; XV <= pV; XV++) {
-               if ("southwest" === VV && 1 === XV) continue;
-               const {
- ... (8 more removed lines; see GitHub link above)
+       },
+       HV = function(UU) {
+         var oU = UU.barSize,
+           yU = UU.totalSize,
+           qU = UU.stackGroups,
+           RU = void 0 === qU ? {} : qU;
+         if (!RU) return {};
+         for (var DU = {}, VU = Object.keys(RU), kU = 0, MU = VU.length; kU < MU; kU++)
+           for (var ZU = RU[VU[kU]].stackGroups, nU = Object.keys(ZU), TU = 0, hU = nU.length; TU < hU; TU++) {
+             var PU = ZU[nU[TU]],
+               pU = PU.items,
+               mU = PU.cateAxisId,
+               CU = pU.filter((function(UU) {
+                 return (0, FV.l)(UU.type).indexOf("Bar") >= 0
+               }));
+             if (CU && CU.length) {
+ ... (10 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3396-L3417` → after: `L18715-L18734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18715-L18734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18715-L18734) · [Before (L3396-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3396-L3417)

```diff
-       "Solar Panel|meta|rot2": {
-         positions: [{
-           block: "Solar Panel|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel SE|meta|rot2",
-           x: 0,
-           y: 0,
-           z: -1
-         }, {
-           block: "_Solar Panel NW|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
- ... (6 more removed lines; see GitHub link above)
+       xV = function(UU, oU, yU, qU) {
+         var RU = yU.children,
+           DU = yU.width,
+           VU = yU.margin,
+           kU = DU - (VU.left || 0) - (VU.right || 0),
+           MU = (0, eV.c)({
+             children: RU,
+             legendWidth: kU
+           });
+         if (MU) {
+           var ZU = qU || {},
+             nU = ZU.width,
+             TU = ZU.height,
+             hU = MU.align,
+             PU = MU.verticalAlign,
+             pU = MU.layout;
+ ... (4 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3419-L3440` → after: `L18736-L18760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18736-L18760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18736-L18760) · [Before (L3419-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3419-L3440)

```diff
-       "Solar Panel|meta|rot3": {
-         positions: [{
-           block: "Solar Panel|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel SE|meta|rot3",
-           x: -1,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel NW|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
- ... (6 more removed lines; see GitHub link above)
+       NV = function(UU, oU, yU, qU, RU) {
+         var DU = oU.props.children,
+           VU = (0, FV.f)(DU, wV.d).filter((function(UU) {
+             return function(UU, oU, yU) {
+               return !!JD()(oU) || ("horizontal" === UU ? "yAxis" === oU : "vertical" === UU || "x" === yU ? "xAxis" === oU : "y" !== yU || "yAxis" === oU)
+             }(qU, RU, UU.props.direction)
+           }));
+         if (VU && VU.length) {
+           var kU = VU.map((function(UU) {
+             return UU.props.dataKey
+           }));
+           return UU.reduce((function(UU, oU) {
+             var qU = GV(oU, yU);
+             if (JD()(qU)) return UU;
+             var RU = Array.isArray(qU) ? [aD()(qU), sD()(qU)] : [qU, qU],
+               DU = kU.reduce((function(UU, yU) {
+ ... (9 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3442-L3463` → after: `L18762-L18770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18762-L18770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18762-L18770) · [Before (L3442-L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3442-L3463)

```diff
-       "Solar Panel|meta|rot4": {
-         positions: [{
-           block: "Solar Panel|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel SE|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 1
-         }, {
-           block: "_Solar Panel NW|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
- ... (6 more removed lines; see GitHub link above)
+       zV = function(UU, oU, yU, qU, RU) {
+         var DU = oU.map((function(oU) {
+           return NV(UU, oU, yU, RU, qU)
+         })).filter((function(UU) {
+           return !JD()(UU)
+         }));
+         return DU && DU.length ? DU.reduce((function(UU, oU) {
+           return [Math.min(UU[0], oU[0]), Math.max(UU[1], oU[1])]
+         }), [1 / 0, -1 / 0]) : null
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3465-L3589` → after: `L18772-L18917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18772-L18917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18772-L18917) · [Before (L3465-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3465-L3589)

```diff
-       "Homestead Core": {
-         positions: [{
-           block: "Homestead Core",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Homestead Core Mid",
-           x: 0,
-           y: 1,
-           z: 0
-         }, {
-           block: "_Homestead Core Top",
-           x: 0,
-           y: 2,
-           z: 0
- ... (109 more removed lines; see GitHub link above)
+       vV = function(UU, oU, yU, qU, RU) {
+         var DU = oU.map((function(oU) {
+           var DU = oU.props.dataKey;
+           return "number" === yU && DU && NV(UU, oU, DU, qU) || YV(UU, DU, yU, RU)
+         }));
+         if ("number" === yU) return DU.reduce((function(UU, oU) {
+           return [Math.min(UU[0], oU[0]), Math.max(UU[1], oU[1])]
+         }), [1 / 0, -1 / 0]);
+         var VU = {};
+         return DU.reduce((function(UU, oU) {
+           for (var yU = 0, qU = oU.length; yU < qU; yU++) VU[oU[yU]] || (VU[oU[yU]] = !0, UU.push(oU[yU]));
+           return UU
+         }), [])
+       },
+       tV = function(UU, oU) {
+         return "horizontal" === UU && "xAxis" === oU || "vertical" === UU && "yAxis" === oU || "centric" === UU && "angleAxis" === oU || "radial" === UU && "radiusAxis" === oU
+ ... (130 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3591-L3602` → after: `L18919-L18927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18919-L18927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18919-L18927) · [Before (L3591-L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3591-L3602)

```diff
-         [`${VV} Banner|meta|rot1|top`]: {
-           positions: [{
-             block: `${VV} Banner|meta|rot1|top`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${VV} Banner Flag`,
-             x: 0,
-             y: -1,
-             z: 0
-           }]
+         expand: function(UU, oU) {
+           if ((qU = UU.length) > 0) {
+             for (var yU, qU, RU, DU = 0, VU = UU[0].length; DU < VU; ++DU) {
+               for (RU = yU = 0; yU < qU; ++yU) RU += UU[yU][DU][1] || 0;
+               if (RU)
+                 for (yU = 0; yU < qU; ++yU) UU[yU][DU][1] /= RU
+             }
+             mD(UU, oU)
+           }
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3604-L3615` → after: `L18929-L18937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18929-L18937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18929-L18937) · [Before (L3604-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3604-L3615)

```diff
-         [`${VV} Banner|meta|rot2|top`]: {
-           positions: [{
-             block: `${VV} Banner|meta|rot2|top`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${VV} Banner Flag|meta|rot2|top`,
-             x: 0,
-             y: -1,
-             z: 0
-           }]
+         none: mD,
+         silhouette: function(UU, oU) {
+           if ((yU = UU.length) > 0) {
+             for (var yU, qU = 0, RU = UU[oU[0]], DU = RU.length; qU < DU; ++qU) {
+               for (var VU = 0, kU = 0; VU < yU; ++VU) kU += UU[VU][qU][1] || 0;
+               RU[qU][1] += RU[qU][0] = -kU / 2
+             }
+             mD(UU, oU)
+           }
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3617-L3628` → after: `L18939-L18952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18939-L18952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18939-L18952) · [Before (L3617-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3617-L3628)

```diff
-         [`${VV} Banner|meta|rot3|top`]: {
-           positions: [{
-             block: `${VV} Banner|meta|rot3|top`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${VV} Banner Flag|meta|rot3|top`,
-             x: 0,
-             y: -1,
-             z: 0
-           }]
+         wiggle: function(UU, oU) {
+           if ((RU = UU.length) > 0 && (qU = (yU = UU[oU[0]]).length) > 0) {
+             for (var yU, qU, RU, DU = 0, VU = 1; VU < qU; ++VU) {
+               for (var kU = 0, MU = 0, ZU = 0; kU < RU; ++kU) {
+                 for (var nU = UU[oU[kU]], TU = nU[VU][1] || 0, hU = (TU - (nU[VU - 1][1] || 0)) / 2, PU = 0; PU < kU; ++PU) {
+                   var pU = UU[oU[PU]];
+                   hU += (pU[VU][1] || 0) - (pU[VU - 1][1] || 0)
+                 }
+                 MU += TU, ZU += hU * TU
+               }
+               yU[VU - 1][1] += yU[VU - 1][0] = DU, MU && (DU -= ZU / MU)
+             }
+             yU[VU - 1][1] += yU[VU - 1][0] = DU, mD(UU, oU)
+           }
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3630-L3641` → after: `L18954-L19109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R18954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L18954-L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L18954-L19109) · [Before (L3630-L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3630-L3641)

```diff
-         [`${VV} Banner|meta|rot4|top`]: {
-           positions: [{
-             block: `${VV} Banner|meta|rot4|top`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${VV} Banner Flag|meta|rot4|top`,
-             x: 0,
-             y: -1,
-             z: 0
-           }]
+         positive: function(UU) {
+           var oU = UU.length;
+           if (!(oU <= 0))
+             for (var yU = 0, qU = UU[0].length; yU < qU; ++yU)
+               for (var RU = 0, DU = 0; DU < oU; ++DU) {
+                 var VU = vD()(UU[DU][yU][1]) ? UU[DU][yU][0] : UU[DU][yU][1];
+                 VU >= 0 ? (UU[DU][yU][0] = RU, UU[DU][yU][1] = RU + VU, RU = UU[DU][yU][1]) : (UU[DU][yU][0] = 0, UU[DU][yU][1] = 0)
+               }
+         }
+       },
+       WV = function(UU, oU, yU) {
+         var qU = oU.map((function(UU) {
+             return UU.props.dataKey
+           })),
+           RU = EV[yU],
+           DU = function() {
+ ... (140 more added lines; see GitHub link above)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3647-L3739` → after: `L19214-L19413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19214-L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19214-L19413) · [Before (L3647-L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3647-L3739)

```diff
-       const XV = (0, fV.jc)(VV);
-       return {
-         [XV]: {
-           positions: [{
-             block: XV,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${XV} Top Left`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_${XV} Top Right`,
-             x: -1,
- ... (77 more removed lines; see GitHub link above)
+       for (var oU = 1; oU < arguments.length; oU++) {
+         var yU = null != arguments[oU] ? arguments[oU] : {};
+         oU % 2 ? DU(Object(yU), !0).forEach((function(oU) {
+           kU(UU, oU, yU[oU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : DU(Object(yU)).forEach((function(oU) {
+           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
+         }))
+       }
+       return UU
+     }
+ 
+     function kU(UU, oU, yU) {
+       return (oU = function(UU) {
+         var oU = function(UU, oU) {
+           if ("object" != RU(UU) || !UU) return UU;
+           var yU = UU[Symbol.toPrimitive];
+ ... (184 more added lines; see GitHub link above)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3745-L3819` → after: `L19445-L19458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19445-L19458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19445-L19458) · [Before (L3745-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3745-L3819)

```diff
-       const XV = `_${VV} Back`,
-         PV = `_${VV} Dish`;
-       return {
-         [VV]: {
-           positions: [{
-             block: VV,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: XV,
-             x: 0,
-             y: 0,
-             z: -1
-           }, {
-             block: PV,
- ... (59 more removed lines; see GitHub link above)
+       return qU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, qU(UU)
+     }
+ 
+     function RU(UU, oU) {
+       var yU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var qU = Object.getOwnPropertySymbols(UU);
+         oU && (qU = qU.filter((function(oU) {
+           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
+         }))), yU.push.apply(yU, qU)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3824-L3843` → after: `L19464-L19470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19464-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19464-L19470) · [Before (L3824-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3824-L3843)

```diff
-       const XV = `Small ${VV} Pod`;
-       return {
-         [XV]: {
-           positions: [{
-             block: XV,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_Small ${VV} Pod Mid`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_Small ${VV} Pod Top`,
-             x: 0,
- ... (4 more removed lines; see GitHub link above)
+       for (var oU = 1; oU < arguments.length; oU++) {
+         var yU = null != arguments[oU] ? arguments[oU] : {};
+         oU % 2 ? RU(Object(yU), !0).forEach((function(oU) {
+           VU(UU, oU, yU[oU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : RU(Object(yU)).forEach((function(oU) {
+           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
+         }))
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3846-L3849` → after: `L19474-L19493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19474-L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19474-L19493) · [Before (L3846-L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3846-L3849)

```diff
-     for (const bV in IV) {
-       for (const VV of IV[bV].positions)
-         if (VV.id = pV.j[VV.block].id, bV === VV.block && (0 !== VV.x || 0 !== VV.y || 0 !== VV.z)) throw new Error(`Multiblock "${bV}" has main block "${VV.block}" at non-origin position (${VV.x}, ${VV.y}, ${VV.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
-       IV[pV.j[bV].id] = IV[bV]
+ 
+     function VU(UU, oU, yU) {
+       return (oU = function(UU) {
+         var oU = function(UU, oU) {
+           if ("object" != qU(UU) || !UU) return UU;
+           var yU = UU[Symbol.toPrimitive];
+           if (void 0 !== yU) {
+             var RU = yU.call(UU, oU || "default");
+             if ("object" != qU(RU)) return RU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === oU ? String : Number)(UU)
+         }(UU, "string");
+         return "symbol" == qU(oU) ? oU : oU + ""
+       }(oU)) in UU ? Object.defineProperty(UU, oU, {
+         value: yU,
+ ... (4 more added lines; see GitHub link above)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3851-L3857` → after: `L19495-L19502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19495-L19502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19495-L19502) · [Before (L3851-L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3851-L3857)

```diff
-     const cV = {};
-     for (const bV in IV)
-       for (const {
-           block: VV,
-           x: XV,
-           y: PV,
-           z: tV
+     var kU = Math.PI / 180,
+       MU = function(UU) {
+         return 180 * UU / Math.PI
+       },
+       ZU = function(UU, oU, yU, qU) {
+         return {
+           x: UU + Math.cos(-kU * qU) * yU,
+           y: oU + Math.sin(-kU * qU) * yU
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3859-L3864` → after: `L19504-L19524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19504-L19524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19504-L19524) · [Before (L3859-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3859-L3864)

```diff
-         of IV[bV].positions) {
-         const fV = {
-           mainMultiblock: bV,
-           compX: XV,
-           compY: PV,
-           compZ: tV
+       },
+       nU = function(UU, oU) {
+         var yU = UU.x,
+           qU = UU.y,
+           RU = oU.cx,
+           DU = oU.cy,
+           VU = function(UU, oU) {
+             var yU = UU.x,
+               qU = UU.y,
+               RU = oU.x,
+               DU = oU.y;
+             return Math.sqrt(Math.pow(yU - RU, 2) + Math.pow(qU - DU, 2))
+           }({
+             x: yU,
+             y: qU
+           }, {
+ ... (5 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3866` → after: `L19526-L19580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19526-L19580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19526-L19580) · [Before (L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3866)

```diff
-         cV[VV] = fV, cV[pV.j[VV].id] = fV
+         var kU = (yU - RU) / VU,
+           ZU = Math.acos(kU);
+         return qU > DU && (ZU = 2 * Math.PI - ZU), {
+           radius: VU,
+           angle: MU(ZU),
+           angleInRadian: ZU
+         }
+       },
+       TU = function(UU, oU) {
+         var yU = oU.startAngle,
+           qU = oU.endAngle,
+           RU = Math.floor(yU / 360),
+           DU = Math.floor(qU / 360);
+         return UU + 360 * Math.min(RU, DU)
+       },
+       hU = function(UU, oU) {
+ ... (39 more added lines; see GitHub link above)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3869` → after: `L19583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19583) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3869)

```diff
-   41117: (VV, XV, PV) => {
+   6904: (UU, oU, yU) => {
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3871-L3872` → after: `L19585-L19594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19585-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19585-L19594) · [Before (L3871-L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3871-L3872)

```diff
-       b: () => gV,
-       d: () => SV
+       A: () => QU,
+       c: () => xU,
+       f: () => GU,
+       h: () => YU,
+       l: () => rU,
+       p: () => tU,
+       r: () => bU,
+       t: () => NU,
+       v: () => gU,
+       x: () => vU
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3874-L3883` → after: `L19596-L19630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19596-L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19596-L19630) · [Before (L3874-L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3874-L3883)

```diff
-     var tV = PV(11060),
-       pV = PV(11103),
-       fV = PV(11105);
-     const IV = pV.t.map((VV => {
-       let {
-         dx: XV,
-         dz: PV
-       } = VV;
-       return [XV, 0, PV]
-     }));
+     var qU = yU(6676),
+       RU = yU.n(qU),
+       DU = yU(6894),
+       VU = yU.n(DU),
+       kU = yU(6666),
+       MU = yU.n(kU),
+       ZU = yU(6739),
+       nU = yU.n(ZU),
+       TU = yU(6586),
+       hU = yU.n(TU),
+       PU = yU(68),
+       pU = yU(6911),
+       mU = yU(6658),
+       CU = yU(6922),
+       wU = yU(6931),
+       KU = ["children"],
+ ... (19 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3886-L3887` → after: `L19633-L19637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19633-L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19633-L19637) · [Before (L3886-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3886-L3887)

```diff
-       const XV = tV.j[VV];
-       return !!XV && VV !== tV.d && !XV.model && !XV.Fk && !1 !== XV.solid && !XV.Tw
+       return lU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, lU(UU)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3889-L3912` → after: `L19639-L19759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19639-L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19639-L19759) · [Before (L3889-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3889-L3912)

```diff
-     class gV {
-       constructor(VV) {
-         this.model = VV, this.reshapeOffsets = [...IV, [0, -1, 0]]
-       }
-       handles(VV) {
-         const XV = tV.j[VV];
-         return (null === XV || void 0 === XV ? void 0 : XV.model) === this.model && void 0 !== XV.attachedTop
-       }
-       affects(VV) {
-         return this.handles(VV) || SV(VV) || (0, fV.C)(tV.j[VV])
-       }
-       shape(VV, XV, PV, IV, gV) {
-         let jV = this.handles(VV(XV, PV + 1, IV)) ? pV.f : 0;
-         return pV.t.forEach(((gV, ZV) => {
-           let {
-             dx: cV,
- ... (8 more removed lines; see GitHub link above)
+     var sU = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+         touchend: "onTouchEnd",
+         touchmove: "onTouchMove",
+         touchstart: "onTouchStart",
+         contextmenu: "onContextMenu",
+         dblclick: "onDoubleClick"
+       },
+ ... (105 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3916` → after: `L19774-L19789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19774-L19789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19774-L19789) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3916)

```diff
-   40900: (VV, XV, PV) => {
+   7677: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU
+     });
+     var qU = yU(7525),
+       RU = yU(7606),
+       DU = yU(6904);
+ 
+     function VU(UU) {
+       return VU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, VU(UU)
+     }
+ 
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3918-L3937` → after: `L19791-L19851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19791-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19791-L19851) · [Before (L3918-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3918-L3937)

```diff
-       var PV;
-       XV || (XV = {});
-       const tV = null !== (PV = XV.customAttributes) && void 0 !== PV ? PV : {};
-       var pV, fV, IV;
-       "Gun" === (null === VV || void 0 === VV ? void 0 : VV.type) && (tV.shotsLeft = null !== (pV = null !== (fV = tV.shotsLeft) && void 0 !== fV ? fV : null === (IV = tV.gunStats) || void 0 === IV ? void 0 : IV.clipSize) && void 0 !== pV ? pV : VV.clipSize);
-       if (tV.enchantmentTier && (tV.enchantmentTier = tV.enchantmentTier.toString()), tV.enchantments)
-         for (const cV in tV.enchantments) {
-           const VV = tV.enchantments[cV];
-           if ("number" !== typeof VV) {
-             const XV = parseInt(VV);
-             isNaN(XV) || XV < 0 ? tV.enchantments[cV] = void 0 : tV.enchantments[cV] = XV > 1e9 ? 1e9 : XV
-           }
-         }
-       if (tV.enchantmentData)
-         for (const cV in tV.enchantmentData) {
-           const VV = tV.enchantmentData[cV];
- ... (4 more removed lines; see GitHub link above)
+       var yU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var qU = Object.getOwnPropertySymbols(UU);
+         oU && (qU = qU.filter((function(oU) {
+           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
+         }))), yU.push.apply(yU, qU)
+       }
+       return yU
+     }
+ 
+     function MU(UU) {
+       for (var oU = 1; oU < arguments.length; oU++) {
+         var yU = null != arguments[oU] ? arguments[oU] : {};
+         oU % 2 ? kU(Object(yU), !0).forEach((function(oU) {
+           ZU(UU, oU, yU[oU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : kU(Object(yU)).forEach((function(oU) {
+ ... (45 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3939-L3943` → after: `L19853-L19867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19853-L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19853-L19867) · [Before (L3939-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3939-L3943)

```diff
-           const XV = VV.icon,
-             PV = VV.description;
-           var SV, gV, jV, ZV;
-           if ("string" !== typeof XV) tV.enchantmentData[cV].icon = null !== (SV = null === XV || void 0 === XV || null === (gV = XV.toString) || void 0 === gV ? void 0 : gV.call(XV)) && void 0 !== SV ? SV : void 0;
-           if ("string" !== typeof PV) tV.enchantmentData[cV].description = null !== (jV = null === PV || void 0 === PV || null === (ZV = PV.toString) || void 0 === ZV ? void 0 : ZV.call(PV)) && void 0 !== jV ? jV : void 0
+         })))
+       }), []) : (yU || []).map((function(UU) {
+         var oU = UU.item,
+           yU = oU.type.defaultProps,
+           qU = void 0 !== yU ? MU(MU({}, yU), oU.props) : {},
+           DU = qU.dataKey,
+           VU = qU.name,
+           kU = qU.legendType;
+         return {
+           inactive: qU.hide,
+           dataKey: DU,
+           type: hU.iconType || kU || "square",
+           color: (0, RU.H)(oU),
+           value: VU || DU,
+           payload: qU
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3945` → after: `L19869-L19872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19869-L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19869-L19872) · [Before (L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3945)

```diff
-       return XV.customAttributes = tV, XV
+       })), MU(MU(MU({}, hU), qU.c.getWithHeight(ZU, VU)), {}, {
+         payload: nU,
+         item: ZU
+       })
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3951` → after: `L19875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19875) · [Before (L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3951)

```diff
-   41108: (VV, XV, PV) => {
+   7458: (UU, oU, yU) => {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3953-L3955` → after: `L19877-L19892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19877-L19892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19877-L19892) · [Before (L3953-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3953-L3955)

```diff
-       d: () => lV,
-       g: () => nV,
-       i: () => gV,
+       c: () => kU
+     });
+     var qU = yU(7466),
+       RU = yU.n(qU),
+       DU = yU(6739),
+       VU = yU.n(DU);
+ 
+     function kU(UU, oU, yU) {
+       return !0 === oU ? RU()(UU, yU) : VU()(oU) ? RU()(UU, oU) : UU
+     }
+   },
+   6931: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => nU,
+       h: () => ZU,
+       l: () => kU,
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3957` → after: `L19894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19894) · [Before (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3957)

```diff
-       n: () => EV
+       p: () => hU
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3959-L3963` → after: `L19896-L19898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19896-L19898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19896-L19898) · [Before (L3959-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3959-L3963)

```diff
-     var tV = PV(11060),
-       pV = PV(11089),
-       fV = PV(41117);
-     const IV = (0, tV.m)("Noticeboard"),
-       SV = (0, tV.m)("Standing Noticeboard|meta|rot4|lrud");
+     var qU = yU(68),
+       RU = yU(6586),
+       DU = yU.n(RU);
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3966` → after: `L19901-L19905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19901-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19901-L19905) · [Before (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3966)

```diff
-       return IV <= VV && VV <= SV
+       return VU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, VU(UU)
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3968-L3972` → after: `L19907-L19953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19907-L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19907-L19953) · [Before (L3968-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3968-L3972)

```diff
-     const jV = new Uint8Array(SV - IV + 1);
-     for (let OV = IV; OV <= SV; OV++) jV[OV - IV] = (0, pV.o)(tV.j[OV].meta.metaStr);
-     const ZV = 64,
-       cV = ZV * ZV,
-       [bV, kV, LV, TV] = [0, 1, 2, 3];
+     var kU = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+       MU = ["points", "pathLength"],
+       ZU = {
+         svg: ["viewBox", "children"],
+         polygon: MU,
+         polyline: MU
+       },
+       nU = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       TU = function(UU, oU) {
+         if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
+         var yU = UU;
+         if ((0, qU.isValidElement)(UU) && (yU = UU.props), !DU()(yU)) return null;
+         var RU = {};
+         return Object.keys(yU).forEach((function(UU) {
+           nU.includes(UU) && (RU[UU] = oU || function(oU) {
+             return yU[UU](yU, oU)
+ ... (31 more added lines; see GitHub link above)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3975-L3976` → after: `L19956-L19983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19956-L19983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19956-L19983) · [Before (L3975-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3975-L3976)

```diff
-       var XV, PV;
-       return "string" === typeof(null === VV || void 0 === VV || null === (XV = VV.persisted) || void 0 === XV || null === (PV = XV.shared) || void 0 === PV ? void 0 : PV.text)
+       if ("object" === typeof UU && null !== UU) {
+         var oU = UU.$$typeof;
+         switch (oU) {
+           case qU:
+             switch (UU = UU.type) {
+               case DU:
+               case kU:
+               case VU:
+               case hU:
+               case PU:
+                 return UU;
+               default:
+                 switch (UU = UU && UU.$$typeof) {
+                   case nU:
+                   case ZU:
+                   case TU:
+ ... (12 more added lines; see GitHub link above)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3978-L3980` → after: `L19985-L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19985-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19985-L19986) · [Before (L3978-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3978-L3980)

```diff
- 
-     function nV(VV) {
-       return wV(VV) && "" !== VV.persisted.shared.text.trim()
+     yU = Symbol.for("react.module.reference"), oU.isFragment = function(UU) {
+       return wU(UU) === DU
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3982-L3986` → after: `L19988-L20002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L19988-L20002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L19988-L20002) · [Before (L3982-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3982-L3986)

```diff
- 
-     function eV(VV, XV) {
-       let [PV, , tV] = XV;
-       const [fV, , IV] = pV.u[VV][kV];
-       return PV * fV + tV * IV
+   },
+   6911: (UU, oU, yU) => {
+     UU.exports = yU(6916)
+   },
+   6577: (UU, oU, yU) => {
+     function qU(UU) {
+       var oU, yU, RU = "";
+       if ("string" == typeof UU || "number" == typeof UU) RU += UU;
+       else if ("object" == typeof UU)
+         if (Array.isArray(UU)) {
+           var DU = UU.length;
+           for (oU = 0; oU < DU; oU++) UU[oU] && (yU = qU(UU[oU])) && (RU && (RU += " "), RU += yU)
+         } else
+           for (yU in UU) UU[yU] && (RU && (RU += " "), RU += yU);
+       return RU
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3988-L3990` → after: `L20004-L20009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20004-L20009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20004-L20009) · [Before (L3988-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3988-L3990)

```diff
- 
-     function sV(VV, XV, PV) {
-       return PV[1] - XV[1] || eV(VV, XV) - eV(VV, PV)
+     yU.d(oU, {
+       e: () => RU
+     });
+     const RU = function() {
+       for (var UU, oU, yU = 0, RU = "", DU = arguments.length; yU < DU; yU++)(UU = arguments[yU]) && (oU = qU(UU)) && (RU && (RU += " "), RU += oU);
+       return RU
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L3993-L3999` → after: `L20020-L20029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20020-L20029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20020-L20029) · [Before (L3993-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L3993-L3999)

```diff
-     function YV(VV, XV, PV, fV, SV) {
-       var gV;
-       let ZV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV(XV[0], XV[1], XV[2]);
-       if (!(jV[ZV - IV] & 1 << PV)) return null;
-       const [cV, bV, kV] = pV.u[SV][PV], LV = [XV[0] + cV, XV[1] + bV, XV[2] + kV], TV = VV(LV[0], LV[1], LV[2]), wV = null === (gV = tV.j[TV]) || void 0 === gV ? void 0 : gV.meta;
-       return (null === wV || void 0 === wV ? void 0 : wV.rootId) === fV && wV.rot === SV && jV[TV - IV] & 1 << (1 ^ PV) ? LV : null
-     }
+     function DU() {
+       var UU, oU, yU = (0, RU.c)().unknown(void 0),
+         VU = yU.domain,
+         kU = yU.range,
+         MU = 0,
+         ZU = 1,
+         nU = !1,
+         TU = 0,
+         hU = 0,
+         PU = .5;
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4001-L4025` → after: `L20031-L20044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20031-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20031-L20044) · [Before (L4001-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4001-L4025)

```diff
-     function UV(VV, XV, PV, fV) {
-       const IV = VV(XV, PV, fV);
-       if (!gV(IV)) return null;
-       const {
-         rootId: SV,
-         rot: jV
-       } = tV.j[IV].meta, cV = (XV, PV) => {
-         let tV = XV,
-           pV = 1;
-         for (let fV = YV(VV, tV, PV, SV, jV); fV && pV < ZV; fV = YV(VV, tV, PV, SV, jV)) tV = fV, pV++;
-         return {
-           end: tV,
-           cells: pV
-         }
-       }, wV = cV(cV([XV, PV, fV], bV).end, LV).end, nV = cV(wV, kV).cells, [eV, , sV] = pV.u[jV][kV];
-       let UV = 1;
- ... (9 more removed lines; see GitHub link above)
+       function pU() {
+         var yU = VU().length,
+           qU = ZU < MU,
+           RU = qU ? ZU : MU,
+           DU = qU ? MU : ZU;
+         UU = (DU - RU) / Math.max(1, yU - TU + 2 * hU), nU && (UU = Math.floor(UU)), RU += (DU - RU - UU * (yU - TU)) * PU, oU = UU * (1 - TU), nU && (RU = Math.round(RU), oU = Math.round(oU));
+         var pU = function(UU, oU, yU) {
+           UU = +UU, oU = +oU, yU = (RU = arguments.length) < 2 ? (oU = UU, UU = 0, 1) : RU < 3 ? 1 : +yU;
+           for (var qU = -1, RU = 0 | Math.max(0, Math.ceil((oU - UU) / yU)), DU = new Array(RU); ++qU < RU;) DU[qU] = UU + qU * yU;
+           return DU
+         }(yU).map((function(oU) {
+           return RU + UU * oU
+         }));
+         return kU(qU ? pU.reverse() : pU)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4029-L4043` → after: `L20071-L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20071-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20071-L20075) · [Before (L4029-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4029-L4043)

```diff
-     function CV(VV, XV) {
-       for (const PV of function(VV) {
-           let {
-             anchor: XV,
-             rot: PV,
-             width: tV,
-             height: fV
-           } = VV;
-           const [IV, , SV] = pV.u[PV][kV], gV = [];
-           for (let pV = 0; pV < fV; pV++)
-             for (let VV = 0; VV < tV; VV++) gV.push([XV[0] + IV * VV, XV[1] - pV, XV[2] + SV * VV]);
-           return gV
-         }(VV))
-         if (wV(XV(PV[0], PV[1], PV[2]))) return PV;
-       return null
+     function VU(UU) {
+       var oU = UU.copy;
+       return UU.padding = UU.paddingOuter, delete UU.paddingInner, delete UU.paddingOuter, UU.copy = function() {
+         return VU(oU())
+       }, UU
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4046-L4072` → after: `L20078-L20091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20078-L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20078-L20091) · [Before (L4046-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4046-L4072)

```diff
-     function lV(VV, XV, PV, pV, fV) {
-       const IV = VV(PV, pV, fV);
-       if (!gV(IV)) return null;
-       const {
-         rootId: SV,
-         rot: jV
-       } = tV.j[IV].meta, ZV = [
-         [PV, pV, fV]
-       ], bV = new Set([ZV[0].join()]);
-       let kV = ZV[0],
-         LV = null;
-       for (let tV = 0; tV < ZV.length; tV++) {
-         const PV = ZV[tV];
-         if (sV(jV, PV, kV) < 0 && (kV = PV), wV(XV(PV[0], PV[1], PV[2]))) {
-           const XV = UV(VV, PV[0], PV[1], PV[2]);
-           (!LV || sV(jV, XV.anchor, LV.anchor) < 0) && (LV = XV)
- ... (11 more removed lines; see GitHub link above)
+     function kU() {
+       return VU(DU.apply(null, arguments).paddingInner(1))
+     }
+   },
+   7619: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(UU);
+           break;
+         default:
+           this.range(oU).domain(UU)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4076-L4093` → after: `L20096-L20104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20096-L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20096-L20104) · [Before (L4076-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4076-L4093)

```diff
-     function EV(VV, XV, PV, IV, SV) {
-       if (null !== PV && gV(PV)) {
-         const {
-           rootName: VV,
-           rot: XV
-         } = tV.j[PV].meta;
-         if (pV.u[XV].some((VV => {
-             let [XV, PV, tV] = VV;
-             return XV === IV[0] && PV === IV[1] && tV === IV[2]
-           }))) return {
-           root: VV,
-           rot: XV
-         }
-       }
-       const [jV, ZV] = pV.j[SV], cV = VV(XV[0] - jV, XV[1], XV[2] - ZV);
-       return {
- ... (2 more removed lines; see GitHub link above)
+     function RU(UU, oU) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof UU ? this.interpolator(UU) : this.range(UU);
+           break;
+         default:
+           this.domain(UU), "function" === typeof oU ? this.interpolator(oU) : this.range(oU)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4100-L4108` → after: `L20110-L20116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20110-L20116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20110-L20116) · [Before (L4100-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4100-L4108)

```diff
-       f: () => YV,
-       g: () => lV,
-       h: () => EV,
-       j: () => LV,
-       n: () => cV,
-       o: () => kV,
-       s: () => OV,
-       t: () => FV,
-       u: () => bV
+       e: () => qU
+     })
+   },
+   7626: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       d: () => ZU
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4110-L4316` → after: `L20118-L20144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20118-L20144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20118-L20144) · [Before (L4110-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4110-L4316)

```diff
-     var tV = PV(7922),
-       pV = PV(39940),
-       fV = PV(11060);
-     const IV = (0, fV.m)("Water"),
-       SV = (0, fV.m)("Lava"),
-       gV = (0, fV.m)("Air"),
-       jV = {
-         physicsState: {
-           type: tV.o.CAR,
-           tier: tV.i.KART
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null
-       },
-       ZV = {
- ... (191 more removed lines; see GitHub link above)
+     class qU extends Map {
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kU;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+             },
+             _key: {
+               value: oU
+             }
+           }), null != UU)
+           for (const [yU, qU] of UU) this.set(yU, qU)
+       }
+       get(UU) {
+         return super.get(RU(this, UU))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4318-L4321` → after: `L20146-L20152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20146-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20146-L20152) · [Before (L4318-L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4318-L4321)

```diff
-     function kV(VV) {
-       for (const XV of pV.b)
-         if (cV[XV].meshItemName === VV) return XV;
-       return null
+     function RU(UU, oU) {
+       let {
+         _intern: yU,
+         _key: qU
+       } = UU;
+       const RU = qU(oU);
+       return yU.has(RU) ? yU.get(RU) : oU
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4325-L4330` → after: `L20156-L20161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20156-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20156-L20161) · [Before (L4325-L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4325-L4330)

```diff
-       const PV = VV.validBlockIds;
-       if (Array.isArray(PV)) return PV.includes(XV);
-       if (XV === gV) return !1;
-       if ("solidBlocks" === PV) return !0 !== fV.j[XV].Fk;
-       if ("solidBlocksOrFluid" === PV) return !0;
-       throw new Error(`Unsupported validBlockIds for ${XV}: ${JSON.stringify(PV)}`)
+       let {
+         _intern: yU,
+         _key: qU
+       } = UU;
+       const RU = qU(oU);
+       return yU.has(RU) ? yU.get(RU) : (yU.set(RU, oU), oU)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4454-L4456` → after: `L20164-L20170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20164-L20170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20164-L20170) · [Before (L4454-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4454-L4456)

```diff
-     function nV(VV) {
-       var XV;
-       return null === VV || void 0 === VV ? null : null !== (XV = wV[VV]) && void 0 !== XV ? XV : null
+     function VU(UU, oU) {
+       let {
+         _intern: yU,
+         _key: qU
+       } = UU;
+       const RU = qU(oU);
+       return yU.has(RU) && (oU = yU.get(RU), yU.delete(RU)), oU
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4497-L4498` → after: `L20174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20174) · [Before (L4497-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4497-L4498)

```diff
-       var XV;
-       return null === VV || void 0 === VV ? null : null !== (XV = sV[VV]) && void 0 !== XV ? XV : null
+       return null !== UU && "object" === typeof UU ? UU.valueOf() : UU
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4500-L4501` → after: `L20176-L20177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20176-L20177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20176-L20177) · [Before (L4500-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4500-L4501)

```diff
-     const UV = new Set(Object.values(wV).map((VV => VV.physicsState.type))),
-       CV = new Set(Object.values(sV).map((VV => VV.physicsState.type)));
+     var MU = yU(7619);
+     const ZU = Symbol("implicit");
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4503-L4504` → after: `L20179-L20204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20179-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20179-L20204) · [Before (L4503-L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4503-L4504)

```diff
-     function lV(VV) {
-       return UV.has(VV)
+     function nU() {
+       var UU = new qU,
+         oU = [],
+         yU = [],
+         RU = ZU;
+ 
+       function DU(qU) {
+         let DU = UU.get(qU);
+         if (void 0 === DU) {
+           if (RU !== ZU) return RU;
+           UU.set(qU, DU = oU.push(qU) - 1)
+         }
+         return yU[DU % yU.length]
+       }
+       return DU.domain = function(yU) {
+         if (!arguments.length) return oU.slice();
+ ... (10 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4508` → after: `L20214-L20221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20214-L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20214-L20221) · [Before (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4508)

```diff
-       return CV.has(VV)
+       return "object" === typeof UU && "length" in UU ? UU : Array.from(UU)
+     }
+   },
+   7575: (UU, oU, yU) => {
+     function qU(UU) {
+       return function() {
+         return UU
+       }
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4512-L4514` → after: `L20237-L20308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20237-L20308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20237-L20308) · [Before (L4512-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4512-L4514)

```diff
-       return VV === tV.o.DEFAULT || function(VV) {
-         return UV.has(VV) || CV.has(VV)
-       }(VV)
+       this._ += UU[0];
+       for (let oU = 1, yU = UU.length; oU < yU; ++oU) this._ += arguments[oU] + UU[oU]
+     }
+     class MU {
+       constructor(UU) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == UU ? kU : function(UU) {
+           let oU = Math.floor(UU);
+           if (!(oU >= 0)) throw new Error(`invalid digits: ${UU}`);
+           if (oU > 15) return kU;
+           const yU = 10 ** oU;
+           return function(UU) {
+             this._ += UU[0];
+             for (let oU = 1, qU = UU.length; oU < qU; ++oU) this._ += Math.round(arguments[oU] * yU) / yU + UU[oU]
+           }
+         }(UU)
+       }
+ ... (56 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4518` → after: `L20312-L20322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20312-L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20312-L20322) · [Before (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4518)

```diff
-       return !OV(VV) && VV !== tV.o.SLEEPING
+       let oU = 3;
+       return UU.digits = function(yU) {
+         if (!arguments.length) return oU;
+         if (null == yU) oU = null;
+         else {
+           const UU = Math.floor(yU);
+           if (!(UU >= 0)) throw new RangeError(`invalid digits: ${yU}`);
+           oU = UU
+         }
+         return UU
+       }, () => new MU(oU)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4521-L4554` → after: `L20326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20326) · [Before (L4521-L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4521-L4554)

```diff
-   7922: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV,
-       g: () => pV,
-       i: () => gV,
-       m: () => fV,
-       n: () => jV,
-       o: () => tV,
-       s: () => SV
-     });
-     let tV = function(VV) {
-         return VV[VV.DEFAULT = 0] = "DEFAULT", VV[VV.BOAT = 1] = "BOAT", VV[VV.GLIDER = 2] = "GLIDER", VV[VV.BALLOON = 3] = "BALLOON", VV[VV.SLEEPING = 4] = "SLEEPING", VV[VV.RIDING_MOB = 5] = "RIDING_MOB", VV[VV.CAR = 6] = "CAR", VV[VV.HOVERCRAFT = 7] = "HOVERCRAFT", VV
-       }({}),
-       pV = function(VV) {
-         return VV[VV.WOOD = 0] = "WOOD", VV[VV.OBSIDIAN = 1] = "OBSIDIAN", VV[VV.SPEED = 2] = "SPEED", VV
-       }({}),
- ... (18 more removed lines; see GitHub link above)
+   7433: (UU, oU, yU) => {
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4556-L4559` → after: `L20328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20328) · [Before (L4556-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4556-L4559)

```diff
-       e: () => fV,
-       g: () => IV,
-       k: () => pV,
-       o: () => SV
+       b: () => DU
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4561-L4563` → after: `L20330-L20331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20330-L20331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20330-L20331) · [Before (L4561-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4561-L4563)

```diff
-     var tV = PV(414);
-     const pV = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...PV(672).w.map((VV => `${VV} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       fV = ["Obby RPG"];
+     var qU = !0,
+       RU = "Invariant failed";
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4565-L4572` → after: `L20333-L20338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20333-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/136.js#L20333-L20338) · [Before (L4565-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/136.js#L4565-L4572)

```diff
-     function IV(VV) {
-       const XV = VV.indexOf("|");
-       return -1 === XV ? {
-         item: VV,
-         clientPredictedThrower: null
-       } : {
-         item: VV.slice(0, XV),
-         clientPredictedThrower: VV.slice(XV + 1)
+     function DU(UU, oU) {
+       if (!UU) {
+         if (qU) throw new Error(RU);
+         var yU = "function" === typeof oU ? oU() : oU,
+           DU = yU ? "".concat(RU, ": ").concat(yU) : RU;
+         throw new Error(DU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/137.js#L5-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L6)

```diff
-   7931: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => tV
+   7908: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       Graph: () => LU,
+       debug: () => Hy,
+       default: () => xy,
+       graphlib: () => DU,
+       layout: () => my,
+       util: () => by,
+       version: () => Do
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L15-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/137.js#L15-L457) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/137.js#L8-L47)

```diff
-     const tV = {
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
+     var qU = Object.defineProperty,
+       RU = (UU, oU, yU) => ((UU, oU, yU) => oU in UU ? qU(UU, oU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: yU
+       }) : UU[oU] = yU)(UU, "symbol" != typeof oU ? oU + "" : oU, yU),
+       DU = {};
+     ((UU, oU) => {
+       for (var yU in oU) qU(UU, yU, {
+         get: oU[yU],
+         enumerable: !0
+       })
+     })(DU, {
+       Graph: () => LU,
+       alg: () => wU
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L50-L148` → after: `L460-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L460-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/137.js#L460-L2529) · [Before (L50-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/137.js#L50-L148)

```diff
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
-       survivalOnboarding: null,
-       middleTextTop: "",
- ... (83 more removed lines; see GitHub link above)
+       sU = () => 1;
+ 
+     function rU(UU, oU, yU, qU) {
+       return function(UU, oU, yU, qU) {
+         let RU, DU, VU = {},
+           kU = new lU,
+           MU = function(UU) {
+             let oU = UU.v !== RU ? UU.v : UU.w,
+               qU = VU[oU];
+             if (!qU) return;
+             let MU = yU(UU),
+               ZU = DU.distance + MU;
+             if (MU < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + UU + " Weight: " + MU);
+             ZU < qU.distance && (qU.distance = ZU, qU.predecessor = RU, kU.decrease(oU, ZU))
+           };
+         for (UU.nodes().forEach((function(UU) {
+ ... (2054 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L150-L173` → after: `L2531-L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2531-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/137.js#L2531-L2549) · [Before (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/137.js#L150-L173)

```diff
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
-       _health: null,
- ... (8 more removed lines; see GitHub link above)
+       Gy = ["labelpos"];
+ 
+     function Yy(UU) {
+       let oU = new LU({
+           multigraph: !0,
+           compound: !0
+         }),
+         yU = Ay(UU.graph());
+       return oU.setGraph(Object.assign({}, ly, Qy(yU, ey), oo(yU, sy))), UU.nodes().forEach((yU => {
+         let qU = Qy(Ay(UU.node(yU)), ry);
+         Object.keys(ay).forEach((UU => {
+           void 0 === qU[UU] && (qU[UU] = ay[UU])
+         })), oU.setNode(yU, qU);
+         let RU = UU.parent(yU);
+         void 0 !== RU && oU.setParent(yU, RU)
+       })), UU.edges().forEach((yU => {
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L15) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L4)

```diff
-   7962: (VV, XV, PV) => {
+   39584: (UU, oU, yU) => {
+     function qU(UU, oU, yU, qU) {
+       return !(yU && !UU.aimable) && (!oU || UU.gun && "head" !== qU)
+     }
+ 
+     function RU(UU) {
+       return Math.max(.1 * UU, 1)
+     }
+ 
+     function DU(UU, oU) {
+       return !UU && oU
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8` → after: `L19-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L19-L25) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L8)

```diff
-       j: () => fV
+       l: () => qU
+     })
+   },
+   39586: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       g: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10-L13` → after: `L27-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L27-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L27-L55) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L10-L13)

```diff
-     var tV = PV(873);
-     class pV extends Error {
-       constructor(VV) {
-         super("The game server didn't answer in time"), this.leg = VV, this.name = "SeatRequestTimedOut"
+     let qU = null;
+     const RU = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       DU = {
+         crosshairAccuracy: UU => {
+           const oU = RU.crosshairAccuracy.at(-1);
+           oU ? oU.hook(UU) : qU = UU
+         },
+         turnDamageIndicators: UU => {
+           var oU;
+           null === (oU = RU.turnDamageIndicators.at(-1)) || void 0 === oU || oU.hook(UU)
+         },
+         turnSoundCues: UU => {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L16-L18` → after: `L80-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L80-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L80-L3481) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L16-L18)

```diff
-     const fV = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
+   },
+   40721: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => TU,
+       f: () => VU
+     });
+     var qU = yU(11146),
+       RU = yU(11120),
+       DU = yU(411);
+     const VU = {
+       "Maple Door": {
+         positions: [{
+           block: "Maple Door",
+           x: 0,
+           y: 0,
+           z: 0
+ ... (3386 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20-L21` → after: `L3483-L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3483-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3483-L3642) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L20-L21)

```diff
-       get answered() {
-         return this.answers
+     };
+ 
+     function kU(UU) {
+       return {
+         [`${UU} Banner`]: {
+           positions: [{
+             block: `${UU} Banner`,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${UU} Banner Flag|meta|rot1|bot`,
+             x: 0,
+             y: 1,
+             z: 0
+           }]
+ ... (144 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23-L24` → after: `L3644-L3740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3644-L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3644-L3740) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L23-L24)

```diff
-       answer() {
-         this.answers++
+     }
+ 
+     function MU(UU) {
+       const oU = (0, DU.Ec)(UU);
+       return {
+         [oU]: {
+           positions: [{
+             block: oU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${oU} Top Left`,
+             x: 0,
+             y: 1,
+             z: 0
+ ... (81 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L26-L28` → after: `L3742-L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3742-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3742-L3819) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L26-L28)

```diff
-       add() {
-         this.count++;
-         for (const VV of this.waiting) VV()
+     }
+ 
+     function ZU(UU) {
+       const oU = `_${UU} Back`,
+         yU = `_${UU} Dish`;
+       return {
+         [UU]: {
+           positions: [{
+             block: UU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: oU,
+             x: 0,
+             y: 0,
+ ... (62 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L30-L31` → after: `L3821-L3843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3821-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3821-L3843) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L30-L31)

```diff
-       remove() {
-         this.count--
+     }
+ 
+     function nU(UU) {
+       const oU = `Small ${UU} Pod`;
+       return {
+         [oU]: {
+           positions: [{
+             block: oU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_Small ${UU} Pod Mid`,
+             x: 0,
+             y: 1,
+             z: 0
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L33-L41` → after: `L3845-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3845-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3845-L3866) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L33-L41)

```diff
-       whenSlow(VV) {
-         return this.count > 0 || VV.aborted ? Promise.resolve(!VV.aborted) : new Promise((XV => {
-           const PV = () => {
-             this.waiting.delete(PV), XV(!VV.aborted)
-           };
-           this.waiting.add(PV), VV.addEventListener("abort", PV, {
-             once: !0
-           })
-         }))
+     }
+     for (const hU in VU) {
+       for (const UU of VU[hU].positions)
+         if (UU.id = RU.i[UU.block].id, hU === UU.block && (0 !== UU.x || 0 !== UU.y || 0 !== UU.z)) throw new Error(`Multiblock "${hU}" has main block "${UU.block}" at non-origin position (${UU.x}, ${UU.y}, ${UU.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       VU[RU.i[hU].id] = VU[hU]
+     }
+     const TU = {};
+     for (const hU in VU)
+       for (const {
+           block: UU,
+           x: oU,
+           y: yU,
+           z: qU
+         }
+         of VU[hU].positions) {
+         const DU = {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L43` → after: `L3868-L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3868-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3868-L3888) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L43)

```diff
-     };
+   },
+   41147: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => MU,
+       h: () => kU
+     });
+     var qU = yU(11120),
+       RU = yU(11164),
+       DU = yU(11170);
+     const VU = RU.t.map((UU => {
+       let {
+         dx: oU,
+         dz: yU
+       } = UU;
+       return [oU, 0, yU]
+     }));
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L46-L48` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3891) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L46-L48)

```diff
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new tV.b(45e3, VV), this.slow = new tV.b(8e3, (() => {
-           this.countedSlow = !0, fV.add()
-         }))
+         this.model = UU, this.reshapeOffsets = [...VU, [0, -1, 0]]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L50-L51` → after: `L3893-L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3893-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3893-L3895) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L50-L51)

```diff
-       restart() {
-         fV.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       handles(UU) {
+         const oU = qU.i[UU];
+         return (null === oU || void 0 === oU ? void 0 : oU.model) === this.model && void 0 !== oU.attachedTop
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L53-L54` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3897-L3898) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L53-L54)

```diff
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       affects(UU) {
+         return this.handles(UU) || kU(UU) || (0, DU.s)(qU.i[UU])
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L56-L63` → after: `L3900-L3912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3900-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3900-L3912) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L56-L63)

```diff
-       answered() {
-         this.stop(), fV.answer()
-       }
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), fV.answer()
-       }
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, fV.remove())
+       shape(UU, oU, yU, VU, MU) {
+         let ZU = this.handles(UU(oU, yU + 1, VU)) ? RU.f : 0;
+         return RU.t.forEach(((MU, nU) => {
+           let {
+             dx: TU,
+             dz: hU
+           } = MU;
+           const PU = UU(oU + TU, yU, VU + hU);
+           (this.handles(PU) || kU(PU) || function(UU, oU) {
+             const yU = qU.i[UU];
+             return (0, DU.s)(yU) && (0, DU.p)(yU.meta.rot) === (0 !== RU.t[oU].dx)
+           }(PU, nU)) && (ZU |= 1 << nU)
+         })), (0, qU.j)((0, RU.j)(qU.i[MU].meta.rootName, ZU))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L67` → after: `L3916-L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3916-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3916-L3946) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L67)

```diff
-   38710: (VV, XV, PV) => {
+   40941: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       var yU;
+       oU || (oU = {});
+       const qU = null !== (yU = oU.customAttributes) && void 0 !== yU ? yU : {};
+       var RU, DU, VU;
+       "Gun" === (null === UU || void 0 === UU ? void 0 : UU.type) && (qU.shotsLeft = null !== (RU = null !== (DU = qU.shotsLeft) && void 0 !== DU ? DU : null === (VU = qU.gunStats) || void 0 === VU ? void 0 : VU.clipSize) && void 0 !== RU ? RU : UU.clipSize);
+       if (qU.enchantmentTier && (qU.enchantmentTier = qU.enchantmentTier.toString()), qU.enchantments)
+         for (const TU in qU.enchantments) {
+           const UU = qU.enchantments[TU];
+           if ("number" !== typeof UU) {
+             const oU = parseInt(UU);
+             isNaN(oU) || oU < 0 ? qU.enchantments[TU] = void 0 : qU.enchantments[TU] = oU > 1e9 ? 1e9 : oU
+           }
+         }
+       if (qU.enchantmentData)
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L69-L72` → after: `L3948-L3957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3948-L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3948-L3957) · [Before (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L69-L72)

```diff
-       e: () => tV,
-       g: () => pV,
-       h: () => fV,
-       l: () => IV
+       d: () => qU
+     })
+   },
+   41143: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => rU,
+       d: () => wU,
+       f: () => MU,
+       j: () => TU,
+       n: () => aU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L74-L75` → after: `L3959-L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3959-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3959-L3963) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L74-L75)

```diff
-     const tV = 1024,
-       pV = 1024 * tV;
+     var qU = yU(11120),
+       RU = yU(11150),
+       DU = yU(41147);
+     const VU = (0, qU.j)("Noticeboard"),
+       kU = (0, qU.j)("Standing Noticeboard|meta|rot4|lrud");
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L78` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3966) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L78)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, VV / pV)))
+       return VU <= UU && UU <= kU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L82` → after: `L3975-L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3975-L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L3975-L4094) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L82)

```diff
-       return (VV / pV).toFixed(1)
+       var oU, yU;
+       return "string" === typeof(null === UU || void 0 === UU || null === (oU = UU.persisted) || void 0 === oU || null === (yU = oU.shared) || void 0 === yU ? void 0 : yU.text)
+     }
+ 
+     function wU(UU) {
+       return CU(UU) && "" !== UU.persisted.shared.text.trim()
+     }
+ 
+     function KU(UU, oU) {
+       let [yU, , qU] = oU;
+       const [DU, , VU] = RU.A[UU][PU];
+       return yU * DU + qU * VU
+     }
+ 
+     function FU(UU, oU, yU) {
+       return yU[1] - oU[1] || KU(UU, oU) - KU(UU, yU)
+ ... (104 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L85` → after: `L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4097) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L85)

```diff
-   38972: (VV, XV, PV) => {
+   40547: (UU, oU, yU) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L87-L90` → after: `L4099-L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4099-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4099-L4100) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L87-L90)

```diff
-       c: () => fV,
-       e: () => gV,
-       h: () => SV,
-       i: () => IV,
+       d: () => OU,
+       g: () => aU,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L92-L93` → after: `L4102-L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4102-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4102-L4106) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L92-L93)

```diff
-       n: () => ZV,
-       o: () => bV
+       j: () => YU,
+       l: () => AU,
+       p: () => JU,
+       r: () => bU,
+       v: () => HU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L95-L105` → after: `L4108-L4571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4108-L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4108-L4571) · [Before (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L95-L105)

```diff
-     var tV = PV(219);
-     const pV = 32 * PV(38710).g,
-       fV = 6144,
-       IV = 4608,
-       SV = 512,
-       gV = function() {
-         const VV = bV(tV.e.maxChunkHorizAddDistance + 1, tV.e.maxChunkVertAddDistance + 1);
-         let XV = VV;
-         for (; cV(XV) < VV;) XV++;
-         return XV
-       }();
+     var qU = yU(7938),
+       RU = yU(40554),
+       DU = yU(411);
+     const VU = {
+         KZ: .25,
+         fluidDrag: 2,
+         fluidDragHorizontal: 0,
+         fluidDragVertical: 2,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.2,
+         canRun: !1,
+         jumpMultiplier: 0,
+         canAutoStep: !1,
+         canAutoStepByBlock: Object.fromEntries(DU.ad.map((UU => [UU, !0]))),
+         pose: "sitting",
+ ... (448 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L108` → after: `L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4574) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L108)

```diff
-       return Math.floor(pV * VV / fV)
+       return GU[UU]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L111-L120` → after: `L4577-L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4577-L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4577-L4578) · [Before (L111-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L111-L120)

```diff
-     function ZV(VV) {
-       const XV = cV(VV);
-       let PV = tV.e.maxChunkHorizAddDistance,
-         pV = tV.e.maxChunkVertAddDistance;
-       if (bV(PV + 1, pV + 1) <= XV) return null;
-       for (; bV(PV + 1, pV + 1) > XV && (PV > 0 || pV > 0);) PV > pV ? PV-- : pV--;
-       return {
-         horizontal: PV,
-         vertical: pV
-       }
+     function QU(UU, oU) {
+       return GU[UU].getAllSettingsForTier(oU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L123-L124` → after: `L4581-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4581-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4581-L4585) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L123-L124)

```diff
-     function cV(VV) {
-       return VV - Math.floor(VV / 6)
+     function* AU() {
+       for (const UU in GU) {
+         const oU = Number(UU);
+         yield oU
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L127-L133` → after: `L4588-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4588-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4588-L4590) · [Before (L127-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L127-L133)

```diff
-     function bV(VV, XV) {
-       const PV = Math.max(VV, XV);
-       let tV = 0;
-       for (let pV = -PV; pV <= PV; pV++)
-         for (let fV = -PV; fV <= PV; fV++)
-           for (let IV = -PV; IV <= PV; IV++) kV(VV, XV, pV, fV, IV) && tV++;
-       return tV
+     function HU(UU, oU, yU) {
+       const qU = oU ? UU.fluidSpeedMultiplier : yU ? UU.landSpeedMultiplier : UU.airSpeedMultiplier;
+       return UU.speedMultiplier * qU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L136-L138` → after: `L4593-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4593-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4593-L4594) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L136-L138)

```diff
-     function kV(VV, XV, PV, tV, pV) {
-       const fV = PV * PV + pV * pV;
-       return VV === XV ? fV + tV * tV <= VV * VV : VV > XV ? Math.abs(tV) <= XV && fV + tV * tV <= VV * VV : fV <= VV * VV && fV + tV * tV <= XV * XV
+     function bU(UU, oU, yU) {
+       return null !== UU.fixedHeading ? UU.fixedHeading : UU.steering ? oU : yU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L141` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4597) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L141)

```diff
-   38967: (VV, XV, PV) => {
+   40562: (UU, oU, yU) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L143-L149` → after: `L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4599) · [Before (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L143-L149)

```diff
-       e: () => KV,
-       h: () => NV,
-       k: () => JV,
-       o: () => GV,
-       p: () => vV,
-       s: () => qV,
-       t: () => oV
+       b: () => VU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L151-L171` → after: `L4601-L4606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4601-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4601-L4606) · [Before (L151-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L151-L171)

```diff
-     var tV = PV(219),
-       pV = PV(112),
-       fV = PV(146),
-       IV = PV(328),
-       SV = PV(4607),
-       gV = PV(5647),
-       jV = PV(706),
-       ZV = PV(740),
-       cV = PV(5650),
-       bV = PV(5661),
-       kV = PV(38972),
-       LV = PV(38975),
-       TV = PV(38982);
-     const wV = 1048576,
-       nV = 1024 * wV,
-       eV = 400 * wV,
- ... (5 more removed lines; see GitHub link above)
+     var qU = yU(422),
+       RU = yU.n(qU),
+       DU = yU(2298);
+     let VU;
+     var kU, MU, ZU, nU, TU, hU, PU, pU, mU;
+     const CU = [1, 2, 0, 8, "c", 155, 7, "e", 6, 57, 255, "length", "undefined", 144, 63, "fromCodePoint", 12, "push", 80, 96, 3, "h", 185, 194, 91, 5, 105, 8191, 88, 13, 14, 4, "b", 188, 42, 221, "i", "g", 237, "d", void 0, 21, 1023, "a", 103, 65536, 10, 55296, 56320, 218, 227,  … [truncated]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L173-L208` → after: `L4608-L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4608-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4608-L4620) · [Before (L173-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L173-L208)

```diff
-     function EV(VV, XV) {
-       const {
-         os: PV,
-         deviceMemory: tV
-       } = VV;
-       if ("ios" === PV) switch ((0, IV.d)(VV)) {
-         case "ipad_m":
-           return {
-             footprintBytes: FV(kV.c, XV), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
-             footprintBytes: lV, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
- ... (20 more removed lines; see GitHub link above)
+     function wU(...UU) {
+       return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = function(...UU) {
+         for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = '*2%,x"wp^89@DYRt_leHCr05${#i~TFSv.byk6PBf3!Zm=1j]}>Q[|L(+hcNIV?/X&;n:7OJ<uoqEWAUaszKgMd4)`G', UU[CU[1]] = "" + (UU[CU[2]] || ""), UU[CU[4]] = UU[CU[1]].length, UU[CU[9]] = [], UU[CU[7]] = CU[2], UU[CU[8]] = CU[2], UU[CU[6]] = -CU[0 … [truncated]
+           if (UU[-CU[5]] = UU[CU[0]].indexOf(UU[CU[1]][UU[CU[3]]]), UU[-CU[5]] !== -CU[0])
+             if (UU[CU[6]] < CU[2]) UU[CU[6]] = UU[-CU[5]];
+             else {
+               YU(UU[CU[6]] += UU[-CU[5]] * CU[24], UU[CU[7]] |= UU[CU[6]] << UU[CU[8]], UU[CU[8]] += (UU[CU[6]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
+               do {
+                 YU(UU[CU[9]].push(UU[CU[7]] & CU[10]), UU[CU[7]] >>= CU[3], UU[CU[8]] -= CU[3])
+               } while (UU[CU[8]] > CU[6]);
+               UU[CU[6]] = -CU[0]
+             } return UU[CU[6]] > -CU[0] && UU[CU[9]].push((UU[CU[7]] | UU[CU[6]] << UU[CU[8]]) & CU[10]), KU(UU[CU[9]])
+       }(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L211-L213` → after: `L4623-L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4623-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4623-L4624) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L211-L213)

```diff
-     function OV(VV) {
-       var XV;
-       return eV + (0, LV.i)(null !== (XV = VV.jsFloor) && void 0 !== XV ? XV : null) - LV.h
+     function KU(...UU) {
+       return UU[CU[11]] = CU[0], typeof nU !== CU[12] && nU ? (new nU).decode(new TU(UU[CU[2]])) : typeof hU !== CU[12] && hU ? hU.from(UU[CU[2]]).toString("utf-8") : mU(UU[CU[2]])
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L216-L218` → after: `L4627-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4627-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4627-L4691) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L216-L218)

```diff
-     function FV(VV) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eV) + VV * sV
-     }
+     function FU() {}
+     YU(kU = {}, MU = ["t}OS&10Xs/T?5zw", 'bo">`.Jq?+^_jRblVL)LkfAevD[Nsk~yi1u^9d^FN?{70"9', "yt)Lu(~DXIzW_I*e", 'r/uQ@sX$Zlw:`}#kd,Wo~[Y/il;a+K2ShLj8a?af"', "g{0x*U<e./P,2gQ3A+>ii", "Z:O}!LdfQD2iuk`_.LJ~X]sy{cfNr_^", "RZ6o.Nl{fCScP{f6`Q8</cBy#R`ISRu{Zf}wrN}H{CNa*", "%;lF@P&5v;MvC … [truncated]
+       var UU, oU, yU, qU = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }];
+       YU(UU = void 0, oU = []);
+       try {
+         YU(UU = Object, oU[CU[17]]("".__proto__.constructor.name))
+       } catch (TU) {}
+       UU: for (yU = CU[2]; yU < qU[CU[11]]; yU++) try {
+ ... (49 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L220-L229` → after: `L4693-L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4693-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4693-L4701) · [Before (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L220-L229)

```diff
-     function KV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zV(),
-         XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV.siteUsed;
-       if ("android" !== VV.os || "mobileAndroid" === XV) return !0;
-       const {
-         footprintBytes: PV,
-         basis: tV
-       } = EV(VV, OV(VV));
-       return "android" === tV || PV > 2 * nV
-     }
+           function qU(...UU) {
+             return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = yU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+           }
+           UU[CU[11]] = CU[2],
+             function(...UU) {
+               function yU(...UU) {
+                 for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = [], UU[CU[1]] = CU[2], UU[CU[20]] = UU[CU[2]].length, UU[-CU[41]] = CU[40], UU[CU[25]] = CU[40]); UU[CU[1]] < UU[CU[20]];) YU(UU[-CU[41]] = UU[CU[2]].charCodeAt(UU[CU[1]]++), UU[-CU[41]] >= CU[47] && UU[-CU[41]] <= 56319 &&  … [truncated]
+                 return UU[CU[0]]
+               }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L231-L234` → after: `L4703-L4706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4703-L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4703-L4706) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L231-L234)

```diff
-     function rV(VV, XV) {
-       const PV = Math.min(VV, FV(kV.c, XV));
-       return XV + Math.max(0, PV - XV) / 2
-     }
+               function qU(...oU) {
+                 for (YU(oU[CU[11]] = CU[0], oU[CU[43]] = oU[CU[2]].length, oU[CU[32]] = -CU[0], oU[CU[44]] = CU[40], oU[CU[39]] = ""); ++oU[CU[32]] < oU[CU[43]];) oU[CU[44]] = oU[CU[2]][oU[CU[32]]], oU[CU[44]] > 65535 && YU(oU[CU[44]] -= CU[45], oU[CU[39]] += UU[CU[43]](oU[CU[44] … [truncated]
+                 return oU[CU[39]]
+               }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L236-L264` → after: `L4708-L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4708-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4708-L4721) · [Before (L236-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L236-L264)

```diff
-     function WV(VV, XV, PV) {
-       var pV, fV, IV, gV, jV;
-       let ZV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const LV = OV(VV);
-       let {
-         footprintBytes: TV,
-         basis: wV,
-         namesLimit: nV
-       } = EV(VV, LV);
-       PV && (TV = rV(TV, LV), wV += "+killed", nV = !0), null !== XV && FV(XV, LV) < TV && (TV = FV(XV, LV), wV += "+learned", nV = !0), wV += (0, bV.H)(null !== (pV = VV.x32) && void 0 !== pV ? pV : null) + (0, cV.l)(null !== (fV = VV.lowRam) && void 0 !== fV ? fV : null) + (0,  … [truncated]
-       const YV = function(VV) {
-           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eV;
-           const PV = Math.floor((VV - XV) / sV);
-           return Math.min(kV.c, Math.max(kV.h, PV))
-         }(TV, LV),
-         CV = nV && YV < kV.c ? Math.min(YV, kV.e) : YV,
- ... (13 more removed lines; see GitHub link above)
+               function RU(...UU) {
+                 if (UU[CU[11]] = CU[0], UU[CU[2]] >= CU[47] && UU[CU[2]] <= 57343) {
+                   function oU(...UU) {
+                     for (YU(UU[CU[11]] = CU[0], UU[CU[52]] = '|kALZS;m<TpB8JY(Xe>=?l6sw9:@Ci"NF%Hh0cK*W2[,/D7r]$x.j`&3n1+v^RIMGd}#EOfPyVqa~5)z4u_QbUg{o!t', UU[-CU[49]] = "" + (UU[CU[2]] || ""), UU[CU[51]] = UU[-CU[49]].length, UU[CU[39]] = [], UU[CU[7]] = CU[2], UU[-CU[53]] = CU[ … [truncated]
+                       if (UU[CU[36]] = UU[CU[52]].indexOf(UU[-CU[49]][UU[-CU[50]]]), UU[CU[36]] !== -CU[0])
+                         if (UU[CU[6]] < CU[2]) UU[CU[6]] = UU[CU[36]];
+                         else {
+                           YU(UU[CU[6]] += UU[CU[36]] * CU[24], UU[CU[7]] |= UU[CU[6]] << UU[-CU[53]], UU[-CU[53]] += (UU[CU[6]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
+                           do {
+                             YU(UU[CU[39]].push(UU[CU[7]] & CU[10]), UU[CU[7]] >>= CU[3], UU[-CU[53]] -= CU[3])
+                           } while (UU[-CU[53]] > CU[6]);
+                           UU[CU[6]] = -CU[0]
+                         } return UU[CU[6]] > -CU[0] && UU[CU[39]].push((UU[CU[7]] | UU[CU[6]] << UU[-CU[53]]) & CU[10]), KU(UU[CU[39]])
+                   }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L266-L278` → after: `L4723-L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4723-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4723-L4728) · [Before (L266-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L266-L278)

```diff
-     function zV() {
-       var VV, XV, PV;
-       return dV ??= {
-         os: (0, pV.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, IV.e)()
-       }, {
-         ...dV,
-         x32: null !== (VV = (0, bV.D)()) && void 0 !== VV ? VV : void 0,
-         lowRam: null !== (XV = (0, cV.h)()) && void 0 !== XV ? XV : void 0,
-         jsFloor: null !== (PV = (0, SV.b)()) && void 0 !== PV ? PV : void 0
-       }
-     }
+                   function yU(...UU) {
+                     return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = oU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+                   }
+                   throw Error(yU(98) + yU(99) + yU(100) + UU[CU[2]].toString(16).toUpperCase() + (yU(101) + yU(102) + yU(CU[44]) + CU[7]))
+                 }
+               }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L280-L282` → after: `L4730-L4732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4730-L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4730-L4732) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L280-L282)

```diff
-     function uV() {
-       return WV(zV(), (0, gV.f)(), (0, jV.K)("wasm").length > 0, oV())
-     }
+               function DU(...oU) {
+                 return oU[CU[11]] = CU[1], UU[CU[43]](oU[CU[2]] >> oU[CU[0]] & CU[14] | CU[54])
+               }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L284-L290` → after: `L4734-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4734-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4734-L4890) · [Before (L284-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L284-L290)

```diff
-     function vV() {
-       return iV ??= (0, TV.r)(WV(zV(), null, !1, oV()).chunkCap), iV
-     }
-     const DV = "wasmMemoryRecord",
-       BV = {
-         halvedAt: null,
-         reloadSpent: !1
+               function VU(oU) {
+                 var yU;
+                 return (4294967168 & oU) == CU[2] ? UU[CU[43]](oU) : (yU = "", (4294965248 & oU) == CU[2] ? yU = UU[CU[43]](oU >> CU[8] & CU[55] | CU[52]) : (4294901760 & oU) == CU[2] ? YU(RU(oU), yU = UU[CU[43]](oU >> CU[16] & CU[56] | CU[67]), yU += DU(oU, CU[8])) : (4292870144 … [truncated]
+               }
+ 
+               function ZU(...UU) {
+                 for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = yU(UU[CU[2]]), UU[CU[1]] = UU[CU[0]].length, UU[CU[4]] = -CU[0], UU[CU[58]] = CU[40], UU[CU[59]] = ""); ++UU[CU[4]] < UU[CU[1]];) YU(UU[CU[58]] = UU[CU[0]][UU[CU[4]]], UU[CU[59]] += VU(UU[CU[58]]));
+                 return UU[CU[59]]
+               }
+ 
+               function nU(...oU) {
+                 function yU(UU) {
+                   var oU, yU, qU, RU, DU, VU, kU, MU = '[oDgilFCtGqsd6(_S]08<"&vQ^J=LOn.W3KBY`H?Up}Vz2E+5I#uAbxM,wkjr>ac7@/9)|mhfR$y:N!1X%{e;P4~Z*T';
+                   for (YU(oU = "" + (UU || ""), yU = oU.length, qU = [], RU = CU[2], DU = CU[2], VU = -CU[0]), kU = CU[2]; kU < yU; kU++) {
+                     var ZU = MU.indexOf(oU[kU]);
+                     if (ZU !== -CU[0])
+ ... (141 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L294-L299` → after: `L4894-L4909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4894-L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4894-L4909) · [Before (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L294-L299)

```diff
-       let VV = null;
-       try {
-         var XV;
-         VV = JSON.parse(null !== (XV = (0, ZV.n)((0, ZV.r)(), DV)) && void 0 !== XV ? XV : "null")
-       } catch {
-         return BV
+       YU = function() {}
+     }
+     VU = (...UU) => {
+       function oU(...UU) {
+         return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = function(...UU) {
+           for (YU(UU[CU[11]] = CU[0], UU[CU[73]] = 'B,=WTt]hlaMvOC%1#&YP2/}0c6~7!*$)3:d(FuJoSz[I;xmU4"qe._rEiypjwLk<QK5?@|VD^ZnGH`Af{R9Xb8N+s>g', UU[CU[32]] = "" + (UU[CU[2]] || ""), UU[CU[20]] = UU[CU[32]].length, UU[CU[39]] = [], UU[CU[57]] = CU[2], UU[-CU[44]] = CU[2], UU[-CU[ … [truncated]
+             if (UU[CU[74]] = UU[CU[73]].indexOf(UU[CU[32]][UU[CU[21]]]), UU[CU[74]] !== -CU[0])
+               if (UU[-CU[75]] < CU[2]) UU[-CU[75]] = UU[CU[74]];
+               else {
+                 YU(UU[-CU[75]] += UU[CU[74]] * CU[24], UU[CU[57]] |= UU[-CU[75]] << UU[-CU[44]], UU[-CU[44]] += (UU[-CU[75]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
+                 do {
+                   YU(UU[CU[39]].push(UU[CU[57]] & CU[10]), UU[CU[57]] >>= CU[3], UU[-CU[44]] -= CU[3])
+                 } while (UU[-CU[44]] > CU[6]);
+                 UU[-CU[75]] = -CU[0]
+               } return UU[-CU[75]] > -CU[0] && UU[CU[39]].push((UU[CU[57]] | UU[-CU[75]] << UU[-CU[44]]) & CU[10]), KU(UU[CU[39]])
+         }(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L301-L308` → after: `L4911-L5020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4911-L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L4911-L5020) · [Before (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L301-L308)

```diff
-       if ("object" !== typeof VV || null === VV) return BV;
-       const {
-         halvedAt: PV,
-         reloadSpent: tV
-       } = VV;
-       return {
-         halvedAt: "number" === typeof PV && Number.isFinite(PV) ? PV : null,
-         reloadSpent: !0 === tV
+       UU[CU[11]] = CU[3], wU(117) in FU && (module.exports = async (UU = () => {
+         throw new Error(wU(118))
+       }) => {
+         function oU(UU) {
+           var oU, yU, qU, RU, DU, VU, kU, MU = 'wO^WXcx"DP3SGErYo4pvm%2#~=sH:dN8(U)7J6*.|LA,znBe<!/9$R?t0Cbf1QZq+I@5ayu;{iKj&l>`T]}k_F[hgMV';
+           for (YU(oU = "" + (UU || ""), yU = oU.length, qU = [], RU = CU[2], DU = CU[2], VU = -CU[0]), kU = CU[2]; kU < yU; kU++) {
+             var ZU = MU.indexOf(oU[kU]);
+             if (ZU !== -CU[0])
+               if (VU < CU[2]) VU = ZU;
+               else {
+                 YU(VU += ZU * CU[24], RU |= VU << DU, DU += (VU & CU[27]) > CU[28] ? CU[29] : CU[30]);
+                 do {
+                   YU(qU.push(RU & CU[10]), RU >>= CU[3], DU -= CU[3])
+                 } while (DU > CU[6]);
+                 VU = -CU[0]
+               }
+ ... (94 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L310` → after: `L5022-L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5022-L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5022-L5035) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L310)

```diff
-     }
+       const nU = aU;
+       if (YU(RU()[oU(CU[66])](nU, eU, JU), nU[CU[0]] = CU[2], UU[CU[46]] = RU()[oU(165)](nU)), !ZU) {
+         function NU(...UU) {
+           for (YU(UU[CU[11]] = CU[0], UU[-CU[111]] = 'v4(CL"/H><n@9yBAuK2w0;q56x7+JQmdO].XDg3|~P`t:&{I^p!b}Mj$lE*R?f%S1#_=hVaY)sco,ezNGZi8WTFrU[k', UU[CU[32]] = "" + (UU[CU[2]] || ""), UU[CU[4]] = UU[CU[32]].length, UU[CU[31]] = [], UU[CU[7]] = CU[2], UU[CU[61]] = CU[2], UU[CU[6] … [truncated]
+             if (UU[-CU[112]] = UU[-CU[111]].indexOf(UU[CU[32]][UU[CU[3]]]), UU[-CU[112]] !== -CU[0])
+               if (UU[CU[6]] < CU[2]) UU[CU[6]] = UU[-CU[112]];
+               else {
+                 YU(UU[CU[6]] += UU[-CU[112]] * CU[24], UU[CU[7]] |= UU[CU[6]] << UU[CU[61]], UU[CU[61]] += (UU[CU[6]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
+                 do {
+                   YU(UU[CU[31]].push(UU[CU[7]] & CU[10]), UU[CU[7]] >>= CU[3], UU[CU[61]] -= CU[3])
+                 } while (UU[CU[61]] > CU[6]);
+                 UU[CU[6]] = -CU[0]
+               } return UU[CU[6]] > -CU[0] && UU[CU[31]].push((UU[CU[7]] | UU[CU[6]] << UU[CU[61]]) & CU[10]), KU(UU[CU[31]])
+         }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L312-L314` → after: `L5037-L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5037-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5037-L5039) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L312-L314)

```diff
-     function oV() {
-       return null !== QV().halvedAt
-     }
+         function zU(UU) {
+           return typeof kU[UU] === CU[12] ? kU[UU] = NU(MU[UU]) : kU[UU]
+         }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L316-L322` → after: `L5041-L5056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5041-L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5041-L5056) · [Before (L316-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L316-L322)

```diff
-     function hV(VV) {
-       const XV = (0, ZV.r)(),
-         PV = JSON.stringify(VV);
-       try {
-         null === XV || void 0 === XV || XV.setItem(DV, PV)
-       } catch {
-         return !1
+         function vU(...UU) {
+           YU(UU[CU[11]] = CU[2], UU[CU[32]] = function(...UU) {
+             for (YU(UU[CU[11]] = CU[0], UU[CU[43]] = UU[CU[2]].length, UU[-CU[114]] = [], UU[CU[20]] = CU[2], UU[CU[113]] = CU[2], UU[CU[2]].sort(((UU, oU) => UU - oU))), UU[CU[7]] = CU[2]; UU[CU[7]] < UU[CU[43]]; UU[CU[7]]++)
+               if (!(UU[CU[7]] > CU[2] && UU[CU[2]][UU[CU[7]]] === UU[CU[2]][UU[CU[7]] - CU[0]]))
+                 for (YU(UU[CU[20]] = UU[CU[7]] + CU[0], UU[CU[113]] = UU[CU[43]] - CU[0]); UU[CU[20]] < UU[CU[113]];)
+                   if (UU[CU[2]][UU[CU[7]]] + UU[CU[2]][UU[CU[20]]] + UU[CU[2]][UU[CU[113]]] < CU[2]) UU[CU[20]]++;
+                   else if (UU[CU[2]][UU[CU[7]]] + UU[CU[2]][UU[CU[20]]] + UU[CU[2]][UU[CU[113]]] > CU[2]) UU[CU[113]]--;
+             else {
+               for (UU[-CU[114]].push([UU[CU[2]][UU[CU[7]]], UU[CU[2]][UU[CU[20]]], UU[CU[2]][UU[CU[113]]]]); UU[CU[20]] < UU[CU[113]] && UU[CU[2]][UU[CU[20]]] === UU[CU[2]][UU[CU[20]] + CU[0]];) UU[CU[20]]++;
+               for (; UU[CU[20]] < UU[CU[113]] && UU[CU[2]][UU[CU[113]]] === UU[CU[2]][UU[CU[113]] - CU[0]];) UU[CU[113]]--;
+               YU(UU[CU[20]]++, UU[CU[113]]--)
+             }
+             return UU[-CU[114]]
+           }, console.log(UU[CU[32]]))
+         }
+         zU(CU[115]) + "r" in FU && vU(), UU[CU[46]] *= UU[CU[32]]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L324-L325` → after: `L5058-L5074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5058-L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5058-L5074) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L324-L325)

```diff
-       return (0, ZV.n)(XV, DV) === PV
-     }
+       const TU = UU[CU[8]][oU(CU[62]) + oU(168) + oU(169)],
+         hU = TU ? Math[oU(170)](TU, UU[CU[46]]) : UU[CU[46]];
+       RU()[oU(171) + oU(CU[113])](nU, nU);
+       const PU = UU[CU[6]] !== CU[83] && UU[CU[6]] !== void CU[2] ? UU[CU[6]] : UU[CU[8]][oU(173) + oU(174) + oU(175) + oU(176)];
+       if (hU > CU[2]) {
+         function tU(...UU) {
+           for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = 'DrO>5<67HSK_o`&jwed:=aU^2f@?3QvA.$+#XJ)lYPy|FsMpZxBkIEWN91g]zCqL[/uRh},mT0*"cV;Gi%tb!({n4~8', UU[CU[32]] = "" + (UU[CU[2]] || ""), UU[CU[20]] = UU[CU[32]].length, UU[CU[115]] = [], UU[CU[25]] = CU[2], UU[CU[61]] = CU[2], UU[CU[37 … [truncated]
+             if (UU[CU[36]] = UU[CU[0]].indexOf(UU[CU[32]][UU[CU[21]]]), UU[CU[36]] !== -CU[0])
+               if (UU[CU[37]] < CU[2]) UU[CU[37]] = UU[CU[36]];
+               else {
+                 YU(UU[CU[37]] += UU[CU[36]] * CU[24], UU[CU[25]] |= UU[CU[37]] << UU[CU[61]], UU[CU[61]] += (UU[CU[37]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
+                 do {
+                   YU(UU[CU[115]].push(UU[CU[25]] & CU[10]), UU[CU[25]] >>= CU[3], UU[CU[61]] -= CU[3])
+                 } while (UU[CU[61]] > CU[6]);
+                 UU[CU[37]] = -CU[0]
+               } return UU[CU[37]] > -CU[0] && UU[CU[115]].push((UU[CU[25]] | UU[CU[37]] << UU[CU[61]]) & CU[10]), KU(UU[CU[115]])
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L327-L338` → after: `L5076-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5076-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5076-L5078) · [Before (L327-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L327-L338)

```diff
-     function qV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const PV = QV();
-       return null === PV.halvedAt ? hV({
-         halvedAt: VV,
-         reloadSpent: XV
-       }) ? (iV = null, aV = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : PV.reloadSpent ? "spent" : hV({
-         ...PV,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
-     }
+         function gU(...UU) {
+           return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = tU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+         }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L340-L342` → after: `L5080-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5080-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5080-L5083) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L340-L342)

```diff
-     function GV() {
-       return aV ??= uV(), aV
-     }
+         function LU(...UU) {
+           function oU(...UU) {
+             return UU[CU[11]] = CU[0], UU[CU[2]][CU[0]] * CU[117] + (UU[CU[2]][CU[2]] < CU[2] ? CU[116] | UU[CU[2]][CU[2]] : UU[CU[2]][CU[2]])
+           }
```
