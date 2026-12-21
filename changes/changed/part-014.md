# Changed — Bundle Modifications Report (Part 014 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `14 / 77` (**284** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 23. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L400-L449` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L611) · [Before (L400-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L400-L449)

```diff
-       let {
-         race: Pe,
-         team: Ne,
-         openPrize: Me
-       } = ee;
-       const {
-         t: qe
-       } = (0, Ye.D)(), ye = Pe.prizes[Ne], te = ke(qe, Ne), le = null === Pe.result && Pe.own.team === Ne && Pe.own.superGems > 0 ? ie(be(Pe, Pe.own.place)) : null, se = [{
-         piece: "skin",
-         title: qe("teamRace:topPlayers", {
-           places: Pe.prizePlaces,
-           team: te
-         })
-       }, {
-         piece: "boots",
-         title: qe("teamRace:everyoneElse")
- ... (34 more removed lines; see GitHub link above)
+       return "lite" === EE ? "webgpu" : "webgl2" === EE || "babylon" === EE ? "webgl" : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L453-L492` → after: `L615-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L615-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L615-L712) · [Before (L453-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L453-L492)

```diff
-       let {
-         prizes: Pe,
-         piece: Ne,
-         title: Me,
-         own: ye = !1,
-         className: te,
-         onOpen: le
-       } = ee;
-       const {
-         t: se
-       } = (0, Ye.D)(), xe = Oe(se, Pe, Ne);
-       return (0, We.jsxs)("button", {
-         type: "button",
-         className: qe()("TeamRaceTier", `TeamRaceTier-${Ne}`, te, {
-           TeamRaceTierOwn: ye
-         }),
- ... (24 more removed lines; see GitHub link above)
+       return "none" === EE || "compatibility_mode" === EE
+     }
+     async function fm() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hm();
+       const mE = await async function(EE) {
+         var mE, XE, uE, OE, pE, UE, DE, qE, CE, IE;
+         const cE = Wm(EE),
+           {
+             source: LE
+           } = cE,
+           ME = !cE.asked,
+           eE = "gpu" in cE && cE.heldBack,
+           AE = function(EE) {
+             let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+             return eE && !Bm(EE) ? {
+               reason: "webgl_holdback",
+ ... (82 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L495-L496` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L715) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L495-L496)

```diff
-     function NP(ee) {
-       var Pe;
+     function Km(EE, mE, XE) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L498-L499` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L717-L719) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L498-L499)

```diff
-         race: Ne,
-         close: Me
+         intelGen9: uE,
+         webGlArm: OE,
+         webGlDefaultFamily: pE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L501-L521` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L721) · [Before (L501-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L501-L521)

```diff
-       (0, Le.usePurchasesAllowed)(), (0, he.h)();
-       const qe = null !== (Pe = Ne.hyperBonus) && void 0 !== Pe ? Pe : null;
-       return null === qe || Date.now() >= Ne.endsAtMs ? null : qe.subscribed ? (0, We.jsx)("div", {
-         className: "TeamRaceHyperLine",
-         children: (0, We.jsx)(ae, {
-           labelKey: "teamRace:hyperYours",
-           gems: qe.dailySuperGems
-         })
-       }) : (0, me.j)() && (0, Le.subscriptionsSold)() ? (0, We.jsx)(ue.d, {
-         className: "HyperRankOneOff TeamRaceHyperLine",
-         analyticsClick: {
-           id: "team_race.hyper_rank_subscribe"
-         },
-         onClick: () => {
-           Me(), (0, me.q)(void 0, "teamRaceHyperRank")
-         },
- ... (5 more removed lines; see GitHub link above)
+       return "default" !== EE ? null : uE && XE.intelGen9OnWebGl() ? "intel_gen9" : null !== OE && XE.gpuClassOnWebGl(OE) ? "gpu_class_webgl" : pE ? "gpu_wasm_arm" : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L524` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L724) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L524)

```diff
-     function MP(ee) {
+     function gm(EE, mE) {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L526-L527` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L726) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L526-L527)

```diff
-         prizes: Pe,
-         openPrize: Ne
+         source: XE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L529-L542` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L728-L729) · [Before (L529-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L529-L542)

```diff
-       const {
-         t: Me
-       } = (0, Ye.D)();
-       return (0, We.jsx)(PP, {
-         prizes: Pe,
-         piece: "gloves",
-         title: Me("teamRace:hyperPiece"),
-         className: "TeamRaceHyperPiece",
-         onOpen: Ne
-       })
-     }
-     var qP = Ne(1982),
-       yP = Ne(4928),
-       YP = Ne(5060);
+       return "pack" === XE || "claim" === XE ? void 0 : (0, gE.l)(XE, EE.defaultCompatibility)
+     }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L545-L595` → after: `L732-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L732-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L732-L786) · [Before (L545-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L545-L595)

```diff
-       let {
-         race: Pe,
-         team: Ne,
-         piece: Me,
-         back: ye
-       } = ee;
-       const {
-         t: te
-       } = (0, Ye.D)(), le = Pe.prizes[Ne], se = ke(te, Ne), xe = Ge(le, Me);
-       return (0, We.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
-         children: [(0, We.jsx)("div", {
-           className: "PremiumCurrencyPurchaseTitle SmallTextBold",
-           children: Oe(te, le, Me)
-         }), (0, We.jsxs)("div", {
-           className: "TeamRacePrizeDetailStage",
- ... (35 more removed lines; see GitHub link above)
+       const mE = EE.override(),
+         XE = EE.webGpuSetting(),
+         uE = null === mE && !0 !== XE && EE.rc(),
+         OE = null !== mE || null !== XE || uE ? null : EE.claimed(),
+         pE = null !== mE ? "override" : !0 === XE ? "setting" : uE ? "pack" : !1 === XE ? "setting" : null !== OE ? "claim" : "default",
+         lE = function(EE) {
+           return "override" === EE || "setting" === EE
+         }(pE);
+       if ("webgl" === mE || "webgl1" === mE || "webgl" === OE || "setting" === pE && !1 === XE) return {
+         source: pE,
+         asked: lE,
+         refused: "not_requested"
+       };
+       if (!EE.gpu) return {
+         source: pE,
+         asked: lE,
+ ... (39 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L599-L612` → after: `L790-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L790-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L790-L806) · [Before (L599-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L599-L612)

```diff
-       const [Ne, Me] = (0, ye.useState)(null);
-       return [null === Ne ? null : (0, We.jsx)(tP, {
-         race: ee,
-         team: Ne.team,
-         piece: Ne.piece,
-         back: () => {
-           Me(null)
-         }
-       }), function(ee) {
-         Me({
-           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pe,
-           piece: ee
-         })
-       }]
+       return "vega_webgpu_no_indirect" === EE.vegaArm || (!(null === EE.adapter || !(0, JE.u)(EE.adapter, mE) || "gen9_no_indirect" !== ME.b.intel_gen9_indirect_v1) || (!(null === EE.adapter || !(0, JE.s)(EE.adapter, mE)) || null))
+     }
+     async function Gm(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hm().gpu,
+         uE = arguments.length > 3 ? arguments[3] : void 0;
+       const OE = Fm(EE, mE, uE);
+       if (null !== OE) return OE;
+       if (null === XE) return !1;
+       try {
+         var pE;
+         const EE = await (0, sE.j)(XE.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async EE => (null !== EE && await (0, QE.g)(EE), EE))), eX, `the low-power requestAdapter didn't settle in ${eX/1e3} s`);
+         return (0, JE.s)(null !== (pE = null === EE || void 0 === EE ? void 0 : EE.info) && void 0 !== pE ? pE : {}, uE)
+       } catch (lE) {
+         return lE instanceof sE.f
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L615-L640` → after: `L809-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L809-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L809-L813) · [Before (L615-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L615-L640)

```diff
-     function sP(ee) {
-       let {
-         race: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Ye.D)(), {
-         team: Me,
-         place: qe,
-         prizeCutoff: ye,
-         superGems: te
-       } = Pe.own, le = ke(Ne, Me);
-       if (null !== Pe.result) return null;
-       if (te > 0 && "rest" !== be(Pe, qe) || null === ye) return null;
-       const se = Math.max(ye - te + 1, 1);
-       return (0, We.jsx)("span", {
- ... (10 more removed lines; see GitHub link above)
+     function nm(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, LE.pageOperatingSystem)();
+       if ("webgpu" !== EE.backend) return !1;
+       const OE = uX(EE, mE, "terrainFetch", "texture", "storage");
+       return null !== OE ? OE : null !== EE.adapter && ((0, JE.m)(EE.adapter, XE) || (0, JE.k)(EE.adapter, uE))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L645-L745` → after: `L816-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L816-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L816-L820) · [Before (L645-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L645-L745)

```diff
-     function RP(ee) {
-       let {
-         race: Pe,
-         team: Ne,
-         row: Me,
-         rowKey: ye,
-         open: te,
-         toggle: le,
-         openPrize: se,
-         rowRef: xe
-       } = ee;
-       const {
-         t: Re
-       } = (0, Ye.D)(), {
-         place: Le,
-         superGems: me,
- ... (85 more removed lines; see GitHub link above)
+     function Vm(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LE.pageOperatingSystem)();
+       if ("webgpu" !== EE.backend) return !1;
+       const uE = uX(EE, mE, "terrainSlots", "offset", "instance");
+       return null !== uE ? uE : null !== EE.adapter && null !== XE && (0, JE.g)(EE.adapter, XE)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L748-L835` → after: `L823-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L823-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L823-L826) · [Before (L748-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L748-L835)

```diff
-     function LP(ee) {
-       let {
-         race: Pe,
-         teamState: Ne,
-         share: Me,
-         lists: te,
-         shown: le,
-         openPrize: se,
-         openKey: Qe,
-         setOpenKey: xe,
-         scrollMemory: Re
-       } = ee;
-       const {
-         t: Le
-       } = (0, Ye.D)(), {
-         team: me,
- ... (72 more removed lines; see GitHub link above)
+     function Ym(EE, mE) {
+       if ("webgpu" !== EE.backend) return !1;
+       const XE = uX(EE, mE, "skyOrder", "early", "last");
+       return null !== XE ? XE : null !== EE.adapter && (0, lE.h)(EE.adapter.vendor, EE.adapter.architecture) === Dm
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L838-L906` → after: `L830-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L830-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L830-L834) · [Before (L838-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L838-L906)

```diff
-     function mP(ee) {
-       let {
-         race: Pe,
-         lists: Ne
-       } = ee;
-       const {
-         t: Me
-       } = (0, Ye.D)(), [te, le] = (0, ye.useState)(Pe.own.team), [se, Qe] = lP(Pe, Pe.own.team), [xe, Re] = (0, ye.useState)({
-         sun: null,
-         moon: null
-       }), Le = (ee, Pe) => {
-         Re((Ne => ({
-           ...Ne,
-           [ee]: Pe
-         })))
-       }, me = (0, ye.useRef)({
- ... (53 more removed lines; see GitHub link above)
+     function rm(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LE.pageOperatingSystem)();
+       if ("webgpu" !== EE.backend) return !1;
+       const uE = uX(EE, mE, "uploadCopies", "off", "on");
+       return null !== uE ? uE : !("compatibility_mode" !== EE.reason || null === XE || !km.has(XE)) || null !== EE.adapter && "powervr_rogue" === (0, lE.h)(EE.adapter.vendor, EE.adapter.architecture)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L911-L914` → after: `L837-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L837-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L837-L840) · [Before (L911-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L911-L914)

```diff
-     function HP(ee) {
-       (0, ye.useEffect)((() => {
-         ee && le.soundManager.play("exp_levelup", .6)
-       }), [ee])
+     function Zm(EE, mE, XE) {
+       if ("webgpu" !== EE.backend) return !1;
+       const uE = uX(EE, mE, "sceneDepth", "off", "on");
+       return null !== uE ? uE : null !== EE.adapter && (0, JE.o)(EE.adapter, XE)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L917-L925` → after: `L843-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L843-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L843-L863) · [Before (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L917-L925)

```diff
-     function XP(ee) {
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       te.NotificationProvider.showCustomPopup({
-         body: ee,
-         middleScreenPopupClassName: qe()("PremiumCurrencyPurchasePopup TeamRacePopup", {
-           TeamRacePopupWide: Pe
-         }),
-         unlockPointerKey: "teamRace"
-       })
+     function dm(EE, mE) {
+       return "webgl" === EE.backend || "webgl1" === EE.backend ? uX(EE, mE, "instancedTerrain", "1", "0") : null
+     }
+ 
+     function am(EE, mE, XE) {
+       var uE;
+       return "webgl" !== EE.backend ? null : null !== (uE = uX(EE, mE, "lifeformFold", "1", "0")) && void 0 !== uE ? uE : !XE && null
+     }
+ 
+     function tm(EE, mE) {
+       if ("webgl" === EE.backend) {
+         var XE;
+         const uE = !0 === uX(EE, mE, "glFenceTrim", "on", "off"),
+           OE = !0 === uX(EE, mE, "constantArrays", "on", "off"),
+           pE = null !== (XE = uX(EE, mE, "particleRecords", "inst", "tex")) && void 0 !== XE ? XE : "inst" === ME.b.infernal_records_inst_v1;
+         return (uE ? KE.d : 0) | (OE ? KE.c : 0) | (pE ? KE.f : 0)
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L929-L932` → after: `L867-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L867-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L867-L872) · [Before (L929-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L929-L932)

```diff
-       null !== ee.result ? ((0, hP.i)("result", ee.raceId, Pe), VP(ee, ee.result, !0)) : (0, hP.e)("intro", ee.raceId, Pe) ? FP(ee) : ((0, hP.i)("intro", ee.raceId, Pe), XP((Pe => (0, We.jsx)(ZP, {
-         race: ee,
-         close: Pe
-       }))))
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LE.pageOperatingSystem)();
+       if ("webgl" !== EE.backend) return 0;
+       const uE = uX(EE, mE, "vaoPool", "1", "0");
+       if (!(null !== uE && void 0 !== uE ? uE : "ios" === XE)) return 0;
+       const OE = !0 === uX(EE, mE, "vaoPoolSize", "256", "64");
+       return KE.n | (OE ? KE.k : 0)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L936-L942` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L876) · [Before (L936-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L936-L942)

```diff
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       XP((Me => (0, We.jsx)(kP, {
-         race: ee,
-         result: Pe,
-         close: Me,
-         sting: Ne
-       })))
+       return "webgpu" !== EE.backend || mE && (null === EE.adapter || !(0, oE.R)(EE.adapter))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L945-L949` → after: `L879-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L879-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L879-L887) · [Before (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L945-L949)

```diff
-     function FP(ee) {
-       XP((Pe => (0, We.jsx)(zP, {
-         opened: ee,
-         close: Pe
-       })))
+     function XX(EE, mE, XE, uE) {
+       const OE = new URLSearchParams(mE).get(XE),
+         pE = null !== OE && void 0 !== OE ? OE : null === EE ? null : (0, qE.g)(XE);
+       return null !== pE && uE(pE) ? (xm ||= null === OE && "webgpu" === (null === EE || void 0 === EE ? void 0 : EE.backend), pE) : null
+     }
+ 
+     function uX(EE, mE, XE, uE, OE) {
+       const pE = XX(EE, mE, XE, (EE => EE === uE || EE === OE));
+       return null === pE ? null : pE === uE
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L953-L961` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L891) · [Before (L953-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L953-L961)

```diff
-       let {
-         opened: Pe
-       } = ee;
-       const Ne = (0, uP.d)(!0, !0),
-         Me = "loaded" === Ne.status && Ne.race.raceId === Pe.raceId;
-       return (0, We.jsx)(mP, {
-         race: Me ? Ne.race : Pe,
-         lists: Me ? "loaded" : "loading" === Ne.status ? "loading" : "error"
-       })
+       return null !== EE && "missing" in EE
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L965-L1023` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L895) · [Before (L965-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L965-L1023)

```diff
-       let {
-         race: Pe,
-         close: Ne
-       } = ee;
-       const {
-         t: Me,
-         selectedLanguage: ye
-       } = (0, Ye.D)(), te = Pe.own.team, le = ke(Me, te), [se, Qe] = lP(Pe, te);
-       if (HP(!0), null !== se) return se;
-       const xe = ee => (0, Ye.g)(ye.code, "teamRace:dates", ee, {
-         day: "numeric",
-         month: "short"
-       });
-       return (0, We.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace",
-         children: [(0, We.jsx)("div", {
- ... (43 more removed lines; see GitHub link above)
+       return 1 === EE.missing.length && EE.missing[0] === Xm
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1027-L1052` → after: `L899-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L899-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L899-L930) · [Before (L1027-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1027-L1052)

```diff
-       let {
-         race: Pe,
-         close: Ne,
-         from: Me
-       } = ee;
-       const {
-         t: qe
-       } = (0, Ye.D)();
-       return (0, We.jsxs)(Re.Z, {
-         className: "TeamRaceLeaderboardLink",
-         analyticsClick: {
-           id: "team_race.leaderboard",
-           value: Me
-         },
-         onClick: () => {
-           Ne(),
- ... (10 more removed lines; see GitHub link above)
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !qX(),
+         XE = arguments.length > 2 ? arguments[2] : void 0;
+       return mE ? function(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UE.e,
+           XE = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const uE = "start_failed" === EE || "pipeline_failed" === EE,
+             OE = (0, Em.j)(EE, XE),
+             pE = mE.turnOffWebGpuAfterDeviceLoss(uE ? "visible" : (0, oE.k)((0, AE.j)()), uE, OE);
+           return xm && (0, qE.v)("webgpuLoss"), mE.isWebGpuOffAfterLoss() && "webgpu" === Rm(PE.f.getItem(IE.f)) && PE.f.removeItem(IE.f), (0, DE.k)("webgpuloss") && (0, CE.d)((mE => {
+             var XE;
+             mE.noteWebGpuLoss("wasm", pE ? EE : `${EE}, which storage didn't keep`, null !== (XE = OE.message) && void 0 !== XE ? XE : null)
+           })), pE
+         } catch {
+           return !1
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1056-L1094` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L934) · [Before (L1056-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1056-L1094)

```diff
-       let {
-         race: Pe,
-         close: Ne
-       } = ee;
-       const {
-         t: Me
-       } = (0, Ye.D)(), {
-         team: ye,
-         superGems: te,
-         place: le
-       } = Pe.own, se = ke(Me, ye);
-       return (0, We.jsxs)("div", {
-         className: qe()("TeamRaceYou SmallTextBold", De(ye)),
-         children: [(0, We.jsxs)("span", {
-           className: "TeamRaceYouScore",
-           children: [(0, We.jsx)(ze.e, {
- ... (23 more removed lines; see GitHub link above)
+       return !!IX(EE) || EE instanceof Error && !(EE instanceof WebAssembly.RuntimeError) && EE.message.startsWith(`${SE.E.RenderSurfaceUnusable}:`)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1103-L1148` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L939-L942) · [Before (L1103-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1103-L1148)

```diff
-         t: Me
-       } = (0, Ye.D)(), qe = function(ee) {
-         const Pe = (0, uP.d)(!0);
-         return "loaded" === Pe.status && Pe.race.raceId === ee.raceId ? Pe.race : ee
-       }(Pe), [ye, te] = lP(qe, qe.own.team);
-       return null !== ye ? ye : (0, We.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace",
-         children: [(0, We.jsxs)("div", {
-           className: "TeamRaceHead",
-           children: [(0, We.jsx)("div", {
-             className: "PremiumCurrencyPurchaseTitle SmallTextBold",
-             children: Me("teamRace:title")
-           }), (0, We.jsx)(Ae, {
-             race: qe
-           })]
-         }), (0, We.jsx)(pe, {
- ... (30 more removed lines; see GitHub link above)
+         name: mE,
+         message: XE
+       } = null !== EE && void 0 !== EE ? EE : {};
+       return "InvalidStateError" === mE && "string" === typeof XE && XE.startsWith("GPUDevice.")
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1152-L1176` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L946-L947) · [Before (L1152-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1152-L1176)

```diff
-       let {
-         race: Pe,
-         result: Ne,
-         className: Me
-       } = ee;
-       const {
-         t: ye
-       } = (0, Ye.D)(), {
-         team: te,
-         superGems: le,
-         place: se
-       } = Pe.own, Qe = Ne.winningTeam === te && "top" !== Ne.ownPrize && "skin" !== Ne.ownPrize && null !== se && se <= Pe.prizePlaces, xe = null !== se && !Qe;
-       return (0, We.jsxs)("span", {
-         className: qe()("TeamRaceFinalScore", Me, De(te)),
-         children: [(0, We.jsx)(ae, {
-           labelKey: "teamRace:yourScore",
- ... (9 more removed lines; see GitHub link above)
+       const mE = EE;
+       return "function" === typeof mE.M_ && "function" === typeof mE.J_ ? mE : null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1180-L1285` → after: `L951-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L951-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L951-L1006) · [Before (L1180-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1180-L1285)

```diff
-       let {
-         race: Pe,
-         result: Ne,
-         close: Me,
-         sting: ye
-       } = ee;
-       const {
-         t: te
-       } = (0, Ye.D)(), {
-         winningTeam: le,
-         ownPrize: xe,
-         restPrizeTo: Le
-       } = Ne, {
-         team: me,
-         superGems: he
-       } = Pe.own, ue = le === me, He = Pe.prizes[me], Xe = ke(te, me), de = ie(null !== xe && void 0 !== xe ? xe : "skin"), Ve = Oe(te, He, de), Fe = null === xe ? null : "rest" === xe ? He.restPack : He.topPack, Se = "rest" === xe && !0 === Ne.ownHyperPiece, [Ze, je] = lP(Pe, me … [truncated]
- ... (90 more removed lines; see GitHub link above)
+       return "function" === typeof EE.hL ? EE : null
+     }
+     const MX = "openRenderer";
+     const eX = 5e3,
+       AX = 15e3;
+     async function PX(EE, mE, XE, uE, OE, pE) {
+       const lE = () => (0, sE.j)(function(EE, mE, XE, uE, OE, pE) {
+           const lE = (0, RE.f)(EE, mE, (() => EE.hL(XE, uE, OE, pE.indirectHangs, pE.storagePullBreaks, pE.splitPassBreaks, pE.earlySky, pE.instancedTerrain, pE.cellLight, pE.framesAhead, pE.webGpuRestores, pE.bufferCopiesCrash, pE.khrWarmLinks, pE.heldFrames, pE.lifeformFold, pE … [truncated]
+             {
+               firstVertex: UE
+             } = pE;
+           return void 0 === UE ? lE : lE.then((EE => ((0, fE.b)(XE, UE), EE)))
+         }(EE, mE, XE, uE, OE, pE), AX, `${SE.E.RenderSurfaceUnusable}: the renderer didn't open in ${AX/1e3} s`, JX),
+         UE = new BE.d(XE);
+       try {
+         return await lE()
+ ... (40 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1288` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1009) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1288)

```diff
-   38488: (ee, Pe, Ne) => {
+   41317: (EE, mE, XE) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1292` → after: `L1015-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1015-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1015-L1070) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1292)

```diff
-     var Me = Ne(3377);
+     var uE = XE(7630),
+       OE = XE(5735),
+       pE = XE(1120),
+       lE = XE(5801);
+ 
+     function UE() {
+       return (0, OE.j)() || (0, lE.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, pE.h)() ? "low" : "classic"
+     }
+     const DE = {
+         classic: 0,
+         low: 1
+       },
+       qE = 0,
+       CE = 1,
+       IE = 2,
+       cE = 3,
+ ... (40 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1295` → after: `L1073-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1073-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1073-L1074) · [Before (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1295)

```diff
-       return ee === (0, Me.g)().Cp ? (0, Me.g)().Ip : ee
+       const mE = EE;
+       return "function" !== typeof mE.QmE || "function" !== typeof mE.zmE ? null : new AE(mE)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1298-L1301` → after: `L1077-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1077-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1077-L1082) · [Before (L1298-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1298-L1301)

```diff
-   38478: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       soundManager: () => ke,
-       soundVolumes: () => Ke
+   41288: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => uE,
+       d: () => lE,
+       g: () => OE,
+       k: () => pE
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1303-L1345` → after: `L1084-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1084-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1084-L1092) · [Before (L1303-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1303-L1345)

```diff
-     var Me = Ne(13351),
-       qe = Ne(923),
-       ye = Ne(7918),
-       Ye = Ne(13347),
-       te = Ne(38486),
-       le = Ne(38541),
-       se = Ne(38488),
-       Qe = Ne(468),
-       xe = Ne.n(Qe),
-       Re = Ne(3377),
-       Le = Ne(38536),
-       me = Ne(29),
-       he = Ne(23),
-       ue = Ne(38493),
-       He = Ne(38495),
-       Xe = Ne(38500),
- ... (27 more removed lines; see GitHub link above)
+     const uE = 1e4;
+ 
+     function OE(EE) {
+       return EE instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(EE.message)
+     }
+ 
+     function pE(EE) {
+       return EE instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(EE.message)
+     }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1347-L1418` → after: `L1094-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1094-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1094-L1101) · [Before (L1347-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1347-L1418)

```diff
-       constructor(ee, Pe) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new le.g, this._volumeMultiplier.setMultiplierType("globalVolume", Pe), this._howl = (0, te.countDecodesAs)(new ye.Howl({
-           src: [...(0, Me.q)(ee).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
-         }))
-       }
-       play() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Pe = this._howl.play(Ye.d);
-         ee && this._howl.loop(!0, Pe);
-         let Ne = 1;
-         (0, Ye.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pe);
-         const Me = {
-           stop: () => {
- ... (56 more removed lines; see GitHub link above)
+       constructor(EE) {
+         var mE, XE;
+         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = EE => {
+           var mE;
+           EE.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (mE = this.wake) || void 0 === mE || mE.call(this)
+         }, this.onRestored = () => {
+           var EE;
+           this.restoredSeen = !0, null === (EE = this.wake) || void 0 === EE || EE.call(this)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1420` → after: `L1103-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1103-L1104) · [Before (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1420)

```diff
-         return Me
+         const uE = EE;
+         this.target = "function" === typeof(null === uE || void 0 === uE ? void 0 : uE.addEventListener) && "function" === typeof uE.removeEventListener ? uE : null, null === (mE = this.target) || void 0 === mE || mE.addEventListener("webglcontextlost", this.onLost), null === (XE … [truncated]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1422-L1423` → after: `L1106-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1106-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1106-L1122) · [Before (L1422-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1422-L1423)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const EE = Date.now();
+         return new Promise((mE => {
+           let XE = null;
+           const OE = EE => {
+               this.wake = null, null !== XE && clearTimeout(XE), mE(EE)
+             },
+             pE = () => {
+               if (this.restoredSeen) return void OE("restored");
+               null !== XE && clearTimeout(XE);
+               const mE = Date.now() - EE,
+                 lE = this.lossSeen ? uE : 1e3;
+               mE >= lE ? OE(this.lossSeen ? "not_restored" : "no_loss_event") : XE = setTimeout(pE, lE - mE)
+             };
+           this.wake = pE, pE()
+ ... (1 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1425-L1426` → after: `L1124-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1124-L1126) · [Before (L1425-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1425-L1426)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       stop() {
+         var EE, mE;
+         this.wake = null, null === (EE = this.target) || void 0 === EE || EE.removeEventListener("webglcontextlost", this.onLost), null === (mE = this.target) || void 0 === mE || mE.removeEventListener("webglcontextrestored", this.onRestored)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1428-L1431` → after: `L1128-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1128-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1128-L1260) · [Before (L1428-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1428-L1431)

```diff
-       unloadOnceIdle() {
-         (0, Ye.i)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+     }
+   },
+   41296: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => CE,
+       d: () => DE,
+       e: () => qE,
+       f: () => ME,
+       h: () => LE,
+       k: () => cE,
+       n: () => IE,
+       p: () => AE,
+       t: () => eE
+     });
+     var uE = XE(831),
+       OE = XE(129);
+ ... (117 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1433-L1434` → after: `L1262-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1262-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1262-L1284) · [Before (L1433-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1433-L1434)

```diff
-       setGlobalVolume(ee) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
+     }
+ 
+     function WE() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, eE.m)(),
+           override: () => (0, eE.T)(!1)
+         },
+         mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gE;
+       try {
+         const XE = mE();
+         if (null === XE) return !1;
+         const uE = (0, eE.Rb)(EE);
+         if (!("gpu" in uE) || uE.heldBack && (!EE.windows() || !(0, eE.t)(XE.family))) return !1;
+         if ("windows" === XE.os && "qualcomm" === XE.vendor && void 0 === (0, eE.n)(EE, uE)) return !1;
+         const OE = "windows" === XE.os && "intel_gen9" === XE.family,
+           pE = {
+ ... (7 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1436-L1463` → after: `L1286-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1286-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1286-L1304) · [Before (L1436-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1436-L1463)

```diff
-       _setPannerAttr(ee) {
-         let {
-           id: Pe,
-           coneInnerAngle: Ne = 360,
-           coneOuterAngle: Me = 360,
-           coneOuterGain: qe = 0,
-           distanceModel: ye = "inverse",
-           maxDistance: Ye = 1e3,
-           panningModel: te = "HRTF",
-           refDistance: le = Le.f,
-           rolloffFactor: se = 1
-         } = ee;
-         const Qe = this.liveHowl();
-         if (null === Qe) return;
-         Qe.pannerAttr({
-           coneOuterAngle: Me
- ... (12 more removed lines; see GitHub link above)
+     }
+     var xE = XE(41378),
+       NE = XE(2280),
+       FE = XE(1074);
+ 
+     function wE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (EE) {
+         case "override":
+           return `override:${null!==mE&&void 0!==mE?mE:"unknown"}`;
+         case "setting":
+           return `setting:${(0,FE.g)(!1,XE)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1466-L1471` → after: `L1307-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1307-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1307-L1382) · [Before (L1466-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1466-L1471)

```diff
-     const ke = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ue.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, me.l.subscribe("appManagerUpdated|soundVolume", (ee => {
-           const Pe = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const Ne of Pe) Ne.setGlobalVolume(ee)
-         }))
+     var GE = XE(41301);
+     const vE = "wasmJoinBuild";
+     let nE = null,
+       VE = null,
+       YE = null;
+ 
+     function kE(EE) {
+       YE = EE
+     }
+     let rE = !1;
+ 
+     function ZE() {
+       rE = !0
+     }
+ 
+     function dE() {
+ ... (60 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1473-L1478` → after: `L1384-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1384-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1384-L1462) · [Before (L1473-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1473-L1478)

```diff
-       play(ee, Pe) {
-         var Ne;
-         let ye, Ye = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ne = (0, Re.g)()) || void 0 === Ne ? void 0 : Ne.Ip,
-           te = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Le.d,
-           le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Le.f,
-           Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       return nE
+     }
+ 
+     function Cm() {
+       return VE
+     }
+ 
+     function Im(EE) {
+       return EE ? EE.load() : Promise.resolve().then((function() {
+         var EE = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw EE.code = "MODULE_NOT_FOUND", EE
+       })).then((EE => EE.bloxdWasmClient))
+     }
+ 
+     function cm(EE) {
+       cE.f.setItem(vE, EE)
+ ... (63 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1480-L1517` → after: `L1464-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1464-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1464-L1519) · [Before (L1480-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1480-L1517)

```diff
-         (0, Re.g)() ? ye = !!Array.isArray(Ye) || (0, se.d)(Ye) !== (null === (me = (0, Re.g)()) || void 0 === me ? void 0 : me.Ip): ye = !1;
-         const he = (0, Me.i)(ee),
-           He = this.loadSound(ye ? this.spatialSounds : this.stereoSounds, ee);
-         if (!ye) {
-           const ee = He.play(Qe);
-           return ee.setRelativeVolume(Pe), ee
-         }
-         const Xe = (0, Re.g)(),
-           de = Array.isArray(Ye) ? Ye : Xe.pW.oV(Ye),
-           Ve = Xe.pW.oV(Xe.Ip);
-         if (!de || xe().sqrDist(de, Ve) > te * te) return ze;
-         let Fe;
-         if (!Qe) {
-           if (!this.spatialVoices.admit({
-               group: je.has(he) ? null : (0, ue.j)(ee),
-               loudness: (0, ue.h)(Pe, xe().sl(de, Ve), le),
- ... (22 more removed lines; see GitHub link above)
+         return om = OE.indirectHangs, Jm = !OE.webGpuRestores, Tm = mE && "webgpu" === EE.backend && null !== EE.adapter && (0, IE.R)(EE.adapter), OE
+       })), Pm
+     }
+ 
+     function bm() {
+       return om
+     }
+ 
+     function Hm() {
+       return Jm
+     }
+ 
+     function hm() {
+       return Tm
+     }
+     async function jm() {
+ ... (40 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1519-L1522` → after: `L1521-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1521-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1521-L1545) · [Before (L1519-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1519-L1522)

```diff
-       preload(ee) {
-         const Pe = (0, Me.k)(ee) ? [ee] : (0, Me.s)(ee);
-         if (0 === Pe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
-         for (const Ne of Pe) this.loadSound(this.stereoSounds, Ne)
+     }
+   },
+   41308: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => qE,
+       i: () => UE,
+       j: () => CE,
+       n: () => lE
+     });
+     var uE = XE(1056),
+       OE = XE(1065);
+     let pE;
+ 
+     function lE(EE) {
+       var mE;
+       const XE = pE;
+ ... (9 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1524-L1538` → after: `L1547-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1547-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1547-L1592) · [Before (L1524-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1524-L1538)

```diff
-       preloadAtIdle(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de.f;
-         const Ne = ee.filter((ee => !this.idlePreloads.has(ee)));
-         for (const qe of Ne) this.idlePreloads.add(qe);
-         const Me = this.idlePreloadGeneration;
-         (0, Xe.b)(Ne, {
-           ...Pe,
-           fN: () => Me !== this.idlePreloadGeneration,
-           fetchFile: ee => {
-             this.idlePreloads.delete(ee);
-             try {
-               return this.preload(ee), Promise.resolve()
-             } catch (Pe) {
-               return Promise.reject(Pe)
-             }
+       return mE
+     }
+ 
+     function DE(EE) {
+       var mE;
+       const XE = null === EE || void 0 === EE || null === (mE = EE.Q_) || void 0 === mE ? void 0 : mE.call(EE),
+         uE = null === EE || void 0 === EE ? void 0 : EE.j_();
+       if (void 0 === uE) return;
+       const OE = new Error(uE);
+       return void 0 !== XE && (OE.reason = XE), OE
+     }
+ 
+     function qE(EE) {
+       return EE instanceof Error ? EE : void 0
+     }
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1540-L1548` → after: `L1594-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1594-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1594-L1630) · [Before (L1540-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1540-L1548)

```diff
-         })
-       }
-       loadSound(ee, Pe) {
-         const Ne = ee[Pe];
-         if (Ne) return Ne;
-         const qe = this.makeSound(ee, Pe);
-         for (const Ye of null !== (ye = (0, Me.n)(Pe)) && void 0 !== ye ? ye : []) {
-           var ye;
-           ee[Ye] || this.makeSound(ee, Ye)
+         }(), (await XE.e(7).then((() => XE(44774)))).bloxdWasmWebgpu),
+         webgl: async () => (await XE.e(5).then((() => XE(44785)))).bloxdWasmWebgl,
+         webgl1: async () => (await XE.e(6).then((() => XE(44796)))).bloxdWasmWebgl1
+       },
+       lE = async () => (await XE.e(4).then((() => XE(44809)))).compileAnimationPackInWasm
+   },
+   41348: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => qE
+     });
+     var uE = XE(981),
+       OE = XE(129),
+       pE = XE(817);
+     const lE = new Set(["android", "ios"]);
+     let UE = null;
+ 
+ ... (21 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1550-L1555` → after: `L1632-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1632-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1632-L1663) · [Before (L1550-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1550-L1555)

```diff
-         return qe
-       }
-       makeSound(ee, Pe) {
-         (0, Ve.b)(Pe);
-         const Ne = new We(Pe, he.d.get("soundVolume"));
-         return ee[Pe] = Ne, Ne
+       }(), UE
+     }
+ 
+     function qE(EE) {
+       const mE = (0, OE.pageOperatingSystem)();
+       return null === mE ? null : function(EE, mE, XE) {
+         const OE = "software_adapter" === EE.reason ? null : EE.adapter,
+           pE = null === OE || "" === OE.vendor ? null : (0, uE.h)(OE.vendor, OE.architecture);
+         return null !== pE && "other_intel" !== pE ? pE : lE.has(mE) ? null : XE()
+       }(EE, mE, DE)
+     }
+   },
+   38755: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => DE,
+       i: () => CE,
+ ... (16 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1557-L1558` → after: `L1665-L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1665-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1665-L1683) · [Before (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1557-L1558)

```diff
-       freeSoundsAfterGame() {
-         (0, Fe.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       const XE = (0, uE.u)();
+       return null !== XE && EE.has(XE) ? EE => (0, uE.s)((0, pE.e)(EE).vendor, XE) : void 0
+     }
+ 
+     function qE(EE, mE) {
+       return "override" === EE ? () => !0 : mE()
+     }
+     async function CE() {
+       try {
+         const EE = DE(),
+           mE = navigator.gpu;
+         if (void 0 === EE || void 0 === mE) return !1;
+         const XE = await (0, pE.p)(mE, {
+           seed: !1,
+           compatibility: EE
+         });
+ ... (3 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1560-L1562` → after: `L1685-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1685-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L1685-L1705) · [Before (L1560-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L1560-L1562)

```diff
-       freeSounds() {
-         for (const ee of [this.stereoSounds, this.spatialSounds])
-           for (const [Pe, Ne] of Object.entries(ee)) !He.b.has((0, Me.i)(Pe)) && Ne.loaded() && (Ne.unloadOnceIdle(), delete ee[Pe])
+     }
+   },
+   41301: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => UE,
+       i: () => DE
+     });
+     var uE = XE(817);
+     let OE = !1;
+ 
+     function pE() {
+       let EE = null;
+       try {
+         return EE = document.createElement("canvas").getContext("webgl2"), null !== EE
+       } catch {
+         return !1
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L31) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L6)

```diff
-   38545: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       encode: () => ne
+   38848: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       MAX_BLOCK_ID: () => uE,
+       armourReductionOf: () => vE,
+       clipSizeOf: () => GE,
+       creativeAltNames: () => Im,
+       creativeCategoryOf: () => um,
+       creativeItemCategories: () => DE,
+       creativeItemCategoryIcons: () => qE,
+       creativeItemIds: () => Em,
+       dashImpulseOf: () => nE,
+       descriptionOf: () => NE,
+       displayNameOf: () => xE,
+       dropsNothing: () => kE,
+       enchantmentPerksOf: () => aE,
+       gunTypeOf: () => YE,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L11` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L33-L38) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L11)

```diff
-     var Me = (ee => (ee[ee.Border = -1] = "Border", ee[ee.Data = 0] = "Data", ee[ee.Function = 1] = "Function", ee[ee.Position = 2] = "Position", ee[ee.Timing = 3] = "Timing", ee[ee.Alignment = 4] = "Alignment", ee))(Me || {});
-     const qe = [1, 0],
-       ye = [2, 3],
-       Ye = [3, 2],
+     const uE = 8836,
+       OE = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       pE = "SL4%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$cP4Eb4]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       lE = "S-$SW$$R&$bN2$[-$MU$$aT0$+$Ub.$)$'$)$4$)$X*$I6$-$%$%$NU1$CV1$%%%$]5$b7$_Y4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$[P1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%Z_6$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S … [truncated]
+       UE = "Crafting Table|Cauldron|Sign|One-Way Glass|Bowl Of Cranberries|Root Flounder Fish|Gray Directional Arrow|Light Gray Directional Arrow|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|C … [truncated]
+       DE = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L13-L237` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L40-L60) · [Before (L13-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L13-L237)

```diff
-         L: [0, 1],
-         M: qe,
-         Q: ye,
-         H: Ye
-       },
-       le = /^\d*$/,
-       se = /^[A-Z0-9 $%*+./:-]*$/,
-       Qe = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       xe = 1,
-       Re = 40,
-       Le = [
-         [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
-         [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
-         [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
-         [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
-       ],
- ... (209 more removed lines; see GitHub link above)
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
+         worldTools: "Code Block"
+       };
+     var CE = XE(6334),
+       IE = XE(6343);
+     const cE = Object.freeze([]);
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L239-L240` → after: `L62-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L62-L70) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L239-L240)

```diff
-       finderPenaltyAddHistory(ee, Pe) {
-         0 === Pe[0] && (ee += this.size), Pe.pop(), Pe.unshift(ee)
+     }
+ 
+     function ME(EE, mE, XE) {
+       const uE = LE(EE);
+       let OE = null,
+         pE = [];
+       return EE => {
+         const lE = uE(EE);
+         if (0 !== lE) return null === OE && (OE = mE.split(IE.m), pE = new Array(OE.length)), pE[lE - 1] ??= XE(OE[lE - 1])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L245-L246` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L88-L90) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L245-L246)

```diff
-       if (Pe < 0 || Pe > 31 || ee >>> Pe !== 0) throw new RangeError("Value out of range");
-       for (let Me = Pe - 1; Me >= 0; Me--) Ne.push(ee >>> Me & 1)
+       yE !== (0, CE.g)() && (yE = (0, CE.g)(), JE.clear(), TE.clear());
+       let uE = EE.get(mE);
+       return void 0 === uE && (uE = XE(), void 0 !== uE && EE.set(mE, uE)), uE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L249-L250` → after: `L107-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L107-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L107-L112) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L249-L250)

```diff
-     function He(ee, Pe) {
-       return 0 !== (ee >>> Pe & 1)
+     function xE(EE) {
+       const mE = PE(EE);
+       return null !== mE ? mE : bE(JE, EE, (() => {
+         const mE = (0, CE.d)(EE);
+         return void 0 === mE ? void 0 : (0, IE.x)(mE)
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L252-L259` → after: `L114-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L114-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L114-L120) · [Before (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L252-L259)

```diff
-     class Xe {
-       constructor(ee, Pe, Ne) {
-         if (this.mode = ee, this.numChars = Pe, this.bitData = Ne, Pe < 0) throw new RangeError("Invalid argument");
-         this.bitData = Ne.slice()
-       }
-       getData() {
-         return this.bitData.slice()
-       }
+ 
+     function NE(EE) {
+       const mE = oE(EE);
+       return null !== mE ? mE : bE(TE, EE, (() => {
+         var mE;
+         return null !== (mE = (0, IE.v)(xE(EE))) && void 0 !== mE ? mE : void 0
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L265-L266` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L123-L124) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L265-L266)

```diff
-     function Se(ee, Pe) {
-       return ee[Math.floor((Pe + 7) / 17) + 1]
+     function FE(EE) {
+       return HE(EE)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L270-L272` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L128) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L270-L272)

```diff
-       const Pe = [];
-       for (const Ne of ee) ue(Ne, 8, Pe);
-       return new Xe(Fe, ee.length, Pe)
+       return hE(EE)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L276-L282` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L132) · [Before (L276-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L276-L282)

```diff
-       if (!ze(ee)) throw new RangeError("String contains non-numeric characters");
-       const Pe = [];
-       for (let Ne = 0; Ne < ee.length;) {
-         const Me = Math.min(ee.length - Ne, 3);
-         ue(Number.parseInt(ee.substring(Ne, Ne + Me), 10), 3 * Me + 1, Pe), Ne += Me
-       }
-       return new Xe(de, ee.length, Pe)
+       return jE(EE)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L286-L293` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L136) · [Before (L286-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L286-L293)

```diff
-       if (!We(ee)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
-       const Pe = [];
-       let Ne;
-       for (Ne = 0; Ne + 2 <= ee.length; Ne += 2) {
-         let Me = 45 * Qe.indexOf(ee.charAt(Ne));
-         Me += Qe.indexOf(ee.charAt(Ne + 1)), ue(Me, 11, Pe)
-       }
-       return Ne < ee.length && ue(Qe.indexOf(ee.charAt(Ne)), 6, Pe), new Xe(Ve, ee.length, Pe)
+       return zE(EE)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L297` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L140) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L297)

```diff
-       return le.test(ee)
+       return QE(EE)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L301` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L144) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L301)

```diff
-       return se.test(ee)
+       return SE(EE)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L304-L311` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L147-L148) · [Before (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L304-L311)

```diff
-     function ke(ee, Pe) {
-       let Ne = 0;
-       for (const Me of ee) {
-         const ee = Se(Me.mode, Pe);
-         if (Me.numChars >= 1 << ee) return Number.POSITIVE_INFINITY;
-         Ne += 4 + ee + Me.bitData.length
-       }
-       return Ne
+     function YE(EE) {
+       return iE(EE)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L315-L318` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L152) · [Before (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L315-L318)

```diff
-       ee = encodeURI(ee);
-       const Pe = [];
-       for (let Ne = 0; Ne < ee.length; Ne++) "%" !== ee.charAt(Ne) ? Pe.push(ee.charCodeAt(Ne)) : (Pe.push(Number.parseInt(ee.substring(Ne + 1, Ne + 3), 16)), Ne += 2);
-       return Pe
+       return 0 !== RE(EE)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L322-L328` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L156) · [Before (L322-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L322-L328)

```diff
-       if (ee < xe || ee > Re) throw new RangeError("Version number out of range");
-       let Pe = (16 * ee + 128) * ee + 64;
-       if (ee >= 2) {
-         const Ne = Math.floor(ee / 7) + 2;
-         Pe -= (25 * Ne - 10) * Ne - 55, ee >= 7 && (Pe -= 36)
-       }
-       return Pe
+       return BE(EE)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L331-L332` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L159-L160) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L331-L332)

```diff
-     function ve(ee, Pe) {
-       return Math.floor(Je(ee) / 8) - Le[Pe[0]][ee] * me[Pe[0]][ee]
+     function ZE(EE) {
+       return 0 !== sE(EE)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L335-L339` → after: `L163-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L163-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L163-L182) · [Before (L335-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L335-L339)

```diff
-     function pe(ee, Pe) {
-       const Ne = Pe.map((ee => 0));
-       for (const Me of ee) {
-         const ee = Me ^ Ne.shift();
-         Ne.push(0), Pe.forEach(((Pe, Me) => Ne[Me] ^= Ae(Pe, ee)))
+     function dE(EE) {
+       const mE = fE(EE);
+       if (void 0 === mE || mE.startsWith(IE.k)) return null === mE || void 0 === mE ? void 0 : mE.slice(IE.k.length);
+       const XE = (0, CE.d)(EE);
+       return void 0 === XE ? void 0 : `${XE}${IE.m}${mE}`
+     }
+ 
+     function aE(EE) {
+       var mE;
+       return null !== (mE = KE(EE)) && void 0 !== mE ? mE : cE
+     }
+     let tE = null;
+ 
+     function Em() {
+       if (null === tE) {
+         const EE = [],
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L344-L348` → after: `L188-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L188-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L188-L207) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L344-L348)

```diff
-     function Ae(ee, Pe) {
-       if (ee >>> 8 !== 0 || Pe >>> 8 !== 0) throw new RangeError("Byte out of range");
-       let Ne = 0;
-       for (let Me = 7; Me >= 0; Me--) Ne = Ne << 1 ^ 285 * (Ne >>> 7), Ne ^= (Pe >>> Me & 1) * ee;
-       return Ne
+     function Xm(EE) {
+       const mE = Em(),
+         XE = function() {
+           if (null === mm) {
+             const EE = new Map,
+               mE = new IE.n(pE);
+             let XE = 0;
+             for (; !mE.done;) XE += (0, IE.z)(mE.next()), EE.set(XE, EE.size);
+             mm = EE
+           }
+           return mm
+         }();
+       return EE.some((EE => XE.has(mE[EE]))) ? EE.sort(((EE, uE) => {
+         var OE, pE;
+         return (null !== (OE = XE.get(mE[EE])) && void 0 !== OE ? OE : 0) - (null !== (pE = XE.get(mE[uE])) && void 0 !== pE ? pE : 0)
+       })) : EE
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L361-L422` → after: `L212-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L212-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/281.js#L212-L252) · [Before (L361-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/281.js#L361-L422)

```diff
-       if (!He) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof ee);
-       const de = function(ee, Pe) {
-           let Ne, Me, te = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             se = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             Qe = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-           if (!(xe <= te && te <= le && le <= Re) || se < -1 || se > 7) throw new RangeError("Invalid value");
-           for (Ne = te;; Ne++) {
-             const qe = 8 * ve(Ne, Pe),
-               ye = ke(ee, Ne);
-             if (ye <= qe) {
-               Me = ye;
-               break
-             }
-             if (Ne >= le) throw new RangeError("Data too long")
-           }
- ... (46 more removed lines; see GitHub link above)
+       return 0 !== ((null !== (XE = WE(EE)) && void 0 !== XE ? XE : 0) & mE)
+     }
+ 
+     function pm(EE) {
+       return Om(EE, IE.b.OnlyInSearch)
+     }
+ 
+     function lm(EE) {
+       return Om(EE, IE.b.OnlyInCategory)
+     }
+ 
+     function Um(EE) {
+       return Om(EE, IE.b.DevOnly)
+     }
+ 
+     function Dm(EE) {
+ ... (25 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [281, 282];
+ export const ids = [282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L4)

```diff
-   38783: (ee, Pe, Ne) => {
+   39021: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L6)

```diff
-       b: () => le
+       d: () => bE,
+       g: () => hE,
+       j: () => HE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L8-L12` → after: `L10-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L10-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L10-L93) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L8-L12)

```diff
-     var Me = Ne(5398),
-       qe = Ne(1535),
-       ye = Ne(5437),
-       Ye = Ne(1974),
-       te = Ne(1411);
+     var uE = XE(86),
+       OE = XE(452),
+       pE = XE(4247),
+       lE = XE(1607),
+       UE = XE(1991),
+       DE = XE(1897),
+       qE = XE(1530),
+       CE = XE(25),
+       IE = XE(1401),
+       cE = XE(39030),
+       LE = XE(39038),
+       ME = XE(39072);
+     const eE = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+ 
+     function AE(EE, mE) {
+       const XE = 0 === EE.kills ? null : mE(1 === EE.kills && EE.finalKill ? "postMatch:potgFinalKill" : eE[Math.min(EE.kills, eE.length - 1)]);
+ ... (68 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L16-L17` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L97-L98) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L16-L17)

```diff
-         text: Pe,
-         shareLabel: Ne
+         offer: mE,
+         close: XE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L21-L28` → after: `L102-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L102-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L102-L119) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L21-L28)

```diff
-       } = (0, qe.D)(), [se, Qe] = (0, ye.k)(), xe = void 0 !== Ne && (0, ye.f)();
-       return (0, te.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, te.jsx)("div", {
-           className: "CopyTextRowText",
-           children: Pe
-         }), (0, te.jsx)(Ye.e, {
-           className: "CopyTextRowButton",
+       } = (0, qE.F)();
+       return (0, oE.jsxs)(lE.e, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== mE.play && (0, oE.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, oE.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: uE("postMatch:playOfTheGame", {
+               name: mE.play.name
+             })
+           }), (0, oE.jsx)("div", {
+             className: "MatchReplayCardPlay SmallTextLight",
+             children: AE(mE.play, uE)
+           })]
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L30-L37` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L121-L122) · [Before (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L30-L37)

```diff
-             xe ? (0, ye.h)(Pe, {
-               useShareSheet: !0,
-               onOutcome: ee => {
-                 "copied" === ee && Qe()
-               }
-             }) : ((0, Me.h)(Pe).catch((ee => {
-               console.error("Failed to copy text:", ee)
-             })), Qe())
+             var EE, XE;
+             (0, LE.k)(mE.key, null !== (EE = null === (XE = mE.play) || void 0 === XE ? void 0 : XE.playerEntityId) && void 0 !== EE ? EE : null).catch(ME.f)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L39-L40` → after: `L124-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L124-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L124-L134) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L39-L40)

```diff
-           disabled: se,
-           children: se ? le("general:copied") : xe ? Ne : le("general:copy")
+           analyticsClick: {
+             id: "post_match.watch_replay"
+           },
+           touchPressOn: "pointerup",
+           children: [(0, oE.jsx)(DE.d, {
+             name: "play"
+           }), " ", null !== mE.play ? uE("postMatch:watch") : uE("postMatch:watchMatch")]
+         }), void 0 !== XE && (0, oE.jsx)(UE.l, {
+           className: "MatchReplayCardClose",
+           onClick: XE,
+           touchPressOn: "pointerup"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L45-L47` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L139-L141) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L45-L47)

```diff
-   39150: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       DevPhoneTestOverlay: () => ue
+   42e3: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L49-L59` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L143-L161) · [Before (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L49-L59)

```diff
-     var Me = Ne(64),
-       qe = Ne(38545),
-       ye = Ne(884),
-       Ye = Ne(420),
-       te = Ne(38783),
-       le = Ne(6147),
-       se = Ne(1663),
-       Qe = Ne(6180),
-       xe = Ne(6184),
-       Re = Ne(1411);
-     const Le = "DevPhoneTest";
+     var uE = XE(12553),
+       OE = XE(2682),
+       pE = XE(1979);
+ 
+     function lE(EE) {
+       (0, OE.e)("shotDamageToShow", EE);
+       const mE = (0, uE.f)(EE);
+       (0, pE.c)("yourAttackHit", mE), (0, pE.c)("localGunHitmarker", EE), (0, pE.c)("damagedByOtherPlayer", mE)
+     }
+   },
+   41935: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => DE
+     });
+     var uE = XE(146),
+       OE = XE(25),
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L62-L88` → after: `L164-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L164-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L164-L232) · [Before (L62-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L62-L88)

```diff
-       const [ee, Pe] = (0, Me.useState)((() => {
-         if ((0, xe.j)(window.location.hostname, (0, Qe.l)())) return window.location.href;
-         const ee = (0, Qe.p)();
-         return null !== ee ? (0, xe.v)(window.location.href, ee) : void 0
-       }));
-       return (0, Me.useEffect)((() => {
-         if (void 0 !== ee) return;
-         let Ne = !0;
-         return async function() {
-           if ((0, ye.m)(Ye.c.localDomain)) return Ye.c.localDomain;
-           try {
-             const ee = await fetch(ye.c, {
-                 cache: "no-store"
-               }),
-               {
-                 addresses: Pe
- ... (11 more removed lines; see GitHub link above)
+       const EE = (0, UE.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: mE,
+           review: XE
+         } = (0, pE.k)("connectedGame");
+       return () => {
+         XE ? (0, UE.navigateToHomePage)() : (0, lE.jb)((() => {
+           (0, OE.l)("inGameReplay"), EE((0, uE.c)(mE))
+         }), "video_start")
+       }
+     }
+   },
+   64468: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => EX
+     });
+ ... (53 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L93` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L237) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L93)

```diff
-         text: Pe
+         result: mE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L96-L114` → after: `L240-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L240-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L240-L254) · [Before (L96-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L96-L114)

```diff
-         data: Ne,
-         size: ye
-       } = (0, Me.useMemo)((() => (0, qe.encode)(Pe, {
-         ecc: "M",
-         border: 4
-       })), [Pe]), Ye = Ne.flatMap(((ee, Pe) => ee.map(((ee, Ne) => ee ? `M${Ne} ${Pe}h1v1h-1z` : "")))).join("");
-       return (0, Re.jsxs)("svg", {
-         className: "DevPhoneTestQr",
-         viewBox: `0 0 ${ye} ${ye}`,
-         shapeRendering: "crispEdges",
-         role: "img",
-         "aria-label": Pe,
-         children: [(0, Re.jsx)("rect", {
-           width: ye,
-           height: ye,
-           fill: "white"
- ... (3 more removed lines; see GitHub link above)
+         t: XE
+       } = (0, oE.F)(), uE = mE[3];
+       return (0, jE.jsxs)("div", {
+         className: DE()("BedwarsResultHeading", {
+           Won: "win" === mE[1]
+         }),
+         children: [(0, jE.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: iE(XE, mE)
+         }), "" !== uE && (0, jE.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, hE.q)(uE),
+           children: XE(`${zE}teamWins`, {
+             team: (0, hE.m)(XE, uE)
+           })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L121` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L261-L262) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L121)

```diff
-         onDismiss: Pe
+         team: mE,
+         gone: XE = !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L123-L137` → after: `L264-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L264-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L264-L320) · [Before (L123-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L123-L137)

```diff
-       const Ne = me(),
-         qe = (0, Me.useRef)({
-           run: 0,
-           at: -1 / 0
-         });
-       (0, le.h)("skipped"), (0, Me.useEffect)((() => ((0, se.A)(Le, {
-         overridesPause: !0
-       }), () => {
-         (0, se.w)(Le)
-       })), []);
-       return (0, Re.jsxs)("div", {
-         className: "DevPhoneTestOverlay",
-         children: [(0, Re.jsxs)("h1", {
-           className: "DevPhoneTestTitle",
-           children: ["Test on your ", (0, Re.jsx)("span", {
+       return (0, jE.jsx)("span", {
+         className: DE()("BedwarsBedIcon", {
+           Gone: XE
+         }),
+         children: (0, jE.jsx)(yE.e, {
+           itemName: (0, hE.i)(mE),
+           amount: 0
+         })
+       })
+     }
+ 
+     function fE(EE) {
+       var mE;
+       let {
+         store: XE,
+         titleKey: uE
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L139-L143` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L322) · [Before (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L139-L143)

```diff
-               const ee = performance.now();
-               qe.current = {
-                 run: (0, xe.i)(qe.current.run, qe.current.at, ee),
-                 at: ee
-               }, qe.current.run >= xe.b && ((0, Qe.c)(), Pe())
+               (0, pE.q)(), cE.f.openPage(qE.o.LOBBY_LEADERBOARD)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L145-L158` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L324) · [Before (L145-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L145-L158)

```diff
-             children: "p"
-           }), "hone"]
-         }), null === Ne && (0, Re.jsx)("p", {
-           className: "DevPhoneTestBody",
-           children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
-         }), null !== Ne && void 0 !== Ne && (0, Re.jsxs)(Re.Fragment, {
-           children: [(0, Re.jsx)("p", {
-             className: "DevPhoneTestBody",
-             children: "Scan to open this page."
-           }), (0, Re.jsx)(he, {
-             text: Ne
-           }), (0, Re.jsx)(te.b, {
-             text: Ne,
-             shareLabel: "Send to phone"
+             children: OE(`${zE}lobbyAndPlayers`)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L163-L211` → after: `L434-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L434-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L434-L484) · [Before (L163-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L163-L211)

```diff
-   },
-   38545: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       encode: () => ne
-     });
-     var Me = (ee => (ee[ee.Border = -1] = "Border", ee[ee.Data = 0] = "Data", ee[ee.Function = 1] = "Function", ee[ee.Position = 2] = "Position", ee[ee.Timing = 3] = "Timing", ee[ee.Alignment = 4] = "Alignment", ee))(Me || {});
-     const qe = [1, 0],
-       ye = [2, 3],
-       Ye = [3, 2],
-       te = {
-         L: [0, 1],
-         M: qe,
-         Q: ye,
-         H: Ye
-       },
-       le = /^\d*$/,
- ... (33 more removed lines; see GitHub link above)
+     var NE = XE(64500);
+     const FE = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];
+ 
+     function wE(EE) {
+       return `bedwars:${EE}`
+     }
+     class GE extends HE.d {
+       constructor() {
+         super(wE, {
+           hud: {
+             wire: null,
+             scheduleAt: [],
+             shrinkAt: 0,
+             matchEventAt: 0
+           },
+           lobby: {
+ ... (35 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L232-L253` → after: `L496-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L496-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L496-L502) · [Before (L232-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L232-L253)

```diff
-       drawFormatBits(ee) {
-         const Pe = this.ecc[1] << 3 | ee;
-         let Ne = Pe;
-         for (let qe = 0; qe < 10; qe++) Ne = Ne << 1 ^ 1335 * (Ne >>> 9);
-         const Me = 21522 ^ (Pe << 10 | Ne);
-         for (let qe = 0; qe <= 5; qe++) this.setFunctionModule(8, qe, He(Me, qe));
-         this.setFunctionModule(8, 7, He(Me, 6)), this.setFunctionModule(8, 8, He(Me, 7)), this.setFunctionModule(7, 8, He(Me, 8));
-         for (let qe = 9; qe < 15; qe++) this.setFunctionModule(14 - qe, 8, He(Me, qe));
-         for (let qe = 0; qe < 8; qe++) this.setFunctionModule(this.size - 1 - qe, 8, He(Me, qe));
-         for (let qe = 8; qe < 15; qe++) this.setFunctionModule(8, this.size - 15 + qe, He(Me, qe));
-         this.setFunctionModule(8, this.size - 8, !0)
-       }
-       drawVersion() {
-         if (this.version < 7) return;
-         let ee = this.version;
-         for (let Ne = 0; Ne < 12; Ne++) ee = ee << 1 ^ 7973 * (ee >>> 11);
- ... (6 more removed lines; see GitHub link above)
+       receiveHud(EE) {
+         var mE, XE;
+         const uE = this.get("hud"),
+           OE = (null === (mE = uE.wire) || void 0 === mE ? void 0 : mE[0]) === EE[0];
+         if (uE.wire && !OE && "lobby" === EE[0]) {
+           for (const EE of FE) this.set(EE, null);
+           this.set("eliminations", [])
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L256-L262` → after: `L523-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L523-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L523-L534) · [Before (L256-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L256-L262)

```diff
-       drawFinderPattern(ee, Pe) {
-         for (let Ne = -4; Ne <= 4; Ne++)
-           for (let qe = -4; qe <= 4; qe++) {
-             const ye = Math.max(Math.abs(qe), Math.abs(Ne)),
-               Ye = ee + qe,
-               te = Pe + Ne;
-             Ye >= 0 && Ye < this.size && te >= 0 && te < this.size && this.setFunctionModule(Ye, te, 2 !== ye && 4 !== ye, Me.Position)
+       receiveEvent(EE) {
+         switch (EE[0]) {
+           case "finalKill":
+             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(EE)]);
+             break;
+           case "bedDestroyed":
+             this.set("bedDestroyed", this.entry(EE));
+             break;
+           case "teamEliminated": {
+             const mE = this.entry(EE);
+             this.set("teamEliminated", mE), this.set("eliminations", [...this.get("eliminations"), mE]);
+             break
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L264-L299` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L536-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L536-L543) · [Before (L264-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L264-L299)

```diff
-       }
-       drawAlignmentPattern(ee, Pe) {
-         for (let Ne = -2; Ne <= 2; Ne++)
-           for (let qe = -2; qe <= 2; qe++) this.setFunctionModule(ee + qe, Pe + Ne, 1 !== Math.max(Math.abs(qe), Math.abs(Ne)), Me.Alignment)
-       }
-       setFunctionModule(ee, Pe, Ne) {
-         let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Me.Function;
-         this.modules[Pe][ee] = Ne, this.types[Pe][ee] = qe
-       }
-       addEccAndInterleave(ee) {
-         const Pe = this.version,
-           Ne = this.ecc;
-         if (ee.length !== ve(Pe, Ne)) throw new RangeError("Invalid argument");
-         const Me = me[Ne[0]][Pe],
-           qe = Le[Ne[0]][Pe],
-           ye = Math.floor(Je(Pe) / 8),
- ... (20 more removed lines; see GitHub link above)
+           case "upgrade":
+             this.set("upgrade", this.entry(EE));
+             break;
+           case "alarm":
+             this.set("alarm", this.entry(EE));
+             break;
+           case "death":
+             this.set("death", this.entry(EE))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L307-L316` → after: `L546-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L546-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L546-L848) · [Before (L307-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L307-L316)

```diff
-       drawCodewords(ee) {
-         if (ee.length !== Math.floor(Je(this.version) / 8)) throw new RangeError("Invalid argument");
-         let Pe = 0;
-         for (let Ne = this.size - 1; Ne >= 1; Ne -= 2) {
-           6 === Ne && (Ne = 5);
-           for (let Me = 0; Me < this.size; Me++)
-             for (let qe = 0; qe < 2; qe++) {
-               const ye = Ne - qe,
-                 Ye = 0 === (Ne + 1 & 2) ? this.size - 1 - Me : Me;
-               !this.types[Ye][ye] && Pe < 8 * ee.length && (this.modules[Ye][ye] = He(ee[Pe >>> 3], 7 - (7 & Pe)), Pe++)
+     }
+     var vE = XE(64507),
+       nE = XE(64512),
+       VE = XE(64527);
+ 
+     function YE(EE) {
+       let {
+         store: mE,
+         votes: XE,
+         mode: uE
+       } = EE;
+       const OE = (0, HE.f)(mE, "lobby");
+       if ("lobby" !== OE.wire[0]) return null;
+       const pE = OE.wire;
+       return (0, jE.jsx)(vE.e, {
+         status: (0, jE.jsx)(kE, {
+ ... (287 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L318-L352` → after: `L850-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L850-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L850-L984) · [Before (L318-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L318-L352)

```diff
-         }
-       }
-       applyMask(ee) {
-         if (ee < 0 || ee > 7) throw new RangeError("Mask value out of range");
-         for (let Pe = 0; Pe < this.size; Pe++)
-           for (let Ne = 0; Ne < this.size; Ne++) {
-             let Me;
-             switch (ee) {
-               case 0:
-                 Me = (Ne + Pe) % 2 === 0;
-                 break;
-               case 1:
-                 Me = Pe % 2 === 0;
-                 break;
-               case 2:
-                 Me = Ne % 3 === 0;
- ... (19 more removed lines; see GitHub link above)
+           })
+         }), !IE && (0, jE.jsx)("span", {
+           children: uE(`${hE.e}matchEventIn`, {
+             name: CE
+           })
+         }), IE && (0, jE.jsxs)(jE.Fragment, {
+           children: [(0, jE.jsx)("span", {
+             className: "BedwarsEventName",
+             children: CE
+           }), (0, jE.jsx)(eE.d, {
+             name: "shield-halved",
+             className: "BedwarsEventSafeIcon"
+           }), (0, jE.jsx)("span", {
+             className: "BedwarsEventSafe",
+             children: uE(`${hE.e}bedsSafe`)
+           })]
+ ... (119 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L354-L369` → after: `L986-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L986-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L986-L1097) · [Before (L354-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L354-L369)

```diff
-       }
-       getPenaltyScore() {
-         let ee = 0;
-         for (let Me = 0; Me < this.size; Me++) {
-           let Pe = !1,
-             Ne = 0;
-           const qe = [0, 0, 0, 0, 0, 0, 0];
-           for (let ye = 0; ye < this.size; ye++) this.modules[Me][ye] === Pe ? (Ne++, 5 === Ne ? ee += 3 : Ne > 5 && ee++) : (this.finderPenaltyAddHistory(Ne, qe), Pe || (ee += 40 * this.finderPenaltyCountPatterns(qe)), Pe = this.modules[Me][ye], Ne = 1);
-           ee += 40 * this.finderPenaltyTerminateAndCount(Pe, Ne, qe)
-         }
-         for (let Me = 0; Me < this.size; Me++) {
-           let Pe = !1,
-             Ne = 0;
-           const qe = [0, 0, 0, 0, 0, 0, 0];
-           for (let ye = 0; ye < this.size; ye++) this.modules[ye][Me] === Pe ? (Ne++, 5 === Ne ? ee += 3 : Ne > 5 && ee++) : (this.finderPenaltyAddHistory(Ne, qe), Pe || (ee += 40 * this.finderPenaltyCountPatterns(qe)), Pe = this.modules[ye][Me], Ne = 1);
-           ee += 40 * this.finderPenaltyTerminateAndCount(Pe, Ne, qe)
+         }), [EE, mE]), (0, uE.useEffect)((() => (document.body.classList.toggle(Jm, XE), () => {
+           document.body.classList.remove(Jm)
+         })), [XE]), XE
+       }(XE, pE), CE = function(EE) {
+         const mE = (0, ME.j)("inventory", hE.w),
+           XE = (0, uE.useRef)(!1);
+         null === mE ? XE.current = !1 : !XE.current && (0, hE.z)(EE, mE) && (XE.current = !0);
+         const OE = XE.current ? mE : null;
+         return (0, uE.useMemo)((() => (0, hE.K)(EE, OE)), [EE, OE])
+       }(mE), IE = function(EE) {
+         var mE, XE;
+         const OE = (0, em.l)((0, cE.j)(), qE.o.SHOP),
+           [pE, lE] = (0, uE.useState)([]),
+           UE = (0, uE.useRef)({}),
+           DE = (0, uE.useRef)({}),
+           CE = (0, uE.useRef)(0);
+ ... (96 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L371-L374` → after: `L1099-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1099-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1099-L1107) · [Before (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L371-L374)

```diff
-         for (let Me = 0; Me < this.size - 1; Me++)
-           for (let Pe = 0; Pe < this.size - 1; Pe++) {
-             const Ne = this.modules[Me][Pe];
-             Ne === this.modules[Me][Pe + 1] && Ne === this.modules[Me + 1][Pe] && Ne === this.modules[Me + 1][Pe + 1] && (ee += 3)
+       }), [mE]);
+       const [, cE] = (0, uE.useReducer)((EE => EE + 1), 0), [LE, eE] = (0, uE.useState)(new Map), [AE, PE] = (0, uE.useState)(null), [JE, yE] = (0, uE.useState)(null), bE = (0, uE.useRef)(null);
+       bE.current ??= im(EE.get("hud"));
+       const HE = EE => {
+         const mE = performance.now();
+         qE((XE => function(EE, mE) {
+           return {
+             ...EE,
+             waiting: zm([...EE.waiting, mE])
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L376-L379` → after: `L1109-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1109-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1109-L1282) · [Before (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L376-L379)

```diff
-         let Pe = 0;
-         for (const Me of this.modules) Pe = Me.reduce(((ee, Pe) => ee + (Pe ? 1 : 0)), Pe);
-         const Ne = this.size * this.size;
-         return ee += 10 * (Math.ceil(Math.abs(20 * Pe - 10 * Ne) / Ne) - 1), ee
+         }(XE, {
+           ...EE,
+           id: Qm++,
+           at: mE
+         })))
+       };
+       (0, Hm.e)((() => {
+         const EE = performance.now(),
+           mE = CE.current <= EE;
+         CE.current = EE + 4e3, mE && cE()
+       }));
+       const jE = EE => {
+           eE((mE => new Map(mE).set(EE, performance.now() + 1600)))
+         },
+         QE = (0, uE.useRef)(null);
+       (0, ME.e)("localPlayerAliveSet", (mE => {
+ ... (158 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L381-L382` → after: `L1284-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1284-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1284-L1302) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L381-L382)

```diff
-       getAlignmentPatternPositions() {
-         if (1 === this.version) return [];
+     }
+ 
+     function im(EE) {
+       var mE, XE;
+       return new Map((null !== (mE = null === (XE = EE.wire) || void 0 === XE ? void 0 : XE[6]) && void 0 !== mE ? mE : []).map(((mE, XE) => {
+         let [uE] = mE;
+         return [uE, EE.scheduleAt[XE]]
+       })))
+     }
+ 
+     function sm(EE) {
+       let {
+         store: mE,
+         mode: XE
+       } = EE;
+       const OE = (0, HE.f)(mE, "hud"),
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L384-L388` → after: `L1304-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1304-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1304-L1483) · [Before (L384-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L384-L388)

```diff
-           const ee = Math.floor(this.version / 7) + 2,
-             Pe = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * ee - 2)),
-             Ne = [6];
-           for (let Me = this.size - 7; Ne.length < ee; Me -= Pe) Ne.splice(1, 0, Me);
-           return Ne
+           t: qE
+         } = (0, oE.F)();
+       ! function(EE, mE) {
+         (0, uE.useEffect)((() => (0, ZE.v)({
+           mark: (XE, uE) => function(EE, mE, XE, uE) {
+             const OE = null === mE.victim.id ? (0, hE.F)(mE.withItem) : null;
+             if (null !== OE) return {
+               tag: null,
+               className: "BedwarsBedRow",
+               victimName: uE(`${hE.e}bedRow`, {
+                 team: (0, hE.m)(uE, OE)
+               })
+             };
+             const pE = mE.killer.id !== mE.victim.id && EE.get("leaderboard").some((EE => {
+               let [XE] = EE;
+               return XE === mE.killer.id
+ ... (164 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L390-L401` → after: `L1485-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1485-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1485-L1540) · [Before (L390-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L390-L401)

```diff
-       }
-       finderPenaltyCountPatterns(ee) {
-         const Pe = ee[1],
-           Ne = Pe > 0 && ee[2] === Pe && ee[3] === 3 * Pe && ee[4] === Pe && ee[5] === Pe;
-         return (Ne && ee[0] >= 4 * Pe && ee[6] >= Pe ? 1 : 0) + (Ne && ee[6] >= 4 * Pe && ee[0] >= Pe ? 1 : 0)
-       }
-       finderPenaltyTerminateAndCount(ee, Pe, Ne) {
-         return ee && (this.finderPenaltyAddHistory(Pe, Ne), Pe = 0), Pe += this.size, this.finderPenaltyAddHistory(Pe, Ne), this.finderPenaltyCountPatterns(Ne)
-       }
-       finderPenaltyAddHistory(ee, Pe) {
-         0 === Pe[0] && (ee += this.size), Pe.pop(), Pe.unshift(ee)
-       }
+       }), [cE]);
+       const ME = null !== UE && (null !== CE || "match" === UE[0] && UE[4]) && "" !== UE[3];
+       if ((0, Bm.c)(pE && ME), !UE || !ME) return (0, jE.jsx)(jE.Fragment, {
+         children: OE
+       });
+       const AE = UE[3],
+         PE = null === (mE = DE.find((EE => EE.wire[1] === AE))) || void 0 === mE ? void 0 : mE.wire,
+         JE = qE.find((EE => EE[0] === IE));
+       return (0, jE.jsxs)("div", {
+         className: "BedwarsEliminated",
+         children: [(0, jE.jsxs)(tE.e, {
+           level: 3,
+           surface: "panel",
+           ref: LE,
+           className: "BedwarsEliminatedCard",
+           children: [CE && (0, jE.jsx)(RE, {
+ ... (40 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L404-L406` → after: `L1550-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1550-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1550-L1577) · [Before (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L404-L406)

```diff
-     function ue(ee, Pe, Ne) {
-       if (Pe < 0 || Pe > 31 || ee >>> Pe !== 0) throw new RangeError("Value out of range");
-       for (let Me = Pe - 1; Me >= 0; Me--) Ne.push(ee >>> Me & 1)
+     function Ym(EE) {
+       var mE;
+       let {
+         store: XE
+       } = EE;
+       const OE = (0, HE.f)(XE, "roundEnd"),
+         [pE, , , lE = ""] = null !== (mE = (0, HE.f)(XE, "hud").wire) && void 0 !== mE ? mE : [],
+         UE = (0, ME.k)("localPlayerAlive"),
+         DE = (0, bE.f)(OE.lobbyAt),
+         qE = (0, TE.k)(),
+         [CE, IE] = (0, uE.useState)(0),
+         {
+           isUiHidden: cE
+         } = (0, dE.m)(["isUiHidden"]),
+         LE = !1 === (0, Fm.m)(),
+         eE = "roundEnd" === OE.wire[0] && "ended" === pE && UE && DE > 0 && !qE && CE !== OE.lobbyAt && !cE && LE;
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L409-L410` → after: `L1580-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1580-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1580-L1668) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L409-L410)

```diff
-     function He(ee, Pe) {
-       return 0 !== (ee >>> Pe & 1)
+     function km(EE) {
+       let {
+         wire: mE,
+         myTeam: XE,
+         secondsLeft: OE,
+         close: pE
+       } = EE;
+       const {
+         t: lE
+       } = (0, oE.F)(), UE = (0, wm.d)(), qE = (0, Nm.j)(), [CE] = (0, uE.useState)((() => performance.now())), IE = (0, Bm.h)(CE), [, cE, , LE, ME, AE, JE, yE, bE, HE] = mE;
+       return (0, jE.jsx)(nm.b, {
+         close: pE,
+         togglePointerLock: !1,
+         closeOnPressBackground: !1,
+         className: "BedwarsResultsScreen MatchResultsScreen",
+         children: (0, jE.jsxs)("section", {
+ ... (73 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L412-L419` → after: `L1670-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1670-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1670-L1706) · [Before (L412-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L412-L419)

```diff
-     class Xe {
-       constructor(ee, Pe, Ne) {
-         if (this.mode = ee, this.numChars = Pe, this.bitData = Ne, Pe < 0) throw new RangeError("Invalid argument");
-         this.bitData = Ne.slice()
-       }
-       getData() {
-         return this.bitData.slice()
-       }
+ 
+     function rm(EE) {
+       let {
+         mvp: [mE, XE, uE, , , OE, pE]
+       } = EE;
+       const {
+         t: lE
+       } = (0, oE.F)(), UE = (0, TE.l)();
+       return (0, jE.jsxs)(tE.e, {
+         level: 3,
+         surface: "panel",
+         className: "BedwarsResultsMvp",
+         style: (0, hE.q)(uE),
+         children: [(0, jE.jsx)("span", {
+           className: "BedwarsResultsCrown",
+           children: (0, jE.jsx)(eE.d, {
+ ... (21 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L425-L426` → after: `L1709-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1709-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1709-L1731) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L425-L426)

```diff
-     function Se(ee, Pe) {
-       return ee[Math.floor((Pe + 7) / 17) + 1]
+     function Zm(EE) {
+       let {
+         entry: [mE, XE],
+         mine: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, oE.F)();
+       return (0, jE.jsxs)("li", {
+         className: DE()("BedwarsResultsPlace SmallTextBold", {
+           Mine: uE
+         }),
+         style: (0, hE.q)(mE),
+         children: [(0, jE.jsxs)("span", {
+           className: "BedwarsResultsPlaceNumber",
+           children: ["#", XE]
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L430-L432` → after: `L1735-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1735-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1735-L1759) · [Before (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L430-L432)

```diff
-       const Pe = [];
-       for (const Ne of ee) ue(Ne, 8, Pe);
-       return new Xe(Fe, ee.length, Pe)
+       var mE, XE;
+       let {
+         store: OE,
+         mode: lE
+       } = EE;
+       const UE = "lobby" !== (null !== (mE = null === (XE = (0, HE.f)(OE, "hud").wire) || void 0 === XE ? void 0 : XE[0]) && void 0 !== mE ? mE : "lobby");
+       return (0, Rm.d)(UE), (0, uE.useEffect)((() => {
+         const EE = (0, pE.M)((EE => (0, jE.jsx)(Km, {
+             store: OE,
+             state: EE,
+             noTierLossKey: lE.noTierLossKey
+           })), {
+             closesOnRespawn: !0
+           }),
+           mE = (0, pE.G)(((EE, mE) => (0, jE.jsx)(Wm, {
+             store: OE,
+ ... (9 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L436-L440` → after: `L1763-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1763-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1763-L1802) · [Before (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L436-L440)

```diff
-       if (!ze(ee)) throw new RangeError("String contains non-numeric characters");
-       const Pe = [];
-       for (let Ne = 0; Ne < ee.length;) {
-         const Me = Math.min(ee.length - Ne, 3);
-         ue(Number.parseInt(ee.substring(Ne, Ne + Me), 10), 3 * Me + 1, Pe), Ne += Me
+       return (0, jE.jsxs)(jE.Fragment, {
+         children: [(0, jE.jsx)(sm, {
+           ...EE
+         }), (0, jE.jsx)(dm, {
+           ...EE
+         }), (0, jE.jsx)(YE, {
+           ...EE
+         })]
+       })
+     }
+     const tm = "BedwarsUi";
+     class EX {
+       constructor(EE) {
+         this.mode = EE, this.store = new GE, this.votes = null, this.unregisterUi = null
+       }
+       open(EE) {
+ ... (24 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L446-L451` → after: `L1828-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1828-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1828-L1830) · [Before (L446-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L446-L451)

```diff
-       if (!We(ee)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
-       const Pe = [];
-       let Ne;
-       for (Ne = 0; Ne + 2 <= ee.length; Ne += 2) {
-         let Me = 45 * Qe.indexOf(ee.charAt(Ne));
-         Me += Qe.indexOf(ee.charAt(Ne + 1)), ue(Me, 11, Pe)
+       if ("" !== EE) return {
+         "--team": (0, uE.D)(EE),
+         "--teamText": (0, uE.G)(EE)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L457` → after: `L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1835) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L457)

```diff
-       return le.test(ee)
+       return `${(0,uE.C)(EE)} Bed`
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L461` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1839-L1840) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L461)

```diff
-       return se.test(ee)
+       const mE = /^_?(\w+) Bed$/.exec(EE);
+       return mE ? (0, uE.u)(mE[1]) : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L465-L469` → after: `L1844-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1844-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1844-L1877) · [Before (L465-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L465-L469)

```diff
-       let Ne = 0;
-       for (const Me of ee) {
-         const ee = Se(Me.mode, Pe);
-         if (Me.numChars >= 1 << ee) return Number.POSITIVE_INFINITY;
-         Ne += 4 + ee + Me.bitData.length
+       return EE(`${OE}team_${mE}`)
+     }
+ 
+     function CE(EE, mE) {
+       return [...EE.filter((EE => {
+         let [XE] = EE;
+         return XE === mE
+       })), ...EE.filter((EE => {
+         let [XE] = EE;
+         return XE !== mE
+       }))]
+     }
+ 
+     function IE(EE, mE) {
+       return EE(`${OE}phase_${mE}`)
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L475-L478` → after: `L1882-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1882-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1882-L1889) · [Before (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L475-L478)

```diff
-       ee = encodeURI(ee);
-       const Pe = [];
-       for (let Ne = 0; Ne < ee.length; Ne++) "%" !== ee.charAt(Ne) ? Pe.push(ee.charCodeAt(Ne)) : (Pe.push(Number.parseInt(ee.substring(Ne + 1, Ne + 3), 16)), Ne += 2);
-       return Pe
+       return "slowerRespawns" === EE ? "hourglass" : "shield-halved"
+     }
+     const ME = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
+ 
+     function eE(EE, mE, XE) {
+       return ME.has(mE) ? EE(`${OE}upgrade_${mE}`, {
+         level: (0, uE.v)(XE)
+       }) : EE("alarm" === mE && XE >= 2 ? `${OE}upgrade_recallAlarm` : `${OE}upgrade_${mE}`)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L482-L488` → after: `L1893-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1893-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1893-L1904) · [Before (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L482-L488)

```diff
-       if (ee < xe || ee > Re) throw new RangeError("Version number out of range");
-       let Pe = (16 * ee + 128) * ee + 64;
-       if (ee >= 2) {
-         const Ne = Math.floor(ee / 7) + 2;
-         Pe -= (25 * Ne - 10) * Ne - 55, ee >= 7 && (Pe -= 36)
-       }
-       return Pe
+       return EE.chest ? null : pE.map((mE => {
+         let XE = 0;
+         for (const OE of EE.player) {
+           var uE;
+           if ((null === OE || void 0 === OE ? void 0 : OE.name) === mE) XE += null !== (uE = OE.amount) && void 0 !== uE ? uE : 1
+         }
+         return XE
+       })).join(",")
+     }
+ 
+     function PE(EE) {
+       return EE.split(",").map(Number)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L492` → after: `L1908-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1908-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1908-L1915) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L492)

```diff
-       return Math.floor(Je(ee) / 8) - Le[Pe[0]][ee] * me[Pe[0]][ee]
+       const XE = null === mE ? void 0 : PE(mE);
+       return Object.fromEntries(pE.map(((mE, uE) => {
+         var OE;
+         const pE = EE[mE],
+           lE = null !== (OE = null === pE || void 0 === pE ? void 0 : pE.amount) && void 0 !== OE ? OE : 0,
+           UE = null === pE || void 0 === pE ? void 0 : pE.inventoryAmount;
+         return [mE, XE && void 0 !== UE ? Math.max(0, lE + XE[uE] - UE) : lE]
+       })))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L496-L499` → after: `L1919-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1919-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1919-L1946) · [Before (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L496-L499)

```diff
-       const Ne = Pe.map((ee => 0));
-       for (const Me of ee) {
-         const ee = Me ^ Ne.shift();
-         Ne.push(0), Pe.forEach(((Pe, Me) => Ne[Me] ^= Ae(Pe, ee)))
+       const XE = PE(mE);
+       return pE.every(((mE, uE) => {
+         var OE;
+         return (null === (OE = EE[mE]) || void 0 === OE ? void 0 : OE.inventoryAmount) === XE[uE]
+       }))
+     }
+   },
+   64459: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(460),
+       OE = XE(42247);
+     const pE = ["Leaf Bed", "_Leaf Bed Head", ...uE.oc.flatMap((EE => [`${EE} Bed`, `_${EE} Bed Head`, `${EE} Strongbed`, `_${EE} Strongbed Head`]))];
+ 
+     function lE() {
+ ... (12 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L501` → after: `L1948-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1948-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1948-L1952) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L501)

```diff
-       return Ne
+     }
+   },
+   42247: (EE, mE, XE) => {
+     function uE(EE) {
+       return EE.includes("Leaf Bed")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L504-L508` → after: `L1955-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1955-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1955-L1956) · [Before (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L504-L508)

```diff
-     function Ae(ee, Pe) {
-       if (ee >>> 8 !== 0 || Pe >>> 8 !== 0) throw new RangeError("Byte out of range");
-       let Ne = 0;
-       for (let Me = 7; Me >= 0; Me--) Ne = Ne << 1 ^ 285 * (Ne >>> 7), Ne ^= (Pe >>> Me & 1) * ee;
-       return Ne
+     function OE(EE) {
+       return / Bed(?: Head)?(?:\||$)/.test(EE) && !uE(EE)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L511-L582` → after: `L1959-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1959-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/282.js#L1959-L1964) · [Before (L511-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/282.js#L511-L582)

```diff
-     function ne(ee, Pe) {
-       const {
-         ecc: Ne = "L",
-         boostEcc: le = !1,
-         minVersion: se = 1,
-         maxVersion: Qe = 40,
-         maskPattern: Le = -1,
-         border: me = 1
-       } = Pe || {}, He = "string" === typeof ee ? "" === (Xe = ee) ? [] : ze(Xe) ? [je(Xe)] : We(Xe) ? [Ke(Xe)] : [Ze(De(Xe))] : Array.isArray(ee) ? [Ze(ee)] : void 0;
-       var Xe;
-       if (!He) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof ee);
-       const de = function(ee, Pe) {
-           let Ne, Me, te = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             se = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             Qe = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
- ... (56 more removed lines; see GitHub link above)
+     function pE(EE) {
+       return EE.includes(" Strongbed")
+     }
+ 
+     function lE(EE) {
+       return uE(EE) || OE(EE) || pE(EE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L8` → after: `L4-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L26) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L8)

```diff
-   38549: function(ee) {
-     var Pe;
-     "undefined" !== typeof self && self, Pe = function() {
-       return function(ee) {
-         var Pe = {};
+   41125: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => HE,
+       e: () => hE,
+       i: () => zE
+     });
+     var uE = XE(41116),
+       OE = XE(6498),
+       pE = XE(41134),
+       lE = XE(6502);
+     const UE = new(XE(41141).c)(new URL(XE.p + XE.u(43), XE.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var DE = XE(1168),
+       qE = XE(129);
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L10-L158` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L28-L30) · [Before (L10-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L10-L158)

```diff
-         function Ne(Me) {
-           if (Pe[Me]) return Pe[Me].exports;
-           var qe = Pe[Me] = {
-             i: Me,
-             l: !1,
-             exports: {}
-           };
-           return ee[Me].call(qe.exports, qe, qe.exports, Ne), qe.l = !0, qe.exports
-         }
-         return Ne.m = ee, Ne.c = Pe, Ne.d = function(ee, Pe, Me) {
-           Ne.o(ee, Pe) || Object.defineProperty(ee, Pe, {
-             configurable: !1,
-             enumerable: !0,
-             get: Me
-           })
-         }, Ne.n = function(ee) {
- ... (133 more removed lines; see GitHub link above)
+     function PE() {
+       return !LE && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, qE.isWebKit)()
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L160-L182` → after: `L32-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L32-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L32-L55) · [Before (L160-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L160-L182)

```diff
-         function te(ee) {
-           var Pe = Ye.locate(ee);
-           if (!Pe) return null;
-           for (var Ne = 0, Me = Pe; Ne < Me.length; Ne++) {
-             var te = Me[Ne],
-               le = ye.extract(ee, te),
-               se = qe.decode(le.matrix);
-             if (se) return {
-               binaryData: se.bytes,
-               data: se.text,
-               chunks: se.chunks,
-               version: se.version,
-               location: {
-                 topRightCorner: le.mappingFunction(te.dimension, 0),
-                 topLeftCorner: le.mappingFunction(0, 0),
-                 bottomRightCorner: le.mappingFunction(te.dimension, te.dimension),
- ... (7 more removed lines; see GitHub link above)
+     function oE(EE) {
+       var mE;
+       LE || console.warn(`[loading-character] pictures are taken on the page, as their worker ${EE}`), LE = !0, null === (mE = cE) || void 0 === mE || mE.then((EE => {
+         EE.terminate()
+       }), (() => {})), cE = null;
+       for (const XE of eE.values()) XE("failed");
+       eE.clear()
+     }
+ 
+     function JE() {
+       return cE ??= (async () => {
+         const EE = await async function() {
+           return await UE.ready(), UE.start()
+         }(), mE = new Promise(((mE, XE) => {
+           EE.onmessage = XE => {
+             var uE;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L184-L188` → after: `L57-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L57-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L57-L69) · [Before (L184-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L184-L188)

```diff
-           return null
-         }
-         var le = {
-           inversionAttempts: "attemptBoth"
-         };
+         }));
+         return (0, DE.j)(mE, CE, `did not start in ${CE/1e3} s`).catch((mE => {
+           throw EE.terminate(), mE
+         }))
+       })(), cE
+     }
+     const TE = 480,
+       yE = {
+         page: "bloxd-figure-picture-page",
+         snapshot: "bloxd-figure-picture-snapshot",
+         worker: "bloxd-figure-picture-worker",
+         keep: "bloxd-figure-picture-keep"
+       };
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L190-L209` → after: `L71-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L71-L78) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L190-L209)

```diff
-         function se(ee, Pe, Ne, qe) {
-           void 0 === qe && (qe = {});
-           var ye = le;
-           Object.keys(ye || {}).forEach((function(ee) {
-             ye[ee] = qe[ee] || ye[ee]
-           }));
-           var Ye = "attemptBoth" === ye.inversionAttempts || "invertFirst" === ye.inversionAttempts,
-             se = "onlyInvert" === ye.inversionAttempts || "invertFirst" === ye.inversionAttempts,
-             Qe = Me.binarize(ee, Pe, Ne, Ye),
-             xe = Qe.binarized,
-             Re = Qe.inverted,
-             Le = te(se ? Re : xe);
-           return Le || "attemptBoth" !== ye.inversionAttempts && "invertFirst" !== ye.inversionAttempts || (Le = te(se ? xe : Re)), Le
-         }
-         se.default = se, Pe.default = se
-       }, function(ee, Pe, Ne) {
- ... (4 more removed lines; see GitHub link above)
+     function bE(EE, mE) {
+       try {
+         performance.measure(EE, {
+           start: mE,
+           end: performance.now()
+         })
+       } catch {}
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L211-L241` → after: `L80-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L80-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L80-L139) · [Before (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L211-L241)

```diff
-         function qe(ee, Pe, Ne) {
-           return ee < Pe ? Pe : ee > Ne ? Ne : ee
-         }
-         var ye = function() {
-           function ee(ee, Pe) {
-             this.width = ee, this.data = new Uint8ClampedArray(ee * Pe)
-           }
-           return ee.prototype.get = function(ee, Pe) {
-             return this.data[Pe * this.width + ee]
-           }, ee.prototype.set = function(ee, Pe, Ne) {
-             this.data[Pe * this.width + ee] = Ne
-           }, ee
-         }();
-         Pe.binarize = function(ee, Pe, Ne, Ye) {
-           if (ee.length !== Pe * Ne * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var te = new ye(Pe, Ne), le = 0; le < Pe; le++)
- ... (15 more removed lines; see GitHub link above)
+     function HE(EE) {
+       const mE = Math.min(EE.width, Math.round(EE.height * OE.g));
+       return {
+         canvas: EE,
+         x: Math.round((EE.width - mE) / 2),
+         width: mE,
+         y: 0,
+         height: EE.height
+       }
+     }
+ 
+     function hE(EE, mE, XE, OE) {
+       return new Promise((pE => {
+         let UE = !1;
+         const CE = OE => {
+           (0, uE.b)((() => {
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L243-L246` → after: `L141-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L141-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L141-L152) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L243-L246)

```diff
-               var Se = Xe / Math.pow(8, 2);
-               if (Ve - de <= 24 && (Se = de / 2, ue > 0 && He > 0)) {
-                 var Ze = (he.get(He, ue - 1) + 2 * he.get(He - 1, ue) + he.get(He - 1, ue - 1)) / 4;
-                 de < Ze && (Se = Ze)
+               }(uE, cE) : null;
+             if (null === iE) {
+               const EE = zE(uE);
+               return bE(yE.page, SE), null === EE ? void hE() : (QE(EE), void pE())
+             }
+             bE(yE.snapshot, SE);
+             (async () => {
+               let EE;
+               try {
+                 EE = await iE
+               } catch {
+                 return UE = !0, void hE()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L248-L261` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L154-L159) · [Before (L248-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L248-L261)

```diff
-               he.set(He, ue, Se)
-             }
-           var je = Me.BitMatrix.createEmpty(Pe, Ne),
-             Ke = null;
-           for (Ye && (Ke = Me.BitMatrix.createEmpty(Pe, Ne)), ue = 0; ue < me; ue++)
-             for (He = 0; He < Le; He++) {
-               for (var ze = qe(He, 2, Le - 3), We = qe(ue, 2, me - 3), ke = (Xe = 0, -2); ke <= 2; ke++)
-                 for (var De = -2; De <= 2; De++) Xe += he.get(ze + ke, We + De);
-               var Je = Xe / 25;
-               for (ke = 0; ke < 8; ke++)
-                 for (De = 0; De < 8; De++) {
-                   le = 8 * He + ke, se = 8 * ue + De;
-                   var ve = te.get(le, se);
-                   je.set(le, se, ve <= Je), Ye && Ke.set(le, se, !(ve <= Je))
+               const mE = await async function(EE, mE, XE, uE) {
+                 let OE = null;
+                 if (!LE) try {
+                   OE = await JE()
+                 } catch (CE) {
+                   oE(`did not start (${String(CE)})`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L263-L278` → after: `L161-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L161-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L161-L188) · [Before (L263-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L263-L278)

```diff
-             }
-           return Ye ? {
-             binarized: je,
-             inverted: Ke
-           } : {
-             binarized: je
-           }
-         }
-       }, function(ee, Pe, Ne) {
-         Object.defineProperty(Pe, "__esModule", {
-           value: !0
-         });
-         var Me = Ne(0),
-           qe = Ne(6),
-           ye = Ne(9),
-           Ye = Ne(10);
+                 if (null === OE || LE) return EE.close(), "failed";
+                 const pE = ++ME,
+                   lE = new Promise((EE => {
+                     eE.set(pE, EE)
+                   })),
+                   UE = {
+                     type: "picture",
+                     id: pE,
+                     bitmap: EE,
+                     crop: mE,
+                     width: XE,
+                     height: uE
+                   };
+                 try {
+                   OE.postMessage(UE, [EE])
+                 } catch (CE) {
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L280-L283` → after: `L190-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L190-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L190-L201) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L280-L283)

```diff
-         function te(ee, Pe) {
-           for (var Ne = ee ^ Pe, Me = 0; Ne;) Me++, Ne &= Ne - 1;
-           return Me
-         }
+     function jE(EE) {
+       let {
+         width: mE,
+         height: XE
+       } = EE;
+       if (mE <= 0 || XE <= 0) return null;
+       const uE = Math.min(1, TE / XE);
+       return {
+         width: Math.max(1, Math.round(mE * uE)),
+         height: Math.max(1, Math.round(XE * uE))
+       }
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L285-L497` → after: `L203-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L203-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L203-L236) · [Before (L285-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L285-L497)

```diff
-         function le(ee, Pe) {
-           return Pe << 1 | ee
-         }
-         var se = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
- ... (197 more removed lines; see GitHub link above)
+     function zE(EE) {
+       const mE = jE(EE);
+       if (null === mE) return null;
+       const {
+         canvas: XE,
+         x: uE,
+         width: OE,
+         y: lE,
+         height: UE
+       } = EE, DE = document.createElement("canvas");
+       DE.width = mE.width, DE.height = mE.height;
+       const qE = DE.getContext("2d", {
+         willReadFrequently: !0
+       });
+       return qE ? (qE.drawImage(XE, uE, lE, OE, UE, 0, 0, DE.width, DE.height), (0, pE.c)(qE.getImageData(0, 0, DE.width, DE.height).data) ? DE.toDataURL("image/webp", .85) : null) : null
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L499-L527` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L238-L244) · [Before (L499-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L499-L527)

```diff
-         function xe(ee, Pe, Ne) {
-           for (var qe = Qe[Ne.dataMask], ye = ee.height, Ye = function(ee) {
-               var Pe = 17 + 4 * ee.versionNumber,
-                 Ne = Me.BitMatrix.createEmpty(Pe, Pe);
-               Ne.setRegion(0, 0, 9, 9, !0), Ne.setRegion(Pe - 8, 0, 8, 9, !0), Ne.setRegion(0, Pe - 8, 9, 8, !0);
-               for (var qe = 0, ye = ee.alignmentPatternCenters; qe < ye.length; qe++)
-                 for (var Ye = ye[qe], te = 0, le = ee.alignmentPatternCenters; te < le.length; te++) {
-                   var se = le[te];
-                   6 === Ye && 6 === se || 6 === Ye && se === Pe - 7 || Ye === Pe - 7 && 6 === se || Ne.setRegion(Ye - 2, se - 2, 5, 5, !0)
-                 }
-               return Ne.setRegion(6, 9, 1, Pe - 17, !0), Ne.setRegion(9, 6, Pe - 17, 1, !0), ee.versionNumber > 6 && (Ne.setRegion(Pe - 11, 0, 3, 6, !0), Ne.setRegion(0, Pe - 11, 6, 3, !0)), Ne
-             }(Pe), te = [], se = 0, xe = 0, Re = !0, Le = ye - 1; Le > 0; Le -= 2) {
-             6 === Le && Le--;
-             for (var me = 0; me < ye; me++)
-               for (var he = Re ? ye - 1 - me : me, ue = 0; ue < 2; ue++) {
-                 var He = Le - ue;
- ... (13 more removed lines; see GitHub link above)
+     function pE(EE) {
+       var mE;
+       return {
+         ...OE.c.store,
+         yaw: OE.c.store.yaw + (null !== (mE = uE.d[EE].previewYaw) && void 0 !== mE ? mE : 0)
+       }
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L529-L600` → after: `L246-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L246-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L246-L280) · [Before (L529-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L529-L600)

```diff
-         function Re(ee) {
-           var Pe = function(ee) {
-             var Pe = ee.height,
-               Ne = Math.floor((Pe - 17) / 4);
-             if (Ne <= 6) return Ye.VERSIONS[Ne - 1];
-             for (var Me = 0, qe = 5; qe >= 0; qe--)
-               for (var ye = Pe - 9; ye >= Pe - 11; ye--) Me = le(ee.get(ye, qe), Me);
-             var se = 0;
-             for (ye = 5; ye >= 0; ye--)
-               for (qe = Pe - 9; qe >= Pe - 11; qe--) se = le(ee.get(ye, qe), se);
-             for (var Qe, xe = 1 / 0, Re = 0, Le = Ye.VERSIONS; Re < Le.length; Re++) {
-               var me = Le[Re];
-               if (me.infoBits === Me || me.infoBits === se) return me;
-               var he = te(Me, me.infoBits);
-               he < xe && (Qe = me, xe = he), (he = te(se, me.infoBits)) < xe && (Qe = me, xe = he)
-             }
- ... (56 more removed lines; see GitHub link above)
+     function lE(EE, mE) {
+       EE instanceof Promise ? EE.then(mE).catch((EE => {
+         console.error("Couldn't open the preview", EE)
+       })) : mE(EE)
+     }
+     class UE {
+       constructor(EE) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, lE(EE, (EE => {
+           this.closed ? EE.close() : (this.opened = EE, null !== this.size && EE.resize(this.size.width, this.size.height), null !== this.view && EE.show(this.view))
+         }))
+       }
+       show(EE) {
+         var mE;
+         this.view = EE, null === (mE = this.opened) || void 0 === mE || mE.show(EE)
+       }
+       resize(EE, mE) {
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L603-L608` → after: `L376-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L376-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L376-L409) · [Before (L603-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L603-L608)

```diff
-         Pe.decode = function(ee) {
-           if (null == ee) return null;
-           var Pe = Re(ee);
-           if (Pe) return Pe;
-           for (var Ne = 0; Ne < ee.width; Ne++)
-             for (var Me = Ne + 1; Me < ee.height; Me++) ee.get(Ne, Me) !== ee.get(Me, Ne) && (ee.set(Ne, Me, !ee.get(Ne, Me)), ee.set(Me, Ne, !ee.get(Me, Ne)));
+         return this.host
+       }
+       openMob(EE) {
+         return new UE(this.current().openMob(EE))
+       }
+       openPet(EE) {
+         return new UE(this.current().openPet(EE))
+       }
+       openMobLineup(EE) {
+         return new UE(this.current().openMobLineup(EE))
+       }
+       client() {
+         return this.current().client
+       }
+       openCharacter(EE, mE) {
+         return new DE(this.current().openCharacter(EE, mE))
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L610-L616` → after: `L411-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L411-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L411-L425) · [Before (L610-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L610-L616)

```diff
-         }
-       }, function(ee, Pe, Ne) {
-         Object.defineProperty(Pe, "__esModule", {
-           value: !0
-         });
-         var Me, qe, ye = Ne(7),
-           Ye = Ne(8);
+         }))
+       }
+       openMob(EE) {
+         return this.open((mE => mE.openMob(EE)))
+       }
+       openPet(EE) {
+         return this.open((mE => mE.openPet(EE)))
+       }
+       openMobLineup(EE) {
+         return this.open((mE => mE.openMobLineup(EE)))
+       }
+       openCharacter(EE, mE) {
+         return this.open((XE => XE.openCharacter(EE, mE)))
+       }
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L618-L644` → after: `L427-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L427-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L427-L462) · [Before (L618-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L618-L644)

```diff
-         function te(ee, Pe) {
-           for (var Ne = [], Me = "", qe = [10, 12, 14][Pe], ye = ee.readBits(qe); ye >= 3;) {
-             if ((se = ee.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var Ye = Math.floor(se / 100),
-               te = Math.floor(se / 10) % 10,
-               le = se % 10;
-             Ne.push(48 + Ye, 48 + te, 48 + le), Me += Ye.toString() + te.toString() + le.toString(), ye -= 3
-           }
-           if (2 === ye) {
-             if ((se = ee.readBits(7)) >= 100) throw new Error("Invalid numeric value above 99");
-             Ye = Math.floor(se / 10), te = se % 10, Ne.push(48 + Ye, 48 + te), Me += Ye.toString() + te.toString()
-           } else if (1 === ye) {
-             var se;
-             if ((se = ee.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
-             Ne.push(48 + se), Me += se.toString()
-           }
- ... (11 more removed lines; see GitHub link above)
+     function pE(EE) {
+       return uE.e.openMobLineup(EE)
+     }
+     uE.e.setDefaultHost((() => new OE))
+   },
+   41116: (EE, mE, XE) => {
+     XE.d(mE, {
+       A: () => bE,
+       D: () => hE,
+       b: () => RE,
+       f: () => JE,
+       j: () => sE,
+       l: () => jE,
+       n: () => yE,
+       p: () => HE,
+       q: () => TE,
+ ... (20 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L646-L657` → after: `L464-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L464-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L464-L470) · [Before (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L646-L657)

```diff
-         function se(ee, Pe) {
-           for (var Ne = [], Me = "", qe = [9, 11, 13][Pe], ye = ee.readBits(qe); ye >= 2;) {
-             var Ye = ee.readBits(11),
-               te = Math.floor(Ye / 45),
-               se = Ye % 45;
-             Ne.push(le[te].charCodeAt(0), le[se].charCodeAt(0)), Me += le[te] + le[se], ye -= 2
-           }
-           return 1 === ye && (te = ee.readBits(6), Ne.push(le[te].charCodeAt(0)), Me += le[te]), {
-             bytes: Ne,
-             text: Me
-           }
-         }
+     function JE() {
+       0 === qE && (IE = !1, cE = !1, LE = null, ME = !1), qE++;
+       let EE = !1;
+       return () => {
+         EE || (EE = !0, qE--)
+       }
+     }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L659-L673` → after: `L472-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L472-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L472-L485) · [Before (L659-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L659-L673)

```diff
-         function Qe(ee, Pe) {
-           for (var Ne = [], Me = "", qe = [8, 16, 16][Pe], ye = ee.readBits(qe), Ye = 0; Ye < ye; Ye++) {
-             var te = ee.readBits(8);
-             Ne.push(te)
-           }
-           try {
-             Me += decodeURIComponent(Ne.map((function(ee) {
-               return "%" + ("0" + ee.toString(16)).substr(-2)
-             })).join(""))
-           } catch (le) {}
-           return {
-             bytes: Ne,
-             text: Me
-           }
-         }
+     function TE() {
+       var EE;
+       let mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OE,
+         XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       qE + CE.length === 0 && (IE = !1);
+       const uE = {
+         fps: mE,
+         costAware: null !== (EE = XE.costAware) && void 0 !== EE && EE
+       };
+       return uE.costAware && !CE.some(SE) && (PE = []), CE.push(uE), () => {
+         const EE = CE.indexOf(uE);
+         EE >= 0 && CE.splice(EE, 1)
+       }
+     }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L675-L9416` → after: `L487-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L487-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L487-L489) · [Before (L675-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L675-L9416)

```diff
-         function xe(ee, Pe) {
-           for (var Ne = [], Me = "", qe = [8, 10, 12][Pe], ye = ee.readBits(qe), te = 0; te < ye; te++) {
-             var le = ee.readBits(13),
-               se = Math.floor(le / 192) << 8 | le % 192;
-             se += se < 7936 ? 33088 : 49472, Ne.push(se >> 8, 255 & se), Me += String.fromCharCode(Ye.shiftJISTable[se])
-           }
-           return {
-             bytes: Ne,
-             text: Me
-           }
-         }
-         Pe.decode = function(ee, Pe) {
-           for (var Ne, Ye, le, Re, Le = new ye.BitStream(ee), me = Pe <= 9 ? 0 : Pe <= 26 ? 1 : 2, he = {
-               text: "",
-               bytes: [],
-               chunks: [],
- ... (8726 more removed lines; see GitHub link above)
+     function yE(EE) {
+       EE && !cE && (cE = !0, LE = performance.now())
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9418-L9509` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L491-L493) · [Before (L9418-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9418-L9509)

```diff
-         function qe(ee, Pe, Ne, Me) {
-           var qe = ee.x - Pe.x + Ne.x - Me.x,
-             ye = ee.y - Pe.y + Ne.y - Me.y;
-           if (0 === qe && 0 === ye) return {
-             a11: Pe.x - ee.x,
-             a12: Pe.y - ee.y,
-             a13: 0,
-             a21: Ne.x - Pe.x,
-             a22: Ne.y - Pe.y,
-             a23: 0,
-             a31: ee.x,
-             a32: ee.y,
-             a33: 1
-           };
-           var Ye = Pe.x - Ne.x,
-             te = Me.x - Ne.x,
- ... (76 more removed lines; see GitHub link above)
+     function bE() {
+       return LE
+     }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9511-L9515` → after: `L495-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L495-L497) · [Before (L9511-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9511-L9515)

```diff
-         function qe(ee) {
-           return ee.reduce((function(ee, Pe) {
-             return ee + Pe
-           }))
-         }
+     function HE(EE) {
+       ME = EE
+     }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9517-L9538` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L499-L501) · [Before (L9517-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9517-L9538)

```diff
-         function ye(ee, Pe, Ne, qe) {
-           var ye, Ye, te, le, se = [{
-               x: Math.floor(ee.x),
-               y: Math.floor(ee.y)
-             }],
-             Qe = Math.abs(Pe.y - ee.y) > Math.abs(Pe.x - ee.x);
-           Qe ? (ye = Math.floor(ee.y), Ye = Math.floor(ee.x), te = Math.floor(Pe.y), le = Math.floor(Pe.x)) : (ye = Math.floor(ee.x), Ye = Math.floor(ee.y), te = Math.floor(Pe.x), le = Math.floor(Pe.y));
-           for (var xe = Math.abs(te - ye), Re = Math.abs(le - Ye), Le = Math.floor(-xe / 2), me = ye < te ? 1 : -1, he = Ye < le ? 1 : -1, ue = !0, He = ye, Xe = Ye; He !== te + me; He += me) {
-             var de = Qe ? Xe : He,
-               Ve = Qe ? He : Xe;
-             if (Ne.get(de, Ve) !== ue && (ue = !ue, se.push({
-                 x: de,
-                 y: Ve
-               }), se.length === qe + 1)) break;
-             if ((Le += Re) > 0) {
-               if (Xe === le) break;
- ... (6 more removed lines; see GitHub link above)
+     function hE() {
+       return ME
+     }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9540-L9550` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L503-L505) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9540-L9550)

```diff
-         function Ye(ee, Pe, Ne, Me) {
-           var qe, Ye = Pe.y - ee.y,
-             te = Pe.x - ee.x,
-             le = ye(ee, Pe, Ne, Math.ceil(Me / 2)),
-             se = ye(ee, {
-               x: ee.x - te,
-               y: ee.y - Ye
-             }, Ne, Math.ceil(Me / 2)),
-             Qe = le.shift() + se.shift() - 1;
-           return (qe = se.concat(Qe)).concat.apply(qe, le)
-         }
+     function jE(EE) {
+       IE = EE
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9552-L9561` → after: `L507-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L507-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L507-L509) · [Before (L9552-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9552-L9561)

```diff
-         function te(ee, Pe) {
-           var Ne = qe(ee) / qe(Pe),
-             Me = 0;
-           return Pe.forEach((function(Pe, qe) {
-             Me += Math.pow(ee[qe] - Pe * Ne, 2)
-           })), {
-             averageSize: Ne,
-             error: Me
-           }
-         }
+     function zE() {
+       return qE > 0
+     }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9563-L9591` → after: `L511-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L511-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L511-L519) · [Before (L9563-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9563-L9591)

```diff
-         function le(ee, Pe, Ne) {
-           try {
-             var Me = Ye(ee, {
-                 x: -1,
-                 y: ee.y
-               }, Ne, Pe.length),
-               qe = Ye(ee, {
-                 x: ee.x,
-                 y: -1
-               }, Ne, Pe.length),
-               ye = Ye(ee, {
-                 x: Math.max(0, ee.x - ee.y) - 1,
-                 y: Math.max(0, ee.y - ee.x) - 1
-               }, Ne, Pe.length),
-               le = Ye(ee, {
-                 x: Math.min(Ne.width, ee.x + ee.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function QE(EE) {
+       if ((0, uE.d)(EE), qE + CE.length > 0) {
+         const mE = iE() ? PE.length < DE ? 0 : Math.min(...PE) : 0;
+         if (IE || EE - eE < function(EE, mE) {
+             return Math.max(1e3 / EE, lE * mE)
+           }(Math.min(qE > 0 ? OE : 1 / 0, ...CE.map((EE => EE.fps))), mE) - pE) return !1
+       }
+       return eE = EE, !0
+     }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9593-L9602` → after: `L521-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L521-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L521-L523) · [Before (L9593-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9593-L9602)

```diff
-         function se(ee, Pe) {
-           for (var Ne = Math.round(Pe.x); ee.get(Ne, Math.round(Pe.y));) Ne--;
-           for (var Me = Math.round(Pe.x); ee.get(Me, Math.round(Pe.y));) Me++;
-           for (var qe = (Ne + Me) / 2, ye = Math.round(Pe.y); ee.get(Math.round(qe), ye);) ye--;
-           for (var Ye = Math.round(Pe.y); ee.get(Math.round(qe), Ye);) Ye++;
-           return {
-             x: qe,
-             y: (ye + Ye) / 2
-           }
-         }
+     function SE(EE) {
+       return EE.costAware
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9604-L9661` → after: `L525-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L525-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L525-L578) · [Before (L9604-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9604-L9661)

```diff
-         function Qe(ee, Pe, Ne, ye, te) {
-           var se, Qe, xe;
-           try {
-             se = function(ee, Pe, Ne, ye) {
-               var te = (qe(Ye(ee, Ne, ye, 5)) / 7 + qe(Ye(ee, Pe, ye, 5)) / 7 + qe(Ye(Ne, ee, ye, 5)) / 7 + qe(Ye(Pe, ee, ye, 5)) / 7) / 4;
-               if (te < 1) throw new Error("Invalid module size");
-               var le = Math.round(Me(ee, Pe) / te),
-                 se = Math.round(Me(ee, Ne) / te),
-                 Qe = Math.floor((le + se) / 2) + 7;
-               switch (Qe % 4) {
-                 case 0:
-                   Qe++;
-                   break;
-                 case 2:
-                   Qe--
-               }
- ... (42 more removed lines; see GitHub link above)
+     function iE() {
+       return 0 === qE && CE.length > 0 && CE.every(SE)
+     }
+ 
+     function sE() {
+       const EE = {
+         draws: 0,
+         costMs: 0,
+         maxMs: 0
+       };
+       return oE.push(EE), () => (oE = oE.filter((mE => mE !== EE)), EE)
+     }
+ 
+     function RE(EE) {
+       return AE.push(EE), () => {
+         AE = AE.filter((mE => mE !== EE))
+ ... (38 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9663-L9798` → after: `L580-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L580-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L580-L619) · [Before (L9663-L9798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9663-L9798)

```diff
-         Pe.locate = function(ee) {
-           for (var Pe = [], Ne = [], ye = [], Ye = [], te = function(Me) {
-               for (var te = 0, le = !1, se = [0, 0, 0, 0, 0], Qe = function(Pe) {
-                   var ye = ee.get(Pe, Me);
-                   if (ye === le) te++;
-                   else {
-                     se = [se[1], se[2], se[3], se[4], te], te = 1, le = ye;
-                     var Qe = qe(se) / 7,
-                       xe = Math.abs(se[0] - Qe) < Qe && Math.abs(se[1] - Qe) < Qe && Math.abs(se[2] - 3 * Qe) < 3 * Qe && Math.abs(se[3] - Qe) < Qe && Math.abs(se[4] - Qe) < Qe && !ye,
-                       Re = qe(se.slice(-3)) / 3,
-                       Le = Math.abs(se[2] - Re) < Re && Math.abs(se[3] - Re) < Re && Math.abs(se[4] - Re) < Re && ye;
-                     if (xe) {
-                       var me = Pe - se[3] - se[4],
-                         he = me - se[2],
-                         ue = {
-                           startX: he,
- ... (120 more removed lines; see GitHub link above)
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
+       start() {
+         return new Worker(this.scriptUrl, this.options)
+       }
+       async fetchWithRetries(EE) {
+         for (let mE = 0;; mE++) {
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9800-L9822` → after: `L621-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L621-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L621-L634) · [Before (L9800-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9800-L9822)

```diff
-           var de = se(ee, me),
-             Ve = se(ee, he),
-             Fe = se(ee, ue),
-             Se = Qe(ee, ye, de, Ve, Fe);
-           return Se && Xe.push({
-             alignmentPattern: {
-               x: Se.alignmentPattern.x,
-               y: Se.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: Fe.x,
-               y: Fe.y
-             },
-             topLeft: {
-               x: Ve.x,
-               y: Ve.y
- ... (7 more removed lines; see GitHub link above)
+           if (!mE.ok) return !1;
+           const uE = null === (lE = mE.body) || void 0 === lE ? void 0 : lE.getReader();
+           if (!uE) return !1;
+           for (;;) {
+             const {
+               done: EE
+             } = await uE.read();
+             if (EE) return !0;
+             OE()
+           }
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(uE), mE.removeEventListener("abort", pE)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9824-L9825` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/283.js#L636-L637) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/283.js#L9824-L9825)

```diff
-       }]).default
-     }, ee.exports = Pe()
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L6` → after: `L4-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L91) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L6)

```diff
-   38555: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       PRESET_SOURCES: () => Me
+   41655: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => pE
+     });
+     var uE = XE(86),
+       OE = XE(5680);
+ 
+     function pE(EE, mE, XE) {
+       const pE = (0, uE.useRef)(null),
+         {
+           width: lE,
+           height: UE
+         } = (0, OE.d)(EE);
+       (0, uE.useEffect)((() => {
+         const XE = mE(EE.current);
+         return pE.current = XE, () => {
+ ... (72 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L37` → after: `L93-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L93-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/284.js#L93-L100) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L37)

```diff
-     const Me = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
- ... (14 more removed lines; see GitHub link above)
+     var uE = XE(2093),
+       OE = XE(4493);
+ 
+     function pE(EE) {
+       var mE;
+       return {
+         ...OE.c.store,
+         yaw: OE.c.store.yaw + (null !== (mE = uE.d[EE].previewYaw) && void 0 !== mE ? mE : 0)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/285.js#L4)

```diff
-   38562: (ee, Pe, Ne) => {
+   67070: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L6-L52` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/285.js#L6-L14) · [Before (L6-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/285.js#L6-L52)

```diff
-       harnessPackFiles: () => Ye,
-       harnessPresetPack: () => te
-     });
-     const Me = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function qe(ee) {
-       return [{
-         path: "pack.wgsl",
-         source: (await ee).default
-       }]
-     }
-     const ye = {
-       water: () => qe(Promise.resolve().then((function() {
-         var ee = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw ee.code = "MODULE_NOT_FOUND", ee
-       }))),
-       sway: () => qe(Promise.resolve().then((function() {
- ... (31 more removed lines; see GitHub link above)
+       MobPreview: () => IE
+     });
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(41655),
+       UE = XE(38912),
+       DE = XE(41642),
+       qE = XE(1412);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L55-L68` → after: `L17-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L17-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/285.js#L17-L322) · [Before (L55-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/285.js#L55-L68)

```diff
-       return "swizzle" === ee ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: Me
-       }]) : ye[ee]()
-     }
-     async function te() {
-       const [{
-         checkShaderPackPreset: ee
-       }, {
-         loadShaderPackPreset: Pe,
-         toStoredPreset: Me
-       }] = await Promise.all([Ne.e(286).then((() => Ne(38565))), Ne.e(196).then((() => Ne(10251)))]);
-       return ee(new URLSearchParams(location.search)), Me(await Pe("low"), null, "low")
-     }
+       return UE.h.openMob(EE)
+     }
+     const IE = (0, uE.memo)((function(EE) {
+       let {
+         mobType: mE,
+         variation: XE = null,
+         animation: OE = DE.i,
+         className: UE
+       } = EE;
+       const IE = (0, uE.useRef)(null),
+         cE = (0, uE.useMemo)((() => ({
+           mobType: mE,
+           variation: XE,
+           animation: OE
+         })), [mE, XE, OE]);
+       return (0, lE.c)(IE, CE, cE), (0, qE.jsx)("div", {
+ ... (290 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   38565: (ee, Pe, Ne) => {
+   41607: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/286.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L10)

```diff
-       RENDERER_STORAGE_KEY: () => le,
-       checkShaderPackPreset: () => me,
-       parseHarnessParams: () => Qe,
-       parseShaderPack: () => he,
-       sceneWithWorldParams: () => Xe
+       default: () => lm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L12-L23` → after: `L8-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L8-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L89) · [Before (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/286.js#L12-L23)

```diff
-     const Me = 72e4,
-       qe = {
-         dawn: 675,
-         sunrise: 697.5,
-         day: 0,
-         midday: 195,
-         afternoon: 195,
-         evening: 390,
-         sunset: 412.5,
-         dusk: 390,
-         night: 435,
-         midnight: 555
+     var uE = XE(86),
+       OE = XE(2059);
+     const pE = "newPlayerDeal",
+       lE = 36e5,
+       UE = [4, 12, 20, 20, 30];
+     const DE = 12 * lE;
+ 
+     function qE(EE) {
+       return EE - DE
+     }
+ 
+     function CE(EE, mE, XE) {
+       const uE = qE(XE);
+       return mE >= uE && mE < XE && (null === EE.lastShownAt || EE.lastShownAt < uE)
+     }
+ 
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L25-L70` → after: `L91-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L91-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/286.js#L91-L115) · [Before (L25-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/286.js#L25-L70)

```diff
- 
-     function ye(ee) {
-       if (null === ee) return null;
-       const Pe = ee.trim().toLowerCase();
-       if (Object.hasOwn(qe, Pe)) return qe[Pe];
-       const Ne = Number(Pe);
-       if ("" === Pe || !Number.isFinite(Ne)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(qe).join(", ")}, got "${ee}"`);
-       const ye = Me / 1e3;
-       return (Ne % ye + ye) % ye
-     }
- 
-     function Ye(ee) {
-       const Pe = ee.get("skyTimePerFrame");
-       if (null === Pe) return null;
-       const Ne = Number(Pe);
-       if ("" === Pe || !Number.isFinite(Ne) || Ne <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${Pe}"`);
- ... (30 more removed lines; see GitHub link above)
+       return (0, GE.jsxs)("div", {
+         className: "NewPlayerDealPopup",
+         children: [(0, GE.jsx)(WE.b, {
+           children: pE("newPlayerDeal:title")
+         }), (0, GE.jsx)("div", {
+           className: "NewPlayerDealPopupSub",
+           children: pE("newPlayerDeal:samePrice")
+         }), (0, GE.jsx)(NE.b, {
+           className: "NewPlayerDealClockBig",
+           endsAt: cE.endsAt,
+           children: (0, GE.jsx)("span", {
+             className: "NewPlayerDealClockLimit",
+             children: pE("newPlayerDeal:limit")
+           })
+         }), (0, GE.jsx)(NE.f, {
+           view: cE,
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L72-L92` → after: `L117-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L117-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/286.js#L117-L219) · [Before (L72-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/286.js#L72-L92)

```diff
-         } return {
-         AN: null !== (Ne = me.get("AN")) && void 0 !== Ne ? Ne : "smoke",
-         backend: Xe,
-         renderer: He,
-         width: de(me.get("w")),
-         height: de(me.get("h")),
-         KU: Se(me.get("aa")),
-         freeRun: null !== (Me = Se(me.get("freeRun"))) && void 0 !== Me && Me,
-         rigOverlay: null !== (qe = Se(me.get("rigOverlay"))) && void 0 !== qe && qe,
-         meshWorkers: null !== (te = de(me.get("meshWorkers"))) && void 0 !== te ? te : 1,
-         worldSeed: me.get("worldSeed"),
-         worldCenter: Ve(me.get("worldCenter")),
-         worldDistance: Fe(me.get("worldDistance")),
-         storageOverrides: Ze,
-         fR: he(me),
-         packSeconds: Re(me, "packSeconds", He),
- ... (5 more removed lines; see GitHub link above)
+         }), (0, GE.jsx)(xE.e, {
+           notice: DE,
+           className: "SmallTextBold NewPlayerDealNotice",
+           boxed: !0
+         }), (0, GE.jsx)(gE.j, {
+           className: "NewPlayerDealNoThanks",
+           padDestructive: !0,
+           onClick: () => {
+             LE((() => {
+               XE(!0)
+             }))
+           },
+           children: pE("newPlayerDeal:noThanks")
+         })]
+       })
+     }
+ ... (87 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L94-L110` → after: `L221-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L221-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/286.js#L221-L579) · [Before (L94-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/286.js#L94-L110)

```diff
-     }
- 
-     function xe(ee) {
-       if (null === ee) return null;
-       const Pe = Number(ee);
-       if ("" === ee || !Number.isFinite(Pe) || Pe <= 0 || Pe > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${ee}"`);
-       return Pe
-     }
- 
-     function Re(ee, Pe, Ne) {
-       const Me = ee.get(Pe);
-       if (null === Me) return null;
-       if ("lite" !== Ne) throw new Error(`${Pe}= needs renderer=lite: shader packs run on Lite only`);
-       const qe = Number(Me);
-       if ("" === Me || !Number.isFinite(qe) || qe < 0) throw new Error(`Expected ${Pe}= in seconds, 0 or more, got "${Me}"`);
-       return qe
- ... (1 more removed lines; see GitHub link above)
+       return (0, BE.E)(XE, OE.newPlayerDeal), OE.counted && null !== OE.newPlayerDeal && (Em = {
+         accountId: uE,
+         shownCount: OE.newPlayerDeal.shownCount
+       }, (0, jE.j)() && Xm(EE, OE.newPlayerDeal, uE)), !0
+     }
+     let Om = null;
+ 
+     function pm(EE, mE, XE, pE, lE) {
+       var UE;
+       const {
+         gameState: DE
+       } = (0, ME.m)(["gameState"]), LE = (0, jE.b)(DE, (0, OE.w)().pathname), {
+         pointing: eE
+       } = (0, zE.h)(), AE = (0, uE.useRef)(eE);
+       AE.current = eE;
+       const PE = (0, uE.useRef)(EE);
+ ... (343 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L113-L131` → after: `L582-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L582-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/286.js#L582-L593) · [Before (L113-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/286.js#L113-L131)

```diff
-       const Ne = Re(ee, "packSecondsPerFrame", Pe);
-       if (null !== Ne && !ee.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
-       return Ne
-     }
- 
-     function me(ee) {
-       if (!ee.has("shaderPackPreset")) return;
-       if (null === (0, te.s)(ee)) throw new Error(`Unknown shaderPackPreset "${ee.get("shaderPackPreset")}" - use ${te.b.join(", ")}`);
-       const Pe = (0, te.i)(ee);
-       if (void 0 !== Pe) throw new Error(`shaderPackPreset= runs its own pack: drop ${Pe}`)
-     }
- 
-     function he(ee) {
-       var Pe;
-       const Ne = ee.get("shaderPackUrl"),
-         Me = null !== (Pe = ee.get("shaderPackMode")) && void 0 !== Pe ? Pe : "strict";
- ... (3 more removed lines; see GitHub link above)
+       return (null === EE || !(0, oE.p)(EE)) && ((0, OE.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${mE.pack.packageId}`
+       }), null !== EE && (0, oE.u)(EE), (0, PE.y)() || QE(mE.pack.gems), !0)
+     }
+     const hE = "newPlayerDeal";
+ 
+     function jE(EE, mE) {
+       const XE = EE.packs[mE];
+       return void 0 === XE ? null : {
+         pkg: XE.package,
+         hostInput: (0, DE.e)(hE, null)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L133-L138` → after: `L595-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L595-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/286.js#L595-L652) · [Before (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/286.js#L133-L138)

```diff
-       if ("lite" !== ee.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(ee) {
-           return "strict" === ee || "allow" === ee
-         }(Me)) throw new Error(`Unknown shaderPackMode "${Me}" - use strict or allow`);
-       const qe = (0, te.m)(ee);
-       if (void 0 !== qe) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${qe.trim()}`);
+     }
+ 
+     function zE(EE, mE) {
+       const XE = null === (0, JE.k)() && !mE;
+       (0, DE.h)(XE ? jE(EE, 0) : null), (0, DE.h)(XE ? jE(EE, 1) : null)
+     }
+ 
+     function QE(EE) {
+       IE.NotificationProvider.showCustomPopup({
+         body: mE => (0, yE.jsx)(SE, {
+           gems: EE,
+           close: mE
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
+ ... (42 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L140-L162` → after: `L654-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L654-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/286.js#L654-L695) · [Before (L140-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/286.js#L140-L162)

```diff
-         url: Ne,
-         mode: Me
-       }
-     }
-     const ue = [2, 10],
-       He = [2, 3];
- 
-     function Xe(ee, Pe) {
-       var Ne, Me, qe, ye;
-       const Ye = Pe.worldDistance;
-       if (null !== Ye) {
-         if ("worldgen" !== ee.xR.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${ee.name}'s world is ${ee.xR.type}`);
-         const [Pe, Ne] = Ye, [Me, qe] = ue, [ye, te] = He;
-         if (Pe < Me || Pe > qe || Ne < ye || Ne > te) throw new Error(`worldDistance=${Pe},${Ne} is outside the client's clamp (horizontal ${Me}-${qe}, vertical ${ye}-${te})`)
-       }
-       return "worldgen" !== ee.xR.type || null === Pe.worldSeed && null === Pe.worldCenter && null === Ye ? ee : {
- ... (7 more removed lines; see GitHub link above)
+         purchaseUnderWay: UE,
+         notice: DE,
+         needsLogin: ME,
+         buyPack: function(mE, pE) {
+           (0, oE.y)("new_player_deal.buy", (0, TE.e)(mE.arm, EE, pE.pack.packageId)), null === LE ? CE(function(EE) {
+             return {
+               sku: EE.pack.packageId,
+               tier: EE.tier,
+               amount: EE.pack.gems,
+               bonusPercent: 0,
+               package: EE.package
+             }
+           }(pE), null, hE, {
+             followPending: !1
+           }).then((EE => {
+             ! function(EE, mE, XE) {
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L166-L191` → after: `L699-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/286.js#L699-L700) · [Before (L166-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/286.js#L166-L191)

```diff
- 
-     function de(ee) {
-       if (null === ee) return null;
-       const Pe = Number(ee);
-       if (!Number.isInteger(Pe) || Pe <= 0) throw new Error(`Expected a positive integer, got "${ee}"`);
-       return Pe
-     }
- 
-     function Ve(ee) {
-       if (null === ee) return null;
-       const Pe = ee.split(",").map(Number);
-       if (3 !== Pe.length || Pe.some((ee => !Number.isFinite(ee)))) throw new Error(`Expected x,y,z, got "${ee}"`);
-       return [Pe[0], Pe[1], Pe[2]]
-     }
- 
-     function Fe(ee) {
- ... (10 more removed lines; see GitHub link above)
+   },
+   38957: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [287, 288];
+ export const ids = [287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L7)

```diff
-   38583: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       reportJsMainStall: () => te,
-       resetJsMainStallReport: () => le
+   38971: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => uE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9-L79` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/287.js#L8) · [Before (L9-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/287.js#L9-L79)

```diff
-     var Me = Ne(38589),
-       qe = Ne(2429),
-       ye = Ne(38596);
-     let Ye = !1;
- 
-     function te(ee, Pe, Ne, te) {
-       Ye || (Ye = !0, (0, qe.reportClientError)("wasm_load", (0, ye.e)(ee, Pe, Ne, te, (0, ye.f)()), "JS-mainStall", !0, Me.CAPPED_COUNTS_VISIT_CAP))
-     }
- 
-     function le() {
-       Ye = !1
-     }
-   },
-   38596: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Ye,
- ... (55 more removed lines; see GitHub link above)
+     const uE = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/288.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/288.js#L2)

```diff
- export const ids = [288];
+ export const ids = [287, 288, 308];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/288.js#L4)

```diff
-   38589: (ee, Pe, Ne) => {
+   41531: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => AE,
+       f: () => LE,
+       i: () => eE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(4435),
+       lE = XE(41542),
+       UE = XE(41570),
+       DE = XE(1530),
+       qE = XE(41536),
+       CE = XE(41565),
+       IE = XE(1412);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6-L21` → after: `L133-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L133-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/288.js#L133-L183) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/288.js#L6-L21)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => ye,
-       reportCappedWasmFailure: () => le,
-       reportUncappedWasmFailure: () => te,
-       reportWasmCrash: () => qe,
-       reportWasmFailure: () => Ye
-     });
-     var Me = Ne(2429);
- 
-     function qe(ee) {
-       (0, Me.reportClientError)("wasm_load", ee.message, ee.code)
-     }
-     const ye = Me.MAX_ERRORS_PER_VISIT - 4;
- 
-     function Ye(ee, Pe, Ne, qe) {
-       (0, Me.reportClientError)(ee, Pe, Ne, !1, Me.MAX_ERRORS_PER_VISIT, {
-         context: qe
+       ProfileCardAchievements: () => cE,
+       default: () => IE
+     });
+     XE(41524);
+     var uE = XE(41164),
+       OE = XE(1530),
+       pE = XE(1897),
+       lE = XE(41531),
+       UE = XE(41565),
+       DE = XE(41578),
+       qE = XE(41582),
+       CE = XE(1412);
+ 
+     function IE(EE) {
+       let {
+         player: mE
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L24-L35` → after: `L186-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L186-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/288.js#L186-L501) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/288.js#L24-L35)

```diff
- 
-     function te(ee, Pe, Ne, qe) {
-       (0, Me.reportClientError)(ee, Pe, Ne, !1, 1 / 0, {
-         context: qe
-       })
-     }
- 
-     function le(ee, Pe, Ne, qe) {
-       (0, Me.reportClientError)(ee, Pe, Ne, !1, ye, {
-         context: qe
-       })
-     }
+   },
+   41578: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       getPlayerAchievementsRequest: () => yE,
+       invalidatePlayerAchievements: () => eE,
+       prefetchPlayerAchievements: () => bE,
+       usePlayerAchievements: () => HE
+     });
+     var uE = XE(86),
+       OE = XE(2246),
+       pE = XE.n(OE),
+       lE = XE(739),
+       UE = XE(756),
+       DE = XE(2433),
+       qE = XE(2032),
+       CE = XE(2266),
+ ... (300 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [289];
+ export const ids = [287, 289];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   38716: (ee, Pe, Ne) => {
+   43940: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/289.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/289.js#L6-L7)

```diff
-       coreDevTools: () => qe,
-       devTools: () => ye
+       GameAchievementsPanel: () => sE,
+       default: () => iE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L9-L50` → after: `L9-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L9-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/289.js#L9-L266) · [Before (L9-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/289.js#L9-L50)

```diff
-     var Me = Ne(1668);
-     const qe = {
-       tools: Ne(38724).e,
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
-     };
- ... (26 more removed lines; see GitHub link above)
+     XE(41524);
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(1362),
+       UE = XE(41542),
+       DE = XE(43962),
+       qE = XE(1530),
+       CE = XE(43949),
+       IE = XE(1607),
+       cE = XE(1991),
+       LE = XE(1897),
+       ME = XE(43976),
+       eE = XE(44002),
+       AE = (XE(44007), XE(4444)),
+       PE = XE(41536),
+ ... (242 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/290.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/290.js#L2)

```diff
- export const ids = [289, 290];
+ export const ids = [287, 290];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   38724: (ee, Pe, Ne) => {
+   44085: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L8` → after: `L6-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L127) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L8)

```diff
-       e: () => Me
-     });
-     const Me = new Set(["chunkBorders"])
+       b: () => eE,
+       d: () => LE
+     });
+     XE(44007);
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(1530),
+       UE = XE(1607),
+       DE = XE(41536),
+       qE = XE(44002),
+       CE = XE(41565),
+       IE = XE(44088),
+       cE = XE(1412);
+ 
+     function LE() {
+ ... (106 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10` → after: `L129-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L129-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/290.js#L129-L212) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/290.js#L10)

```diff
-   38716: (ee, Pe, Ne) => {
+   44011: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => DE,
+       g: () => UE
+     });
+     var uE = XE(4444),
+       OE = XE(1530),
+       pE = XE(41565),
+       lE = XE(1412);
+ 
+     function UE(EE) {
+       return `AchievementDifficulty-${EE}`
+     }
+ 
+     function DE(EE) {
+       let {
+ ... (68 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L12-L19` → after: `L214-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L214-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/290.js#L214-L482) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/290.js#L12-L19)

```diff
-       coreDevTools: () => qe,
-       devTools: () => ye
-     });
-     var Me = Ne(1668);
-     const qe = {
-       tools: Ne(38724).e,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
+       default: () => wE
+     });
+     var uE = XE(86),
+       OE = XE(452),
+       pE = XE(25),
+       lE = XE(1394),
+       UE = XE(1401),
+       DE = XE(43983),
+       qE = XE(2219),
+       CE = XE(43988);
+ 
+     function IE(EE) {
+       switch (EE.kind) {
+         case "unlock":
+           return [EE.event.key];
+         case "moreUnlocks":
+ ... (253 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L21-L30` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/290.js#L484-L486) · [Before (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/290.js#L21-L30)

```diff
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
-     };
+       isClaimable: EE => WE(EE, DE.achievementClientState.getSnapshot()),
+       show: xE
+     });
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L32-L57` → after: `L488-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L488-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/290.js#L488-L785) · [Before (L32-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/290.js#L32-L57)

```diff
-       constructor() {
-         this.host = qe
-       }
-       setHost(ee) {
-         this.host = null !== ee && void 0 !== ee ? ee : qe
-       }
-       supports(ee) {
-         return this.host.tools.has(ee)
-       }
-       downloadScene(ee, Pe) {
-         return this.host.downloadScene(ee, Pe)
-       }
-       setAmbientLightIntensity(ee) {
-         return this.host.setAmbientLightIntensity(ee)
-       }
-       capturePhoto(ee, Pe, Ne) {
- ... (10 more removed lines; see GitHub link above)
+       constructor(EE) {
+         this.options = EE, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+       }
+       attach(EE) {
+         const mE = [EE.onUnlock((EE => {
+           this.push(EE)
+         })), EE.onBackfill((EE => {
+           this.pushBackfill(EE)
+         })), EE.onClaimed((EE => {
+           this.pushClaimed(EE)
+         })), EE.subscribe((() => {
+           !0 === EE.getSnapshot().hidden && this.clear()
+         })), qE.g.addListener((() => {
+           this.scheduleFeed()
+         }))];
+         return () => {
+ ... (282 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L8)

```diff
-   41654: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       isMoreOptionsInFooter: () => Ce,
-       isOnboardingShort: () => fe,
-       showOnboardingPopup: () => Ie
+   39099: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE,
+       h: () => pE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L10-L480` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/291.js#L9) · [Before (L10-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/291.js#L10-L480)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(1535),
-       te = Ne(1642),
-       le = Ne(1834),
-       se = Ne(2991),
-       Qe = Ne(1974),
-       xe = Ne(1658),
-       Re = Ne(1159),
-       Le = Ne(6771),
-       me = Ne(2080),
-       he = Ne(459),
-       ue = Ne(2077),
-       He = Ne(3302),
-       Xe = Ne(1464),
- ... (455 more removed lines; see GitHub link above)
+     var uE = XE(6316);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L483-L616` → after: `L12-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L12-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/291.js#L12-L27) · [Before (L483-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/291.js#L483-L616)

```diff
-       const ee = {
-           finished: !1,
-           signIn: !1
-         },
-         Pe = {
-           press: null
-         };
-       return le.NotificationProvider.showCustomPopup({
-         body: Ne => (0, je.jsx)(ie, {
-           onFinish: Pe => {
-             ee.finished || ((0, Le.k)(), Pe && (0, Le.z)(), ee.finished = !0, ee.signIn = Pe, Ne())
-           },
-           doneRef: Pe
-         }),
-         middleScreenPopupClassName: "OnboardingPopup",
-         disableExitButton: !0,
- ... (118 more removed lines; see GitHub link above)
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const EE = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const mE = new BroadcastChannel(uE.h);
+         mE.postMessage({
+           stored: EE
+         }), mE.close()
+       } catch {
+         return null
+       }
+       return EE
+     }
+ 
+     function pE(EE) {
+       const mE = "object" === typeof EE && null !== EE ? EE.stored : null;
+       return "string" === typeof mE ? mE : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L619-L685` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/291.js#L30) · [Before (L619-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/291.js#L619-L685)

```diff
-   39067: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => te,
-       f: () => Ye
-     });
-     var Me = Ne(2640),
-       qe = Ne(2006);
-     const ye = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
-       }
-       save(ee, Pe) {
-         ee !== this.userContext && this.sendHeld(), this.userContext = ee;
-         for (const [Me, qe] of Pe) this.pending.set(Me, qe);
-         if (null !== this.timer) return;
-         const Ne = this.lastSentAt + 1100 - Date.now();
- ... (51 more removed lines; see GitHub link above)
+   39092: (EE, mE, XE) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L689-L690` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/291.js#L167) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/291.js#L689-L690)

```diff
-       j: () => he,
-       m: () => me
+       h: () => oE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L692-L696` → after: `L169-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L169-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/291.js#L169-L178) · [Before (L692-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/291.js#L692-L696)

```diff
-     var Me = Ne(742),
-       qe = Ne(1609),
-       ye = Ne(1541),
-       Ye = Ne(1464),
-       te = Ne(2393);
+     var uE = XE(769),
+       OE = XE(3007),
+       pE = XE(6308),
+       lE = XE(6316),
+       UE = XE(39099),
+       DE = XE(39092),
+       qE = XE(54818),
+       CE = XE(43861),
+       IE = XE(43848),
+       cE = XE(8105);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L698-L701` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/291.js#L180-L181) · [Before (L698-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/291.js#L698-L701)

```diff
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
+       pack: null,
+       gameSource: null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L703-L729` → after: `L183-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L183-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/291.js#L183-L440) · [Before (L703-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/291.js#L703-L729)

```diff
- 
-     function se(ee) {
-       return le[ee]
-     }
- 
-     function Qe(ee) {
-       return (0, te.d)(ee) ? "outdated" : ee instanceof Me.b ? 429 === ee.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function xe(ee, Pe, Ne) {
-       return (0, Ye.postJsonWithMetricsCookiesAndJsonResponse)(`${ye.clientSideServerUrls.indexUrl}${Pe}`, Ne, {
-         retries: 3
-       }, ee.getMetricsCookies()).catch((ee => (console.error("Bad response from the server when trying to change name:", Pe, ee), {
-         outcome: "failed",
-         failure: Qe(ee)
-       })))
- ... (11 more removed lines; see GitHub link above)
+     class ME {
+       constructor(EE) {
+         this.host = EE, this.ready = void 0, this.state = LE, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       }
+       readyWithin(EE) {
+         return Promise.race([this.ready, new Promise((mE => {
+           setTimeout(mE, EE)
+         }))])
+       }
+       current() {
+         return this.state
+       }
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
+ ... (242 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L732-L735` → after: `L443-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L443-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/291.js#L443-L456) · [Before (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/291.js#L732-L735)

```diff
-       const Pe = await xe(ee, "/index/name/random", {});
-       return Re(Pe) ? Pe : "err" in Pe ? Le(Pe.err) : (ee.setPlayerName(Pe.name), {
-         outcome: "changed",
-         name: Pe.name
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.b;
+       if (null === EE.pack) return null;
+       const {
+         packAssets: uE
+       } = await XE.e(61).then((() => XE(65451)));
+       return uE(EE, mE)
+     }
+ 
+     function JE(EE) {
+       const mE = (0, lE.p)();
+       return null === mE ? () => {} : (mE.onmessage = mE => {
+         EE.readPlayerPack((0, UE.h)(mE.data))
+       }, () => {
+         mE.close()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6)

```diff
-   38758: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => pe
+   39104: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       packDisplayName: () => eE,
+       packModelMessage: () => AE,
+       packModelSummary: () => oE,
+       refusedPackModels: () => PE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L40` → after: `L11-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L11-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/292.js#L11-L39) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L40)

```diff
-     var Me = Ne(64),
-       qe = Ne(38772),
-       ye = Ne(23),
-       Ye = Ne(1535),
-       te = Ne(4620),
-       le = Ne(7303),
-       se = Ne(1979),
-       Qe = Ne(3002),
-       xe = Ne(1982),
-       Re = Ne(4217),
-       Le = Ne(1974),
-       me = Ne(1658),
-       he = Ne(2327),
-       ue = Ne(3005),
-       He = Ne(3036),
-       Xe = Ne(1458),
- ... (17 more removed lines; see GitHub link above)
+     var uE = XE(6243),
+       OE = XE(6247);
+     const pE = "DRACO",
+       lE = 0,
+       UE = 1,
+       DE = 0,
+       qE = 1,
+       CE = 32768;
+ 
+     function IE(EE) {
+       const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
+       let XE = 0;
+       const uE = () => {
+           if (XE >= EE.byteLength) throw new RangeError("past the stream");
+           return EE[XE++]
+         },
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L42-L50` → after: `L41-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L41-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/292.js#L41-L115) · [Before (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/292.js#L42-L50)

```diff
-         Me = await Pe()
-       } catch (Ye) {
-         return console.error("Redeeming a gift card couldn't get a traffic code:", Ye), Ye instanceof Ze.c ? {
-           ok: !1,
-           reason: "verifyHuman"
-         } : {
-           ok: !1,
-           reason: "failed",
-           unsent: !0
+         for (let EE = 0; EE < pE.length; EE++)
+           if (uE() !== pE.charCodeAt(EE)) return null;
+         const mE = uE(),
+           cE = uE(),
+           LE = uE(),
+           ME = uE(),
+           eE = uE() | uE() << 8;
+         if (2 !== mE) return null;
+         0 !== (eE & CE) && function(EE, mE, XE) {
+           const uE = () => {
+               mE(XE())
+             },
+             OE = () => {
+               let XE = 1,
+                 OE = !0;
+               for (; XE > 0;) {
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L53-L106` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/292.js#L118) · [Before (L53-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/292.js#L53-L106)

```diff
-       try {
-         qe = await ee(Se.c, {
-           code: Ne,
-           trafficCode: Me
-         })
-       } catch (Ye) {
-         return Ye instanceof de.b && 435 === Ye.httpCode && Ye.errorMessageForUser === Se.e ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", Ye), {
-           ok: !1,
-           reason: "failed"
-         })
-       }
-       const ye = function(ee) {
-         if ("object" !== typeof ee || null === ee) return null;
- ... (38 more removed lines; see GitHub link above)
+       return null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L108-L112` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/292.js#L120-L121) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/292.js#L108-L112)

```diff
-     var ze = Ne(38753),
-       We = Ne(38770),
-       ke = Ne(1411);
-     const De = 6e4,
-       Je = 5e3;
+     const LE = "has a Draco stream whose counts don't match its accessors",
+       ME = "has a Draco stream too old to decode: export it again";
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L115` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/292.js#L124-L125) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/292.js#L115)

```diff
-       return null === (0, qe.j)(ee) && ee.replace(/[\s-]/g, "").length >= qe.c
+       var mE;
+       return null !== (mE = EE.name) && void 0 !== mE ? mE : EE.fromFolderName || EE.id
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L118-L348` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/292.js#L128-L129) · [Before (L118-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/292.js#L118-L348)

```diff
-     function pe(ee) {
-       let {
-         initialCode: Pe,
-         onSpend: Ne
-       } = ee;
-       const {
-         t: Se
-       } = (0, Ye.D)(), Ze = function() {
-         const ee = (0, ze.e)(),
-           [Pe, Ne] = (0, Me.useState)(!1);
-         return (0, Me.useEffect)((() => {
-           if (null !== ee) return;
-           const Pe = setTimeout((() => {
-             Ne(!0)
-           }), Je);
-           return () => {
- ... (215 more removed lines; see GitHub link above)
+     function AE(EE, mE, XE) {
+       return `Texture pack "${EE}": model "${mE}" was not loaded because it ${XE}. The default model is used instead.`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L351-L374` → after: `L132-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L132-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/292.js#L132-L153) · [Before (L351-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/292.js#L351-L374)

```diff
-     function Ye() {
-       return "on" === ye()
-     }
-   },
-   38770: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => Ye,
-       c: () => qe,
-       e: () => te
-     });
-     var Me = Ne(38763);
- 
-     function qe(ee) {
-       return new Date(ee).toLocaleString(void 0, {
-         dateStyle: "medium",
-         timeStyle: "short"
- ... (8 more removed lines; see GitHub link above)
+     function PE(EE, mE, XE) {
+       let {
+         strictDraco: pE = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const lE = {};
+       for (const [UE, DE] of Object.entries(mE)) {
+         let mE;
+         if (DE.startsWith("data:")) try {
+           const EE = new Uint8Array((0, OE.q)(DE));
+           if (mE = (0, uE.c)(EE), null === mE) {
+             const {
+               json: XE,
+               bin: uE
+             } = (0, OE.s)(EE);
+             mE = cE(XE, uE, pE)
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L378-L445` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/292.js#L157-L161) · [Before (L378-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/292.js#L378-L445)

```diff
-       switch (Pe.reason) {
-         case "notYetRedeemable":
-           return ee("giftCardRedeem:notYetRedeemable", {
-             time: qe(Pe.redeemableAt)
-           });
-         case "verifyHuman":
-           return ee("accountRecovery:verifyHuman");
-         case "tooFast":
-           return ee(Me.e);
-         case "rateLimited":
-         case "dailyLimit":
-           return ee(`giftCardRedeem:${Pe.reason}`, {
-             time: ye(Pe.retryAt)
-           });
-         case "invalid":
-         case "loginRequired":
- ... (52 more removed lines; see GitHub link above)
+       const XE = Object.keys(mE);
+       if (0 === XE.length) return null;
+       if (1 === XE.length) return AE(EE, XE[0], mE[XE[0]]);
+       const uE = XE.map((EE => `"${EE}" ${mE[EE]}`)).join("; ");
+       return `Texture pack "${EE}": ${XE.length} models were not loaded (${uE}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L36` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L5-L7) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L36)

```diff
-   42377: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => ZP
-     });
-     Ne(42381);
-     var Me = Ne(2143),
-       qe = Ne(1535),
-       ye = Ne(7371),
-       Ye = Ne(6189),
-       te = Ne(2028),
-       le = Ne(39005),
-       se = Ne(1623),
-       Qe = (Ne(5020), Ne(64)),
-       xe = Ne(1373),
-       Re = Ne.n(xe),
-       Le = Ne(5032),
- ... (17 more removed lines; see GitHub link above)
+   42333: (EE, mE, XE) => {
+     function uE() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L40-L78` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L11-L12) · [Before (L40-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L40-L78)

```diff
-       let {
-         title: Pe,
-         close: Ne,
-         onContinue: Me
-       } = ee;
-       const {
-         t: ye
-       } = (0, qe.D)(), [Ye, te] = (0, Qe.useState)(!1);
-       return (0, Ve.jsx)(Fe, {
-         close: Ne,
-         children: (0, Ve.jsxs)("div", {
-           className: "GiftCardCheckoutStep",
-           children: [(0, Ve.jsx)(He.b, {
-             children: Pe
-           }), (0, Ve.jsxs)("label", {
-             className: "GiftCardConsent",
- ... (23 more removed lines; see GitHub link above)
+       return EE instanceof Uint8Array && (!uE() || !Buffer.isBuffer(EE))
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L81-L118` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L15) · [Before (L81-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L81-L118)

```diff
-       let {
-         card: Pe,
-         to: Ne,
-         from: Me,
-         message: ye
-       } = ee;
-       const {
-         t: Ye
-       } = (0, qe.D)();
-       return (0, Ve.jsxs)("div", {
-         className: "GiftCardPrintCard",
-         children: [(0, Ve.jsx)("div", {
-           className: "GiftCardPrintCardBrand",
-           children: "bloxd.io"
-         }), "" !== Ne && (0, Ve.jsx)("div", {
-           children: Ye("giftCard:printCardTo", {
- ... (22 more removed lines; see GitHub link above)
+       return EE instanceof ArrayBuffer
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L122-L201` → after: `L19-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L19-L35) · [Before (L122-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L122-L201)

```diff
-       var Pe;
-       let {
-         cards: Ne
-       } = ee;
-       const {
-         t: Me
-       } = (0, qe.D)(), [ye, Ye] = (0, Qe.useState)(Ne[0].code), [te, le] = (0, Qe.useState)(""), [se, xe] = (0, Qe.useState)(""), [Re, Le] = (0, Qe.useState)(""), me = null !== (Pe = Ne.find((ee => ee.code === ye))) && void 0 !== Pe ? Pe : Ne[0];
-       (0, We.c)(Je, !0);
-       const ue = ee => `${Me("giftCard:codeGems",{gems:ee.gems.toLocaleString()})} \xb7 ${(0,Ze.f)(ee.code)}`,
-         He = {
-           card: me,
-           to: te,
-           from: se,
-           message: Re
-         };
-       return (0, Ve.jsxs)("div", {
- ... (64 more removed lines; see GitHub link above)
+       return !!uE() && Buffer.isBuffer(EE)
+     }
+     var UE = XE(42337).e,
+       DE = XE(42342).e,
+       qE = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     mE.b = function(EE) {
+       if (!OE(EE) && !pE(EE) && !lE(EE)) throw new TypeError(qE);
+       var mE = !1,
+         XE = !1;
+       OE(EE) ? mE = !0 : pE(EE) && (XE = !0, EE = new Uint8Array(EE));
+       var uE, UE, CE, IE = new DE(EE),
+         cE = IE.maxCompressedLength();
+       if (mE ? (uE = new Uint8Array(cE), CE = IE.compressToBuffer(uE)) : XE ? (uE = new ArrayBuffer(cE), UE = new Uint8Array(uE), CE = IE.compressToBuffer(UE)) : (uE = Buffer.alloc(cE), CE = IE.compressToBuffer(uE)), !uE.slice) {
+         var LE = new Uint8Array(Array.prototype.slice.call(uE, 0, CE));
+         if (mE) return LE;
+         if (XE) return LE.buffer;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L205-L230` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L43-L44) · [Before (L205-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L205-L230)

```diff
-     function ge(ee) {
-       let {
-         card: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, qe.D)(), Me = Pe.gems.toLocaleString();
-       return (0, Ve.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, Ve.jsx)("span", {
-           className: "SmallTextBold",
-           children: Ne("giftCard:codeGems", {
-             gems: Me
-           })
-         }), "active" === Pe.status ? (0, Ve.jsx)(je.b, {
-           text: (0, Ze.f)(Pe.code)
- ... (10 more removed lines; see GitHub link above)
+     function uE(EE, mE) {
+       return 506832829 * EE >>> mE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L233-L341` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L47-L48) · [Before (L233-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L233-L341)

```diff
-     function Ge(ee) {
-       let {
-         intentIds: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, qe.D)(), [Me, ye] = (0, Qe.useState)(null), [Ye, te] = (0, Qe.useState)(!1), [le, se] = (0, Qe.useState)(!0), [xe, Re] = (0, Qe.useState)(0), [Le, ue] = (0, Qe.useState)(Pe);
-       Le !== Pe && (ue(Pe), Re(0)), (0, Qe.useEffect)((() => {
-         let ee, Ne = !1;
-         se(!0);
-         const Me = Pe => {
-           se(!1);
-           const Ne = Te[xe];
-           Pe || void 0 === Ne || (ee = setTimeout((() => {
-             Re(xe + 1)
-           }), Ne))
- ... (93 more removed lines; see GitHub link above)
+     function OE(EE, mE) {
+       return EE[mE] + (EE[mE + 1] << 8) + (EE[mE + 2] << 16) + (EE[mE + 3] << 24)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L345-L352` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L52) · [Before (L345-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L345-L352)

```diff
-       var Me;
-       return {
-         definition: ee,
-         tier: null !== (Me = ae.get(ee.sku)) && void 0 !== Me ? Me : 0,
-         bonusPercent: (0, Ce.e)(ee.usdPrice, ee.gems),
-         package: Pe,
-         price: Ne
-       }
+       return EE[mE] === EE[XE] && EE[mE + 1] === EE[XE + 1] && EE[mE + 2] === EE[XE + 2] && EE[mE + 3] === EE[XE + 3]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L362-L372` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L55-L61) · [Before (L362-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L362-L372)

```diff
-     function yP(ee, Pe) {
-       const Ne = qP[ee];
-       return (Math.floor(Pe / Ne) + 1) * Ne
-     }
-     var YP = Ne(4811),
-       tP = Ne(4765),
-       lP = Ne(4830),
-       sP = Ne(29),
-       QP = Ne(1590);
-     const xP = 6e5;
-     let RP = !1;
+     function lE(EE, mE, XE, uE, OE) {
+       return XE <= 60 ? (uE[OE] = XE - 1 << 2, OE += 1) : XE < 256 ? (uE[OE] = 240, uE[OE + 1] = XE - 1, OE += 2) : (uE[OE] = 244, uE[OE + 1] = XE - 1 & 255, uE[OE + 2] = XE - 1 >>> 8, OE += 3),
+         function(EE, mE, XE, uE, OE) {
+           var pE;
+           for (pE = 0; pE < OE; pE++) XE[uE + pE] = EE[mE + pE]
+         }(EE, mE, uE, OE, XE), OE + XE
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L374-L381` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L63-L64) · [Before (L374-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L374-L381)

```diff
-     function LP(ee) {
-       return {
-         kind: "info",
-         key: "giftCard:paymentUnconfirmed",
-         values: {
-           reference: ee
-         }
-       }
+     function UE(EE, mE, XE, uE) {
+       return uE < 12 && XE < 2048 ? (EE[mE] = 1 + (uE - 4 << 2) + (XE >>> 8 << 5), EE[mE + 1] = 255 & XE, mE + 2) : (EE[mE] = 2 + (uE - 1 << 2), EE[mE + 1] = 255 & XE, EE[mE + 2] = XE >>> 8, mE + 3)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L384-L391` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L67-L70) · [Before (L384-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L384-L391)

```diff
-     function mP() {
-       const ee = (0, lP.b)(),
-         [Pe, Ne] = (0, Qe.useState)(null),
-         [Me, qe] = (0, Qe.useState)([]),
-         [ye, Ye] = (0, Qe.useState)((() => RP)),
-         [te] = (0, Qe.useState)((() => new YP.c(Ie.getBillingClient, Ie.addPurchaseRecordOrTimerListener))),
-         le = (0, Qe.useRef)(new Set),
-         se = (0, Qe.useRef)(!1);
+     function DE(EE, mE, XE, uE) {
+       for (; uE >= 68;) mE = UE(EE, mE, XE, 64), uE -= 64;
+       return uE > 64 && (mE = UE(EE, mE, XE, 60), uE -= 60), UE(EE, mE, XE, uE)
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L393-L470` → after: `L72-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L72-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L72-L87) · [Before (L393-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L393-L470)

```diff
-       function xe(ee) {
-         qe((Pe => Pe.includes(ee) ? Pe : [...Pe, ee]))
-       }(0, Qe.useEffect)((() => {
-         se.current = !0;
-         const ee = te.listen(),
-           Pe = le.current;
-         return () => {
-           se.current = !1, ee();
-           for (const ee of Pe) clearTimeout(ee);
-           Pe.clear()
-         }
-       }), [te]);
-       const Re = void 0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.pendingIntentId);
-       return {
-         buyHeld: ee || Re,
-         notice: Pe,
- ... (62 more removed lines; see GitHub link above)
+     function qE(EE, mE, UE, qE, CE) {
+       for (var IE = 1; 1 << IE <= UE && IE <= 14;) IE += 1;
+       var cE = 32 - (IE -= 1);
+       "undefined" === typeof XE[IE] && (XE[IE] = new Uint16Array(1 << IE));
+       var LE, ME = XE[IE];
+       for (LE = 0; LE < ME.length; LE++) ME[LE] = 0;
+       var eE, AE, PE, oE, JE, TE, yE, bE, HE, hE, jE = mE + UE,
+         zE = mE,
+         QE = mE,
+         SE = !0;
+       if (UE >= 15)
+         for (eE = jE - 15, PE = uE(OE(EE, mE += 1), cE); SE;) {
+           TE = 32, oE = mE;
+           do {
+             if (AE = PE, yE = TE >>> 5, TE += 1, oE = (mE = oE) + yE, mE > eE) {
+               SE = !1;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L473-L493` → after: `L90-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L90-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L90-L97) · [Before (L473-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L473-L493)

```diff
-             case "failed": {
-               if (Me.errorKey === NP.f.giftCardWaiverRequired) return RP = !0, Ye(!0), Ne(null), !0;
-               const ee = function(ee) {
-                 const Pe = (0, NP.e)(ee);
-                 if (void 0 === Pe) return null;
-                 const {
-                   window: Ne,
-                   openCheckouts: Me
-                 } = Pe;
-                 return Me ? {
-                   kind: "error",
-                   key: "giftCard:capOpenCheckouts"
-                 } : {
-                   kind: "error",
-                   key: "giftCard:capReached",
-                   values: {
- ... (5 more removed lines; see GitHub link above)
+             PE = uE(OE(EE, oE), cE), JE = zE + ME[AE], ME[AE] = mE - zE
+           } while (!pE(EE, mE, JE));
+           if (!SE) break;
+           CE = lE(EE, QE, mE - QE, qE, CE);
+           do {
+             for (bE = mE, HE = 4; mE + HE < jE && EE[mE + HE] === EE[JE + HE];) HE += 1;
+             if (mE += HE, CE = DE(qE, CE, bE - JE, HE), QE = mE, mE >= eE) {
+               SE = !1;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L496-L497` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L100-L103) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L496-L497)

```diff
-           }
-           return !1
+             ME[uE(OE(EE, mE - 1), cE)] = mE - 1 - zE, JE = zE + ME[hE = uE(OE(EE, mE), cE)], ME[hE] = mE - zE
+           } while (pE(EE, mE, JE));
+           if (!SE) break;
+           PE = uE(OE(EE, mE += 1), cE)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L499` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L105) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L499)

```diff
-       }
+       return QE < jE && (CE = lE(EE, QE, jE - QE, qE, CE)), CE
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L503-L736` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L109) · [Before (L503-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L503-L736)

```diff
-       const Pe = Math.max(1, ee);
-       return {
-         "--gift-card-columns": Pe,
-         "--gift-card-phone-columns": 4 === Pe ? 2 : Pe
-       }
-     }
- 
-     function uP() {
-       const {
-         t: ee
-       } = (0, qe.D)(), {
-         onSale: Pe,
-         cards: Ne,
-         waiverRequired: Me
-       } = function() {
-         var ee, Pe;
- ... (218 more removed lines; see GitHub link above)
+       this.array = EE
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L739-L754` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L128-L129) · [Before (L739-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L739-L754)

```diff
-   39007: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => se,
-       d: () => Qe
-     });
-     const Me = Ne.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
-       qe = Ne.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
-       ye = Ne.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
-       Ye = Ne.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
-       te = Ne.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
-       le = new Map([
-         [2100, Me],
-         [5250, ye],
-         [11e3, Ye],
-         [22e3, te]
-       ]);
+   42337: (EE, mE) => {
+     var XE = [0, 255, 65535, 16777215, 4294967295];
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L756-L757` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L131-L133) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L756-L757)

```diff
-     function se(ee) {
-       return le.get(ee)
+     function uE(EE, mE, XE, uE, OE) {
+       var pE;
+       for (pE = 0; pE < OE; pE++) XE[uE + pE] = EE[mE + pE]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L769-L773` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L136-L138) · [Before (L769-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L769-L773)

```diff
-     function qe(ee) {
-       return new Date(ee).toLocaleString(void 0, {
-         dateStyle: "medium",
-         timeStyle: "short"
-       })
+     function OE(EE, mE, XE, uE) {
+       var OE;
+       for (OE = 0; OE < uE; OE++) EE[mE + OE] = EE[mE - XE + OE]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L777-L780` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L142) · [Before (L777-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L777-L780)

```diff
-       const Pe = new Date(ee);
-       return Pe.toDateString() === (new Date).toDateString() ? Pe.toLocaleTimeString(void 0, {
-         timeStyle: "short"
-       }) : qe(ee)
+       this.array = EE, this.pos = 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L782-L803` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L144-L148) · [Before (L782-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L782-L803)

```diff
- 
-     function Ye(ee, Pe) {
-       switch (Pe.reason) {
-         case "notYetRedeemable":
-           return ee("giftCardRedeem:notYetRedeemable", {
-             time: qe(Pe.redeemableAt)
-           });
-         case "verifyHuman":
-           return ee("accountRecovery:verifyHuman");
-         case "tooFast":
-           return ee(Me.e);
-         case "rateLimited":
-         case "dailyLimit":
-           return ee(`giftCardRedeem:${Pe.reason}`, {
-             time: ye(Pe.retryAt)
-           });
- ... (6 more removed lines; see GitHub link above)
+     pE.prototype.readUncompressedLength = function() {
+       for (var EE, mE, XE = 0, uE = 0; uE < 32 && this.pos < this.array.length;) {
+         if (EE = this.array[this.pos], this.pos += 1, (mE = 127 & EE) << uE >>> uE !== mE) return -1;
+         if (XE |= mE << uE, EE < 128) return XE;
+         uE += 7
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L805-L809` → after: `L150-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L150-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L150-L176) · [Before (L805-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L805-L809)

```diff
-     }
- 
-     function te(ee) {
-       return "invalid" === ee.reason || "notYetRedeemable" === ee.reason
-     }
+       return -1
+     }, pE.prototype.uncompressToBuffer = function(EE) {
+       for (var mE, pE, lE, UE, DE = this.array, qE = DE.length, CE = this.pos, IE = 0; CE < DE.length;)
+         if (mE = DE[CE], CE += 1, 0 === (3 & mE)) {
+           if ((pE = 1 + (mE >>> 2)) > 60) {
+             if (CE + 3 >= qE) return !1;
+             lE = pE - 60, pE = 1 + ((pE = DE[CE] + (DE[CE + 1] << 8) + (DE[CE + 2] << 16) + (DE[CE + 3] << 24)) & XE[lE]), CE += lE
+           }
+           if (CE + pE > qE) return !1;
+           uE(DE, CE, EE, IE, pE), CE += pE, IE += pE
+         } else {
+           switch (3 & mE) {
+             case 1:
+               pE = 4 + (mE >>> 2 & 7), UE = DE[CE] + (mE >>> 5 << 8), CE += 1;
+               break;
+             case 2:
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L811-L827` → after: `L178-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L178-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L178-L199) · [Before (L811-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L811-L827)

```diff
-   39005: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => qe
-     });
-     var Me = Ne(1411);
- 
-     function qe(ee) {
-       let {
-         title: Pe
-       } = ee;
-       return (0, Me.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, Me.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: Pe
-         })
- ... (1 more removed lines; see GitHub link above)
+   41081: EE => {
+     EE.exports = function(EE, mE, XE, uE) {
+       var OE = self || window;
+       try {
+         try {
+           var pE;
+           try {
+             pE = new OE.Blob([EE])
+           } catch (qE) {
+             (pE = new(OE.BlobBuilder || OE.WebKitBlobBuilder || OE.MozBlobBuilder || OE.MSBlobBuilder)).append(EE), pE = pE.getBlob()
+           }
+           var lE = OE.URL || OE.webkitURL,
+             UE = lE.createObjectURL(pE),
+             DE = new OE[mE](UE, XE);
+           return lE.revokeObjectURL(UE), DE
+         } catch (qE) {
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L830` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L202) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L830)

```diff
-   38783: (ee, Pe, Ne) => {
+   42486: (EE, mE, XE) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L832` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L204-L209) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L832)

```diff
-       b: () => le
+       e: () => pE,
+       i: () => OE,
+       m: () => qE,
+       o: () => LE,
+       p: () => lE,
+       s: () => ME
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L834-L869` → after: `L211-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L211-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L211-L302) · [Before (L834-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L834-L869)

```diff
-     var Me = Ne(5398),
-       qe = Ne(1535),
-       ye = Ne(5437),
-       Ye = Ne(1974),
-       te = Ne(1411);
- 
-     function le(ee) {
-       let {
-         text: Pe,
-         shareLabel: Ne
-       } = ee;
-       const {
-         t: le
-       } = (0, qe.D)(), [se, Qe] = (0, ye.k)(), xe = void 0 !== Ne && (0, ye.f)();
-       return (0, te.jsxs)("div", {
-         className: "CopyTextRow",
- ... (20 more removed lines; see GitHub link above)
+     var uE = XE(42492);
+     const OE = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       pE = [-1, 1, 2, 3, 4, 5, 6, 8],
+       lE = EE => {
+         if (!EE || EE.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const mE = new uE.c(EE),
+           XE = UE(mE),
+           {
+             frequencyIndex: OE,
+             sampleRate: lE
+           } = DE(mE),
+           qE = mE.readBits(4);
+         let CE = null;
+         qE >= 1 && qE <= 7 && (CE = pE[qE]);
+         let IE = XE,
+           cE = !1,
+ ... (76 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L871` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L304) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L871)

```diff
-   39101: (ee, Pe, Ne) => {
+   42492: (EE, mE, XE) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L875-L882` → after: `L308-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L308-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L308-L334) · [Before (L875-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L875-L882)

```diff
-     var Me = Ne(64);
- 
-     function qe(ee, Pe) {
-       (0, Me.useLayoutEffect)((() => {
-         if (!Pe) return;
-         const Ne = document.documentElement.classList;
-         return Ne.add(ee), () => {
-           Ne.remove(ee)
+     class uE {
+       constructor(EE) {
+         this.bytes = EE, this.pos = 0
+       }
+       seekToByte(EE) {
+         this.pos = 8 * EE
+       }
+       readBit() {
+         const EE = Math.floor(this.pos / 8),
+           mE = this.bytes[EE] ?? 0,
+           XE = 7 - (7 & this.pos),
+           uE = (mE & 1 << XE) >> XE;
+         return this.pos++, uE
+       }
+       readBits(EE) {
+         if (1 === EE) return this.readBit();
+ ... (11 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L884` → after: `L336-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L336-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L336-L359) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L884)

```diff
-       }), [ee, Pe])
+         this.pos = XE
+       }
+       copyBits(EE, mE) {
+         let XE = 0;
+         for (; XE < EE - 7; XE += 8) this.writeBits(8, mE.readBits(8));
+         const uE = EE - XE;
+         uE > 0 && this.writeBits(uE, mE.readBits(uE))
+       }
+       readAlignedByte() {
+         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
+         const EE = this.pos / 8,
+           mE = this.bytes[EE] ?? 0;
+         return this.pos += 8, mE
+       }
+       skipBits(EE) {
+         this.pos += EE
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L887` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L362) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L887)

```diff
-   38763: (ee, Pe, Ne) => {
+   42509: (EE, mE, XE) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L889-L893` → after: `L364-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L364-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L364-L392) · [Before (L889-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L889-L893)

```diff
-       b: () => qe,
-       c: () => Me,
-       e: () => ye,
-       i: () => te,
-       k: () => Ye
+       d: () => tE,
+       h: () => DE,
+       l: () => Em,
+       m: () => ZE,
+       o: () => qE,
+       r: () => vE,
+       t: () => Mm,
+       v: () => PE,
+       z: () => oE,
+       C: () => dE,
+       D: () => yE,
+       E: () => WE,
+       G: () => rE,
+       L: () => GE,
+       J: () => JE,
+       N: () => QE,
+ ... (13 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L895-L901` → after: `L394-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L394-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L394-L1137) · [Before (L895-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L895-L901)

```diff
-     const Me = "/index/gift-cards/redeem",
-       qe = "/index/gift-cards/purchased",
-       ye = "giftCardRedeem:tooFast";
- 
-     function Ye(ee) {
-       return "notRequired" !== (null === ee || void 0 === ee ? void 0 : ee.cancellationWaiver)
-     }
+     var uE = XE(42501),
+       OE = XE(42473),
+       pE = XE(42517);
+     const lE = [48e3, 44100, 32e3],
+       UE = [24e3, 22050, 16e3];
+     var DE, qE, CE = XE(42492),
+       IE = XE(42523);
+     ! function(EE) {
+       EE[EE.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", EE[EE.SLICE_DPA = 2] = "SLICE_DPA", EE[EE.SLICE_DPB = 3] = "SLICE_DPB", EE[EE.SLICE_DPC = 4] = "SLICE_DPC", EE[EE.IDR = 5] = "IDR", EE[EE.SEI = 6] = "SEI", EE[EE.SPS = 7] = "SPS", EE[EE.PPS = 8] = "PPS", EE[EE.AUD = 9] = "AUD", EE … [truncated]
+     }(DE || (DE = {})),
+     function(EE) {
+       EE[EE.RASL_N = 8] = "RASL_N", EE[EE.RASL_R = 9] = "RASL_R", EE[EE.BLA_W_LP = 16] = "BLA_W_LP", EE[EE.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", EE[EE.VPS_NUT = 32] = "VPS_NUT", EE[EE.SPS_NUT = 33] = "SPS_NUT", EE[EE.PPS_NUT = 34] = "PPS_NUT", EE[EE.AUD_NUT = 35] = "AUD_NUT",  … [truncated]
+     }(qE || (qE = {}));
+     const cE = function*(EE) {
+         let mE = 0,
+           XE = -1;
+ ... (728 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L903` → after: `L1139-L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1139-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L1139-L6693) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L903)

```diff
-       cancellationWaiver: "1"
+         1: {
+           colourPrimaries: 5,
+           transferCharacteristics: 6,
+           matrixCoefficients: 5
+         },
+         2: {
+           colourPrimaries: 1,
+           transferCharacteristics: 1,
+           matrixCoefficients: 1
+         },
+         3: {
+           colourPrimaries: 6,
+           transferCharacteristics: 6,
+           matrixCoefficients: 6
+         },
+         4: {
+ ... (5539 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L906` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L6696) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L906)

```diff
-   38772: (ee, Pe, Ne) => {
+   42569: (EE, mE, XE) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L908-L910` → after: `L6698-L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L6698-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L6698-L6702) · [Before (L908-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L908-L910)

```diff
-       c: () => qe,
-       f: () => te,
-       j: () => Ye
+       d: () => RE,
+       g: () => LE,
+       h: () => FE,
+       i: () => xE,
+       k: () => yE
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L912-L918` → after: `L6704-L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L6704-L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L6704-L7313) · [Before (L912-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L912-L918)

```diff
-     const Me = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
-       qe = 16,
-       ye = 4;
- 
-     function Ye(ee) {
-       const Pe = ee.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
-       if (Pe.length !== qe) return null;
+     var uE = XE(42473),
+       OE = XE(42517),
+       pE = function(EE, mE, XE) {
+         if (null !== mE && void 0 !== mE) {
+           if ("object" !== typeof mE && "function" !== typeof mE) throw new TypeError("Object expected.");
+           var uE, OE;
+           if (XE) {
+             if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
+             uE = mE[Symbol.asyncDispose]
+           }
+           if (void 0 === uE) {
+             if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
+             uE = mE[Symbol.dispose], XE && (OE = uE)
+           }
+           if ("function" !== typeof uE) throw new TypeError("Object not disposable.");
+           OE && (uE = function() {
+ ... (594 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L920-L921` → after: `L7315-L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7315-L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L7315-L7362) · [Before (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L920-L921)

```diff
-         if (!Me.includes(Ne)) return null;
-       return Pe
+         if (uE.canvas.width === EE && uE.canvas.height === mE) return uE.age = AE++, {
+           canvas: uE.canvas,
+           context: uE.context,
+           isNew: !1
+         };
+       let XE;
+       if ("undefined" !== typeof OffscreenCanvas) XE = new OffscreenCanvas(EE, mE);
+       else {
+         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
+         XE = document.createElement("canvas"), XE.width = EE, XE.height = mE
+       }
+       const OE = XE.getContext("2d", {
+         alpha: !0,
+         willReadFrequently: !1
+       });
+       if (!OE) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
+ ... (32 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L923-L927` → after: `L7364-L8203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7364-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L7364-L8203) · [Before (L923-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L923-L927)

```diff
- 
-     function te(ee) {
-       const Pe = [];
-       for (let Ne = 0; Ne < ee.length; Ne += ye) Pe.push(ee.slice(Ne, Ne + ye));
-       return Pe.join("-")
+     const JE = EE => "undefined" !== typeof VideoFrame && EE instanceof VideoFrame,
+       TE = (EE, mE, XE) => {
+         const OE = Math.min(EE.left, mE),
+           pE = Math.min(EE.top, XE),
+           lE = Math.min(EE.width, mE - OE),
+           UE = Math.min(EE.height, XE - pE);
+         return (0, uE.R)(lE >= 0), (0, uE.R)(UE >= 0), {
+           left: OE,
+           top: pE,
+           width: lE,
+           height: UE
+         }
+       },
+       yE = (EE, mE) => {
+         if (!EE || "object" !== typeof EE) throw new TypeError(mE + "crop, when provided, must be an object.");
+         if (!Number.isInteger(EE.left) || EE.left < 0) throw new TypeError(mE + "crop.left must be a non-negative integer.");
+ ... (824 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L930` → after: `L8248-L8305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L8248-L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/293.js#L8248-L8305) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/293.js#L930)

```diff
-   42381: () => {}
+   42536: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => OE
+     });
+     var uE = XE(42473);
+     class OE {
+       constructor(EE, mE) {
+         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, EE._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
+         this.target = EE, EE._setMonotonicity(mE), EE._writerAcquired = !0
+       }
+       start() {
+         (0, uE.R)(!this.started), this.target._start(), this.started = !0
+       }
+       write(EE) {
+         (0, uE.R)(this.started && !this.finalized), this.maybeTrackWrites(EE), this.target._write(EE, this.pos), this.pos += EE.byteLength
+       }
+ ... (42 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L16)

```diff
-   38817: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => mP,
-       g: () => wP,
-       j: () => NN,
-       l: () => PN,
-       n: () => qN,
-       o: () => vP,
-       s: () => nP,
-       u: () => UP,
-       v: () => TP,
-       w: () => MN,
-       A: () => EP
+   44125: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => pE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L18-L434` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/294.js#L8-L9) · [Before (L18-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/294.js#L18-L434)

```diff
-     var Me = Ne(961),
-       qe = Ne(23),
-       ye = Ne(99),
-       Ye = Ne(2197),
-       te = Ne(6973),
-       le = Ne(5919),
-       se = Ne(5924),
-       Qe = Ne(6051),
-       xe = Ne(6042),
-       Re = Ne(6063),
-       Le = Ne(6070),
-       me = Ne(6073),
-       he = Ne(37);
-     const {
-       windows: ue,
-       target: He,
- ... (401 more removed lines; see GitHub link above)
+     var uE = XE(41081),
+       OE = XE.n(uE);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L437-L486` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/294.js#L12) · [Before (L437-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/294.js#L437-L486)

```diff
-       return tP().share
-     }
- 
-     function sP() {
-       return tP().byUrl ? eP : be
-     }
- 
-     function QP() {
-       const ee = he.k.getItem(sP());
-       return "object" !== typeof ee || null === ee || "string" !== typeof ee.gpu ? null : ee
-     }
- 
-     function xP(ee) {
-       return {
-         untilEpochMs: Date.now() + (ee.untilMs - performance.now()),
-         backoffMs: ee.backoffMs,
- ... (34 more removed lines; see GitHub link above)
+       return OE()('/*! For license information please see replayMoments.worker.6f8e37d3.worker.js.LICENSE.txt */\n(()=>{var EE={10:(EE,mE,XE)=>{var uE=XE(14),OE=XE(32);EE.exports={Protocol:uE.Service,assemble:uE.assembleProtocol},OE.copyOwnProperties(uE,EE.exports)},14:(EE,mE,XE) … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L488-L585` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/294.js#L14-L19) · [Before (L488-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/294.js#L488-L585)

```diff
-     let dP = null,
-       VP = 0;
- 
-     function FP() {
-       if (null === dP || VP !== MP()) {
-         var ee;
-         VP = MP();
-         const Pe = Number(null !== (ee = new URLSearchParams(window.location.search).get(NP)) && void 0 !== ee ? ee : ""),
-           Ne = yP();
-         if (Pe > 0 && Pe <= 1) dP = (0, le.F)(Ne, Ne[0] / Pe);
-         else {
-           const ee = QP(),
-             Pe = SP(Ne, MP()),
-             Me = !(0, Oe.o)() && hP(null === ee || void 0 === ee ? void 0 : ee.heldAt) && (null === ee || void 0 === ee ? void 0 : ee.heldTarget) === MP() ? null === ee || void 0 === ee ? void 0 : ee.heldN : void 0;
-           dP = "number" === typeof Me ? Math.min(Pe, (0, le.F)(Ne, Me)) : Pe
-         }
- ... (82 more removed lines; see GitHub link above)
+   },
+   41081: EE => {
+     EE.exports = function(EE, mE, XE, uE) {
+       var OE = self || window;
+       try {
+         try {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L587-L712` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/294.js#L21-L24) · [Before (L587-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/294.js#L587-L712)

```diff
-           null === (ee = KP) || void 0 === ee || ee.hidden()
-         } catch (Pe) {
-           MN(), console.error("The quality steps stopped", Pe)
-         }
-       }))
-     }
-     let oP = 0,
-       gP = !0,
-       GP = !0;
- 
-     function rP(ee) {
-       GP && OP(ee)
-     }
- 
-     function BP() {
-       var ee;
- ... (110 more removed lines; see GitHub link above)
+           try {
+             pE = new OE.Blob([EE])
+           } catch (qE) {
+             (pE = new(OE.BlobBuilder || OE.WebKitBlobBuilder || OE.MozBlobBuilder || OE.MSBlobBuilder)).append(EE), pE = pE.getBlob()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L714-L719` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/294.js#L26-L29) · [Before (L714-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/294.js#L714-L719)

```diff
-           this.last = Me
-         }))
-       }
-       guarded(ee) {
-         try {
-           ee()
+           var lE = OE.URL || OE.webkitURL,
+             UE = lE.createObjectURL(pE),
+             DE = new OE[mE](UE, XE);
+           return lE.revokeObjectURL(UE), DE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L721` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/294.js#L31) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/294.js#L721)

```diff
-           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", Pe)
+           return new OE[mE]("data:application/javascript,".concat(encodeURIComponent(EE)), XE)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L778-L787` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/294.js#L34-L35) · [Before (L778-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/294.js#L778-L787)

```diff
-         console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", Pe)
-       }
-     }), (() => {
-       var ee;
-       const Pe = (0, le.R)(qe.d.get("clientEscMenuOptions").pixelScale);
-       return {
-         n: null !== (ee = vP()) && void 0 !== ee ? ee : pP(),
-         target: MP(),
-         pixelScale: Pe,
-         auto: HP()
+         if (!uE) throw Error("Inline worker is not supported");
+         return new OE[mE](uE, XE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L4)

```diff
-   41318: (ee, Pe, Ne) => {
+   43914: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L7)

```diff
-       d: () => qe
+       g: () => lE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L319` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L10) · [Before (L9-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L319)

```diff
-     const Me = "renderer",
-       qe = "bloxdRenderer"
-   },
-   41311: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => LN,
-       d: () => uP,
-       h: () => tP,
-       i: () => HN,
-       j: () => jP,
-       n: () => UP,
-       p: () => nP,
-       r: () => tN,
-       s: () => FP,
-       u: () => VP,
-       x: () => xN,
- ... (295 more removed lines; see GitHub link above)
+     var uE = XE(2642);
+     let OE = !1;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L322-L331` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L13) · [Before (L322-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L322-L331)

```diff
-       try {
-         return new URLSearchParams(window.location.search).has(ce)
-       } catch {
-         return !1
-       }
-     }
-     async function be(ee, Pe) {
-       const Ne = navigator.gpu,
-         Me = void 0 === Ne ? "error" : await Oe(Ne, Pe);
-       return ee && (0, Ke.y)(Me, Pe), console.info(`Old Intel draw check: ${Me}.`), Me
+       OE = !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L338-L339` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L16-L17) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L338-L339)

```diff
-     function qP(ee) {
-       return ee.includes("Web page caused context loss and was blocked")
+     function lE() {
+       OE && (OE = !1, (0, uE.d)())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L358-L407` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L34-L37) · [Before (L358-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L358-L407)

```diff
-       let Pe;
-       try {
-         Pe = ee.getContext("webgl", {
-           powerPreference: ze.c
-         })
-       } catch {
-         Pe = null
-       }
-       if (null === Pe) return null;
-       let Ne = null;
-       try {
-         const ee = Pe.getParameter(Pe.MAX_TEXTURE_SIZE);
-         Ne = "number" === typeof ee && ee > 0 ? ee : null
-       } catch {
-         Ne = null
-       }
- ... (34 more removed lines; see GitHub link above)
+       if (uE === EE) return !1;
+       uE = EE;
+       for (const mE of OE) mE();
+       return !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L411` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L41) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L411)

```diff
-       return RP.has(ee)
+       OE.push(EE)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L413-L430` → after: `L43-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L43-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L43-L97) · [Before (L413-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L413-L430)

```diff
- 
-     function FP(ee, Pe, Ne) {
-       if ("android_qualcomm" === ee && Pe === QP && "mobileAndroid" === Ne) return "adreno6_webgl2";
-       if (!tP.has(ee)) return null;
-       if ("android_arm" === ee && Pe === sP) return "bifrost_webgl2";
-       if ("chromeos_intel" === ee) return "cros_intel_webgl2";
-       const Me = "windows_intel_low" === ee ? xP.get(Pe) : void 0;
-       return void 0 !== Me ? Me : "android_arm" === ee && Pe === lP && "mobileAndroid" !== Ne ? "webgpu_default" : "webgl_default"
-     }
- 
-     function SP(ee) {
-       return DP((() => {
-         var Pe, Ne, Me, qe;
-         const te = null !== (Pe = null === (Ne = ee.info) || void 0 === Ne ? void 0 : Ne.vendor) && void 0 !== Pe ? Pe : "";
-         return "windows" === (0, Le.getOperatingSystem)() && "" !== te && "intel" !== (0, Le.normaliseGpuVendor)(te) ? null : ((0, Le.seedGpuVendor)(te), (0, Se.k)() ? "webgl_default" : FP((0, ye.i)(), function(ee, Pe, Ne) {
-           return Ne !== sP || "" !== ee && !(0, Ye.o)(ee, sP) ? (0, Ye.h)(ee, Pe) : sP
- ... (2 more removed lines; see GitHub link above)
+   },
+   43906: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE,
+       h: () => pE,
+       k: () => UE
+     });
+     var uE = XE(43524),
+       OE = XE(41428);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+       glRangeBinds: !0,
+       glAttributes: !0,
+       glUniforms: !0,
+ ... (39 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L434-L451` → after: `L101-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L101-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L101-L112) · [Before (L434-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L434-L451)

```diff
-       return DP((() => {
-         var Pe;
-         const Ne = function(ee, Pe, Ne) {
-           const Me = Pe.architecture.toLowerCase(),
-             qe = ee => "" === Me || ee.includes(Me);
-           if ("windows" !== ee || "amd" !== (0, Le.normaliseGpuVendor)(Pe.vendor) || ![...uP.values()].some(qe)) return !1;
-           const Ye = Ne(),
-             te = null === Ye ? void 0 : (0, ye.m)(Ye.renderer),
-             le = void 0 === te ? void 0 : uP.get(te);
-           return void 0 !== le && qe(le)
-         }(null !== (Pe = (0, Le.pageOperatingSystem)()) && void 0 !== Pe ? Pe : "other", ee, (() => {
-           var ee;
-           return null !== (ee = (0, ze.n)()) && void 0 !== ee ? ee : (0, ze.z)()
-         }));
-         if (!Ne) return null;
-         const qe = me.e.vega_igpu_webgpu_v1;
- ... (2 more removed lines; see GitHub link above)
+       const {
+         terrainOpaque: mE,
+         terrainTransparent: XE,
+         earthSky: uE,
+         skyMeshes: OE,
+         regular: pE,
+         thin: lE,
+         line: UE,
+         text: DE,
+         particles: qE
+       } = EE;
+       return mE + XE + uE + OE + pE + lE + UE + DE + qE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L455-L554` → after: `L116-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L116-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L116-L148) · [Before (L455-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L455-L554)

```diff
-       var ee;
-       return {
-         gpu: null !== (ee = navigator.gpu) && void 0 !== ee ? ee : null,
-         webgl2: we.e,
-         webgl1: () => function(ee) {
-           let Pe, Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : De.e;
-           try {
-             Pe = ee.getContext("webgl")
-           } catch {
-             Pe = null
-           }
-           if (null === Pe) return [NP];
-           const Me = [];
-           try {
-             for (const qe of Ne.extensions) null === Pe.getExtension(qe) && Me.push(qe);
-             for (const [qe, ye] of Object.entries(Ne.limits)) {
- ... (84 more removed lines; see GitHub link above)
+       const EE = (0, OE.f)();
+       return !0 === (null === EE || void 0 === EE ? void 0 : EE.isCoreRunning) ? function(EE) {
+         const mE = pE(EE);
+         if (null === mE) return [];
+         const {
+           terrainOpaque: XE,
+           terrainTransparent: uE,
+           terrainPack: OE,
+           earthSky: UE,
+           skyMeshes: DE,
+           regular: qE,
+           thin: CE,
+           line: IE,
+           text: cE,
+           particles: LE
+         } = mE;
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L557-L559` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L167-L169) · [Before (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L557-L559)

```diff
-     function KP() {
-       var ee, Pe;
-       return null !== (ee = null === (Pe = kP(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === Pe ? void 0 : Pe.asked) && void 0 !== ee ? ee : null
+     function cE(EE) {
+       const mE = (0, lE.f)();
+       return null !== mE && +EE === mE.api.localId
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L564` → after: `L173-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L173-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L173-L193) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L564)

```diff
-       return zP
+       IE || (IE = !0, (0, qE.o)(UE.o, (EE => {
+         var mE, XE;
+         const uE = (0, DE.f)(UE.o, EE);
+         if (!(0, DE.b)(uE)) return;
+         const pE = uE;
+         (0, OE.b)(pE.GE, cE) && ME(pE.vE, {
+           icon: pE.VE,
+           level: pE.kE,
+           displayName: null !== (mE = pE.nE) && void 0 !== mE ? mE : null,
+           durationMs: null !== (XE = pE.YE) && void 0 !== XE ? XE : null
+         })
+       })), (0, qE.o)(UE.T, (EE => {
+         const mE = (0, DE.f)(UE.T, EE);
+         if (!(0, DE.b)(mE)) return;
+         const XE = mE;
+         (0, OE.b)(XE.GE, cE) && uE.d.remove(XE.vE)
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L567-L591` → after: `L196-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L196-L199) · [Before (L567-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L567-L591)

```diff
-     function kP() {
-       let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, le.p)("render") && "webgl1" === (0, le.n)("renderer")) return {
-         asked: "webgl1",
-         from: "debug"
-       };
-       const Pe = [
-         ["url", () => new URLSearchParams(window.location.search).get(xe.c)],
-         ["key", () => He.k.getItem(xe.d)],
-         ["legacy", () => {
-           const Pe = localStorage.getItem(PP);
-           return null !== Pe && ee && localStorage.removeItem(PP), "1" === Pe ? "webgl2" : null
-         }]
-       ];
-       for (const [Ne, Me] of Pe) {
-         let ee = null;
- ... (9 more removed lines; see GitHub link above)
+     function ME(EE, mE) {
+       uE.d.update(EE, mE), CE.forEach((mE => {
+         mE(EE)
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L593-L598` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L201-L203) · [Before (L593-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L593-L598)

```diff
- 
-     function DP(ee) {
-       try {
-         return ee()
-       } catch {
-         return null
+     const eE = {
+       localEffectUpdated: {
+         watch: EE => CE.add(EE)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L602-L605` → after: `L219-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L219-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L219-L229) · [Before (L602-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L602-L605)

```diff
-     function JP(ee) {
-       try {
-         return ee()
-       } catch {
+     function CE(EE, mE) {
+       var XE;
+       return null === (XE = qE.get(EE)) || void 0 === XE ? void 0 : XE[mE]
+     }(0, lE.o)(uE.Fc.NewOtherEntitySettings, (EE => {
+       EE.payloadKind === OE.xc.Msgpack && DE.some((mE => function(EE, mE) {
+         const XE = mE[0];
+         for (let uE = EE.indexOf(XE); - 1 !== uE && uE + mE.length <= EE.length; uE = EE.indexOf(XE, uE + 1)) {
+           let XE = 1;
+           for (; XE < mE.length && EE[uE + XE] === mE[XE];) XE++;
+           if (XE === mE.length) return !0
+         }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L607-L646` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L231-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L231-L239) · [Before (L607-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L607-L646)

```diff
-       }
-     }
- 
-     function vP(ee) {
-       return "lite" === ee ? "webgpu" : "webgl2" === ee || "babylon" === ee ? "webgl" : null
-     }
- 
-     function pP(ee) {
-       return "none" === ee || "compatibility_mode" === ee
-     }
-     async function AP() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jP();
-       const Pe = await async function(ee) {
-         var Pe, Ne, Me, qe, ye, te, le, se, Qe, xe;
-         const Re = wP(ee),
-           {
- ... (24 more removed lines; see GitHub link above)
+       }(EE.payload, mE))) && function(EE) {
+         if (null === EE || "object" !== typeof EE || null === EE.settings || "object" !== typeof EE.settings) return;
+         const mE = String(EE.eId),
+           XE = EE.settings;
+         let uE = qE.get(mE);
+         for (const OE in XE) {
+           if (!UE.has(OE)) continue;
+           const EE = XE[OE];
+           null === EE || void 0 === EE ? uE && delete uE[OE] : (uE ??= {}, uE[OE] = EE)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L648-L688` → after: `L241-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L241-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L241-L289) · [Before (L648-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L648-L688)

```diff
-         if ("string" === typeof He) return ue(He);
-         const {
-           adapter: Xe,
-           compatibility: de
-         } = He, Ve = (0, We.d)(Xe);
-         if ((0, We.j)(Xe)) return ue("software_adapter", Ve);
-         const Fe = ee.windows() && VP((0, Ye.h)(Ve.vendor, Ve.architecture));
-         if (ee.storeHoldbackSpared(Fe), he && !Fe) return ue("webgl_holdback");
-         const Se = ee.intelGen9(Xe);
-         ee.storeIntelGen9Verdict(Se);
-         const Ze = Se ? null : ee.gpuClassWebGlArm(Xe);
-         ee.storeGpuClassVerdict(null !== Ze && void 0 !== Ze && Ze);
-         const je = ee.webGlDefaultFamily(Ve);
-         ee.storeWebGlDefaultFamilyVerdict(je);
-         const ze = ee.oldIntelDriver(Xe);
-         null === (Pe = ee.storeOldIntelSeen) || void 0 === Pe || Pe.call(ee, ze);
- ... (25 more removed lines; see GitHub link above)
+         uE && qE.set(mE, uE)
+       }((0, pE.e)(EE.payload))
+     })), (0, lE.g)((() => {
+       qE.clear()
+     }))
+   },
+   43876: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => cE,
+       h: () => DE,
+       l: () => CE
+     });
+     var uE = XE(2633),
+       OE = XE(1652),
+       pE = XE(43546),
+       lE = XE(43553),
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L713-L770` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L293-L294) · [Before (L713-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L713-L770)

```diff
-     }
- 
-     function nP(ee, Pe, Ne) {
-       let {
-         intelGen9: Me,
-         webGlArm: qe,
-         webGlDefaultFamily: ye
-       } = Pe;
-       return "default" !== ee ? null : Me && Ne.intelGen9OnWebGl() ? "intel_gen9" : null !== qe && Ne.gpuClassOnWebGl(qe) ? "gpu_class_webgl" : ye ? "gpu_wasm_arm" : null
-     }
- 
-     function UP(ee, Pe) {
-       let {
-         source: Ne
-       } = Pe;
-       return "pack" === Ne || "claim" === Ne ? void 0 : (0, Ue.i)(Ne, ee.defaultCompatibility)
- ... (42 more removed lines; see GitHub link above)
+       has(EE) {
+         return this.members.has(EE)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L772-L780` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L296-L297) · [Before (L772-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L772-L780)

```diff
-     }
-     let EP = !1;
-     async function TP(ee) {
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jP();
-       if (null === ee) return null;
-       const Ne = await AP(Pe);
-       return EP = !("missing" in Ne) && "webgpu" === Ne.backend && "claim" === Ne.source, "missing" in Ne ? Ne : {
-         ...Ne,
-         load: ee[Ne.backend]
+       ids() {
+         return [...this.members.keys()]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L782-L798` → after: `L299-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L299-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L299-L303) · [Before (L782-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L782-L798)

```diff
-     }
- 
-     function oP(ee, Pe, Ne) {
-       var Me;
-       return "webgpu" === ee.backend && (null !== (Me = NN(ee, Pe, "indirectDraws", "off", "on")) && void 0 !== Me ? Me : gP(ee, Ne))
-     }
- 
-     function gP(ee, Pe) {
-       return "vega_webgpu_no_indirect" === ee.vegaArm || (!(null === ee.adapter || !(0, de.u)(ee.adapter, Pe) || "gen9_no_indirect" !== me.e.intel_gen9_indirect_v1) || (!(null === ee.adapter || !(0, de.r)(ee.adapter, Pe)) || null))
-     }
-     async function GP(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jP().gpu,
-         Me = arguments.length > 3 ? arguments[3] : void 0;
-       const qe = oP(ee, Pe, Me);
-       if (null !== qe) return qe;
-       if (null === Ne) return !1;
- ... (1 more removed lines; see GitHub link above)
+       getName(EE) {
+         var mE, XE;
+         return null !== (mE = null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : void 0
+       }
+       getSettings(EE) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L800-L805` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L305) · [Before (L800-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L800-L805)

```diff
-         const ee = await (0, Je.m)(Ne.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async ee => (null !== ee && await (0, We.h)(ee), ee))), mN, `the low-power requestAdapter didn't settle in ${mN/1e3} s`);
-         return (0, de.r)(null !== (ye = null === ee || void 0 === ee ? void 0 : ee.info) && void 0 !== ye ? ye : {}, Me)
-       } catch (Ye) {
-         return Ye instanceof Je.h
+         return null === (mE = this.members.get(EE)) || void 0 === mE ? void 0 : mE.settings
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L807-L852` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L307) · [Before (L807-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L807-L852)

```diff
-     }
- 
-     function rP(ee, Pe, Ne) {
-       let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Le.pageOperatingSystem)();
-       if ("webgpu" !== ee.backend) return !1;
-       const qe = NN(ee, Pe, "terrainFetch", "texture", "storage");
-       return null !== qe ? qe : null !== ee.adapter && ((0, de.i)(ee.adapter, Ne) || (0, de.h)(ee.adapter, Me))
-     }
- 
-     function BP(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Le.pageOperatingSystem)();
-       if ("webgpu" !== ee.backend) return !1;
-       const Me = NN(ee, Pe, "terrainSlots", "offset", "instance");
-       return null !== Me ? Me : null !== ee.adapter && null !== Ne && (0, de.g)(ee.adapter, Ne)
-     }
- 
- ... (30 more removed lines; see GitHub link above)
+       getSetting(EE, mE) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L854-L857` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L309) · [Before (L854-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L854-L857)

```diff
-         const Me = !0 === NN(ee, Pe, "glFenceTrim", "on", "off"),
-           qe = !0 === NN(ee, Pe, "constantArrays", "on", "off"),
-           ye = null !== (Ne = NN(ee, Pe, "particleRecords", "inst", "tex")) && void 0 !== Ne ? Ne : "inst" === me.e.infernal_records_inst_v1;
-         return (Me ? ne.i : 0) | (qe ? ne.e : 0) | (ye ? ne.m : 0)
+         return null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.settings[mE]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L859-L860` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L311-L312) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L859-L860)

```diff
-       if ("webgpu" === ee.backend) {
-         return (!0 === NN(ee, Pe, "gpuWorkDoneTrim", "on", "off") ? ne.l : 0) | ("vega_webgpu_pacing" === ee.vegaArm ? ne.q : 0)
+       clear() {
+         this.members.clear()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L862-L887` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L314-L315) · [Before (L862-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L862-L887)

```diff
-       return 0
-     }
- 
-     function bP(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Le.pageOperatingSystem)();
-       if ("webgl" !== ee.backend) return 0;
-       const Me = NN(ee, Pe, "vaoPool", "1", "0");
-       if (!(null !== Me && void 0 !== Me ? Me : "ios" === Ne)) return 0;
-       const qe = !0 === NN(ee, Pe, "vaoPoolSize", "256", "64");
-       return ne.w | (qe ? ne.u : 0)
-     }
- 
-     function eN(ee, Pe) {
-       return "webgpu" !== ee.backend || Pe && (null === ee.adapter || !(0, Xe.F)(ee.adapter))
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+     };
+     let qE = {};
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L890` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L318) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L890)

```diff
-       return null !== ee && "missing" in ee
+       return qE[EE]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L894` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L323) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L894)

```diff
-       return 1 === ee.missing.length && ee.missing[0] === NP
+       return IE.add(EE)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L898-L912` → after: `L327-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L327-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L327-L352) · [Before (L898-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L898-L912)

```diff
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !lN(),
-         Ne = arguments.length > 2 ? arguments[2] : void 0;
-       return Pe ? function(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : te.d,
-           Ne = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const Me = "start_failed" === ee || "pipeline_failed" === ee,
-             qe = (0, eP.g)(ee, Ne),
-             ye = Pe.turnOffWebGpuAfterDeviceLoss(Me ? "visible" : (0, Xe.h)((0, ue.l)()), Me, qe);
-           return EP && (0, se.q)("webgpuLoss"), Pe.isWebGpuOffAfterLoss() && "webgpu" === vP(He.k.getItem(xe.d)) && He.k.removeItem(xe.d), (0, le.p)("webgpuloss") && (0, Qe.b)((Pe => {
-             var Ne;
-             Pe.noteWebGpuLoss("wasm", ye ? ee : `${ee}, which storage didn't keep`, null !== (Ne = qe.message) && void 0 !== Ne ? Ne : null)
-           })), ye
-         } catch {
-           return !1
+       IE.callEach(EE, "a roster listener")
+     }(0, UE.o)(pE.db, (EE => {
+       const mE = (0, lE.f)(pE.db, EE);
+       if (void 0 === mE) return;
+       const XE = mE.hE.some((EE => {
+           let {
+             jE: mE,
+             zE: XE
+           } = EE;
+           return null !== XE && DE.has(mE) && DE.getName(mE) !== XE
+         })),
+         {
+           added: OE,
+           removed: UE,
+           settingChanges: qE
+         } = DE.apply(mE),
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L914-L981` → after: `L354-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L354-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L354-L375) · [Before (L914-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L914-L981)

```diff
-       }(ee, te.d, Ne) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
-     }
-     const YN = "framePacing";
- 
-     function tN(ee, Pe) {
-       const Ne = PN("webgpu" === (null === Pe || void 0 === Pe ? void 0 : Pe.backend) ? Pe : null, ee, YN, (ee => /^\d{1,9}$/.test(ee)));
-       return null !== Ne ? Number(Ne) : "webgpu" === (null === Pe || void 0 === Pe ? void 0 : Pe.backend) && "vega_webgpu_pacing" === Pe.vegaArm ? HP : void 0
-     }
- 
-     function lN() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === vP(new URLSearchParams(ee).get(xe.c))
-       } catch {
-         return !1
-       }
- ... (52 more removed lines; see GitHub link above)
+         uE.b.replaceAll(EE)
+       }(), LE({
+         kind: "roster",
+         members: IE,
+         settings: CE
+       })
+     })), (0, UE.o)(pE.P, (EE => {
+       const mE = (0, lE.f)(pE.P, EE);
+       if (void 0 !== mE) {
+         for (const {
+             nm: EE,
+             Vm: XE,
+             Ym: uE
+           }
+           of mE) qE[EE] = {
+           ...qE[EE],
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L983-L989` → after: `L377-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L377-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L377-L387) · [Before (L983-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L983-L989)

```diff
-     }
- 
-     function XN(ee) {
-       try {
-         ee.free()
-       } catch {}
-     }
+     })), (0, UE.g)((() => {
+       DE.clear(), qE = {}, uE.b.clear(), LE({
+         kind: "reset",
+         resume: !1
+       })
+     })), (0, UE.k)((() => {
+       DE.clear(), LE({
+         kind: "reset",
+         resume: !0
+       })
+     }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L991` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L389) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L991)

```diff
-   41323: (ee, Pe, Ne) => {
+   43894: (EE, mE, XE) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L993-L1010` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L391) · [Before (L993-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L993-L1010)

```diff
-       e: () => Me
-     });
-     const Me = {
-       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
-       limits: {
-         MAX_VERTEX_ATTRIBS: 16,
-         MAX_TEXTURE_SIZE: 2048,
-         MAX_TEXTURE_IMAGE_UNITS: 8,
-         MAX_VARYING_VECTORS: 8,
-         MAX_VERTEX_UNIFORM_VECTORS: 128,
-         MAX_FRAGMENT_UNIFORM_VECTORS: 34
-       },
-       vertexHighFloatBits: 23
-     }
-   },
-   41370: (ee, Pe, Ne) => {
- ... (2 more removed lines; see GitHub link above)
+       d: () => QE,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1012` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L393-L394) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1012)

```diff
-       k: () => te
+       k: () => RE,
+       m: () => BE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1014-L1035` → after: `L396-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L396-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L396-L406) · [Before (L1014-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1014-L1035)

```diff
-     var Me = Ne(7653),
-       qe = Ne(5766),
-       ye = Ne(1091),
-       Ye = Ne(5839);
- 
-     function te() {
-       return (0, qe.h)() || (0, Ye.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, ye.h)() ? "low" : "classic"
-     }
-     const le = {
-         classic: 0,
-         low: 1
-       },
-       se = 0,
-       Qe = 1,
-       xe = 2,
-       Re = 3,
- ... (6 more removed lines; see GitHub link above)
+     var uE = XE(1595),
+       OE = XE(743),
+       pE = XE(129),
+       lE = XE(7849),
+       UE = XE(43524),
+       DE = XE(43542),
+       qE = XE(41428),
+       CE = XE(43887),
+       IE = XE(43876),
+       cE = XE(43553),
+       LE = XE(43571);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1038-L1067` → after: `L409-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L409-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L409-L425) · [Before (L1038-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1038-L1067)

```diff
-       const Pe = me[ee] ??= ("low" === ee ? Ne.e(47).then((() => Ne.t(46168, 17))) : Ne.e(46).then((() => Ne.t(46176, 17)))).then((ee => {
-         let {
-           default: Pe
-         } = ee;
-         return Pe
-       }));
-       return Pe.catch((() => {
-         me[ee] === Pe && delete me[ee]
-       })), Pe
-     }
-     class ue {
-       constructor(ee) {
-         this.module = ee, this.loading = {}
-       }
-       BX() {
-         return this.module.BX()
- ... (14 more removed lines; see GitHub link above)
+       let {
+         deadEId: mE,
+         killerEId: XE,
+         killerLifeformType: uE,
+         withItem: OE,
+         killstreak: pE
+       } = EE;
+       return {
+         killer: TE({
+           eId: XE,
+           lifeformType: uE
+         }),
+         victim: TE({
+           eId: mE
+         }),
+         withItem: OE,
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1072-L1086` → after: `L430-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L430-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L430-L440) · [Before (L1072-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1072-L1086)

```diff
-       const Pe = ee;
-       return "function" !== typeof Pe.CPe || "function" !== typeof Pe.BPe ? null : new ue(Pe)
-     }
-   },
-   41332: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Me,
-       g: () => Ye,
-       i: () => qe,
-       m: () => ye
-     });
-     const Me = 1e4;
- 
-     function qe(ee) {
-       return ee instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ee.message)
+       let {
+         killer: mE,
+         victim: XE,
+         withItem: uE
+       } = EE;
+       return {
+         killer: TE(mE),
+         victim: TE(XE),
+         withItem: uE,
+         killstreak: 0
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1090-L1126` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L444) · [Before (L1090-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1090-L1126)

```diff
-       return ee instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ee.message)
-     }
-     class Ye {
-       constructor(ee) {
-         var Pe, Ne;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ee => {
-           var Pe;
-           ee.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (Pe = this.wake) || void 0 === Pe || Pe.call(this)
-         }, this.onRestored = () => {
-           var ee;
-           this.restoredSeen = !0, null === (ee = this.wake) || void 0 === ee || ee.call(this)
-         };
-         const Me = ee;
-         this.target = "function" === typeof(null === Me || void 0 === Me ? void 0 : Me.addEventListener) && "function" === typeof Me.removeEventListener ? Me : null, null === (Pe = this.target) || void 0 === Pe || Pe.addEventListener("webglcontextlost", this.onLost), null === (Ne … [truncated]
-       }
-       waitForRestore() {
- ... (21 more removed lines; see GitHub link above)
+       hE && zE((() => "killed" === EE.kind ? ME(EE.body) : eE(EE.body)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1128-L1152` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L446-L447) · [Before (L1128-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1128-L1152)

```diff
-   },
-   41349: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       D: () => he,
-       e: () => Qe,
-       i: () => le,
-       l: () => se,
-       m: () => me,
-       q: () => Le,
-       u: () => Re,
-       w: () => xe,
-       z: () => ue
-     });
-     var Me = Ne(827),
-       qe = Ne(99);
-     const ye = 1,
- ... (9 more removed lines; see GitHub link above)
+     const PE = "#2727f1",
+       oE = "#912c2c";
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1160-L1220` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L451) · [Before (L1160-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1160-L1220)

```diff
-       const Ne = (0, qe.pageOperatingSystem)();
-       return null !== (Pe = function(ee, Pe, Ne, Me) {
-         if ("android" === Pe && !Ne) return "flush" === Me ? "webgl" === ee ? ye : void 0 : "pause_compiles" !== Me || "webgl" !== ee && "webgpu" !== ee ? void 0 : Ye
-       }(ee, Ne, (0, qe.isMobileApp)(), Me.e.android_held_frames_v1)) && void 0 !== Pe ? Pe : function(ee, Pe, Ne) {
-         return "windows" !== Pe || "webgl" !== ee && "webgpu" !== ee || "capped" !== Ne ? void 0 : te
-       }(ee, Ne, Me.e.cpu_warm_links_v1)
-     }
-   },
-   41307: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => yP,
-       g: () => ae,
-       k: () => xP,
-       o: () => ie,
-       s: () => LP,
-       t: () => sP,
- ... (45 more removed lines; see GitHub link above)
+       return IE.h.has(EE) ? null === (XE = IE.h.getSettings(EE)) || void 0 === XE ? void 0 : XE[mE] : (0, CE.c)(EE, mE)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1224-L1256` → after: `L455-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L455-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L455-L471) · [Before (L1224-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1224-L1256)

```diff
-       return function(ee, Pe, Ne) {
-         if ("android" === Pe) return !1;
-         if ("webgl" !== ee || "windows" !== Pe) return;
-         const Me = Ne();
-         return (null === Me || !Ze.has(Me)) && void 0
-       }(ee.backend, (0, Ye.pageOperatingSystem)(), (() => (0, de.e)(ee)))
-     }
-     var ze = Ne(41405),
-       We = (Ne(41455), Ne(41590)),
-       ke = Ne(957),
-       De = Ne(961),
-       Je = Ne(846),
-       ve = Ne(898);
-     const pe = new Set(["windows", "macos", "chrome_os"]);
- 
-     function Ae() {
- ... (17 more removed lines; see GitHub link above)
+       var mE, XE, lE, UE, CE;
+       let {
+         eId: cE,
+         name: LE,
+         colour: ME,
+         lifeformType: eE
+       } = EE;
+       if (void 0 === cE || null === cE || "" === cE) {
+         const EE = LE || null;
+         return {
+           id: null,
+           shownName: EE,
+           lifeformType: null === EE && null !== eE && void 0 !== eE ? eE : null,
+           colour: ME || null,
+           local: !1,
+           realName: null
+ ... (1 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1258-L1280` → after: `L473-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L473-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L473-L482) · [Before (L1258-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1258-L1280)

```diff
-     }
- 
-     function ne() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           ...(0, Le.j)(),
-           override: () => (0, Le.O)(!1)
-         },
-         Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ae;
-       try {
-         const Ne = Pe();
-         if (null === Ne) return !1;
-         const Me = (0, Le.Kb)(ee);
-         if (!("gpu" in Me) || Me.heldBack && (!ee.windows() || !(0, Le.u)(Ne.family))) return !1;
-         if ("windows" === Ne.os && "qualcomm" === Ne.vendor && void 0 === (0, Le.n)(ee, Me)) return !1;
-         const qe = "windows" === Ne.os && "intel_gen9" === Ne.family,
-           ye = {
- ... (7 more removed lines; see GitHub link above)
+       const AE = String(cE),
+         TE = null === (mE = (0, qE.f)()) || void 0 === mE ? void 0 : mE.api,
+         yE = void 0 !== TE && String(TE.localId) === AE,
+         bE = null !== (XE = IE.h.getName(AE)) && void 0 !== XE ? XE : null,
+         HE = null !== (lE = JE(AE, "hideNameSeed")) && void 0 !== lE ? lE : null;
+       let hE = null === bE ? null : (0, uE.e)(bE, !pE.featureFlags.canSeeRealPlayerNames, HE) || null,
+         jE = null;
+       if (null === hE && void 0 !== TE) {
+         const EE = TE.getEntityType(AE);
+         "Player" !== EE && (hE = (0, DE.h)(TE, +AE) || null), jE = OE.g.includes(EE) ? EE : null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1282-L1300` → after: `L484-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L484-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L484-L490) · [Before (L1282-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1282-L1300)

```diff
-     }
-     var Ue = Ne(41431),
-       we = Ne(2308),
-       Ee = Ne(1051);
- 
-     function Te(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (ee) {
-         case "override":
-           return `override:${null!==Pe&&void 0!==Pe?Pe:"unknown"}`;
-         case "setting":
-           return `setting:${(0,Ee.j)(!1,Ne)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
- ... (3 more removed lines; see GitHub link above)
+       return {
+         id: AE,
+         shownName: hE,
+         lifeformType: null === hE && null !== (UE = null !== (CE = jE) && void 0 !== CE ? CE : eE) && void 0 !== UE ? UE : null,
+         colour: ME || JE(AE, "killfeedColour") || (yE ? PE : oE),
+         local: yE,
+         realName: bE
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1303-L1305` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L493-L494) · [Before (L1303-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1303-L1305)

```diff
-     var oe = Ne(41355);
-     const ge = "wasmJoinBuild";
-     let Ge = null,
+     const yE = 32;
+     let bE = [],
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1307-L1334` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/295.js#L496-L497) · [Before (L1307-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/295.js#L1307-L1334)

```diff
-       Be = null;
- 
-     function Ce(ee) {
-       Be = ee
-     }
-     let fe = !1;
- 
-     function Ie() {
-       fe = !0
-     }
- 
-     function ie() {
-       return fe
-     }
-     let Oe = !1;
- 
- ... (12 more removed lines; see GitHub link above)
+       hE = !1,
+       jE = !1;
```
