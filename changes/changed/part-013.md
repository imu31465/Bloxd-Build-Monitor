# Changed — Bundle Modifications Report (Part 013 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `13 / 77` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 58. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1923-L1992` → after: `L840-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L840-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L840-L864) · [Before (L1923-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L1923-L1992)

```diff
-       return Ye
-     }
- 
-     function sN(ee, Pe, Ne, Me) {
-       const qe = BP(ee, Pe),
-         ye = AP.flatMap((ee => qe[ee].filter((ee => !ee.ids.includes(Ne))).map((ee => ee.active)))),
-         Ye = ee => qe[ee].filter((ee => ee.ids.some((ee => ee !== Ne)))).length + 1,
-         te = EP(ee, Ne),
-         le = 1 === qe[te].length && 1 === qe[te][0].ids.length && !!Me.docks[te],
-         se = ee => le && wP(ee) === wP(te) ? wP(ee) ? Me.docks[te].width : Me.docks[te].height : 0,
-         Qe = qe[te].some((ee => 1 === ee.ids.length && ee.ids[0] === Ne)),
-         xe = ee => {
-           const Pe = Me.docks[ee];
-           if (!Pe || ee === te && Qe) return !1;
-           const ye = ((ee, Pe) => {
-             const ye = qe[ee].findIndex((ee => ee.ids.includes("worldView"))),
- ... (54 more removed lines; see GitHub link above)
+       clear() {
+         var EE;
+         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (EE = this.context) || void 0 === EE || EE.clearRect(0, 0, this.canvas.width, this.canvas.height)
+       }
+       stop() {
+         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
+       }
+       wake() {
+         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.KI), this.canvas.style.visibility = "visible")
+       }
+       step(EE) {
+         const mE = EE / 1e3;
+         let XE = 0;
+         for (const uE of this.particles)
+           if (uE.ageMs += EE, !(uE.ageMs >= uE.lifeMs)) {
+             if ("converge" === uE.motion) {
+ ... (9 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1994-L1995` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L866-L867) · [Before (L1994-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L1994-L1995)

```diff
-       for (const de of ye) {
-         const ee = Me.groups[de];
+       draw() {
+         const EE = this.context;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1997-L2009` → after: `L869-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L869-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L869-L883) · [Before (L1997-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L1997-L2009)

```diff
-           const [Pe, Ne] = MN(ee);
-           Re.push({
-             key: `tab-${de}`,
-             kind: "tab",
-             arrow: null,
-             x: Pe,
-             y: Ne,
-             place: {
-               join: de
-             },
-             preview: ee,
-             keepsCodeRoom: !1
-           })
+           EE.setTransform(1, 0, 0, 1, 0, 0), EE.clearRect(0, 0, this.canvas.width, this.canvas.height);
+           for (const mE of this.particles) {
+             const XE = mE.ageMs / mE.lifeMs,
+               uE = "converge" === mE.motion ? .35 + .65 * XE : Math.min(1, 4 * (1 - XE)),
+               OE = mE.size,
+               pE = Math.cos(mE.rotation) * OE,
+               lE = Math.sin(mE.rotation) * OE,
+               UE = 0 === mE.flutterSpeed ? 1 : Math.cos(mE.flutter);
+             EE.globalAlpha = uE, EE.globalCompositeOperation = mE.additive ? "lighter" : "source-over", EE.setTransform(pE * UE, lE * UE, -lE, pE, mE.x * this.scale, mE.y * this.scale);
+             const {
+               image: DE
+             } = mE.sprite;
+             EE.drawImage(DE, -DE.width / 2, -DE.height / 2)
+           }
+           EE.globalAlpha = 1, EE.globalCompositeOperation = "source-over"
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2014-L2042` → after: `L887-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L887-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L887-L892) · [Before (L2014-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2014-L2042)

```diff
- 
-     function QN(ee, Pe, Ne) {
-       var Me, qe;
-       return null !== (Me = null !== (qe = ee.find((ee => Math.abs(Pe - ee.x) <= 20 && Math.abs(Ne - ee.y) <= 20))) && void 0 !== qe ? qe : ee.find((ee => "tab" === ee.kind && (ee => {
-         let {
-           left: Me,
-           top: qe,
-           width: ye,
-           height: Ye
-         } = ee;
-         return Pe >= Me && Pe <= Me + ye && Ne >= qe && Ne <= qe + Ye
-       })(ee.preview)))) && void 0 !== Me ? Me : null
-     }
-     const xN = {
-       left: {
-         name: "arrow-left"
- ... (13 more removed lines; see GitHub link above)
+     var Em = XE(4160),
+       mm = XE(2091),
+       Xm = XE(2093),
+       um = XE(3283);
+     var Om = XE(4506);
+     const pm = 5e3;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2046` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L896) · [Before (L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2046)

```diff
-         drag: Pe
+         request: mE
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2050-L2176` → after: `L900-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L900-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L900-L907) · [Before (L2050-L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2050-L2176)

```diff
-       } = (0, Se.D)(), {
-         main: Me,
-         guides: qe,
-         target: ye
-       } = Pe, Ye = ee => ({
-         left: ee.left - Me.left,
-         top: ee.top - Me.top,
-         width: ee.width,
-         height: ee.height
-       }), te = qe.some((ee => "compass" === ee.kind)), le = Pe.x - Me.left > Me.width - 200;
-       return (0, ne.jsxs)("div", {
-         className: "PanelDockGuides",
-         children: [ye && (0, ne.jsx)("div", {
-           className: "PanelDockPreview",
-           style: Ye(ye.preview)
-         }), te && (0, ne.jsx)(Le.e, {
- ... (111 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         userContext: OE
+       } = (0, AE.d)(), {
+         gift: JE,
+         preview: bE
+       } = mE, {
+         isTouchScreen: HE
+       } = (0, UE.m)(["isTouchScreen"]), hE = function(EE) {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2178-L2237` → after: `L909-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L909-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L909-L919) · [Before (L2178-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2178-L2237)

```diff
-         null === (ee = te.current) || void 0 === ee || ee.call(te)
-       }), []));
-       const se = (0, Me.useCallback)(((ee, Pe) => {
-         if (0 !== Pe.button || te.current) return;
-         Pe.preventDefault();
-         const Ne = Pe.currentTarget,
-           Me = Ne.closest(".CodeEditorMainArea"),
-           {
-             pointerId: qe,
-             clientX: se,
-             clientY: Qe
-           } = Pe;
-         let xe = null;
-         le.current = !1;
-         const Re = Pe => {
-             if (Pe.pointerId === qe) {
- ... (44 more removed lines; see GitHub link above)
+         const XE = xE.i.find((mE => mE.id === EE));
+         return null !== (mE = null === XE || void 0 === XE ? void 0 : XE.id) && void 0 !== mE ? mE : "classic"
+       }(JE.wrap), jE = (sE = JE.gems) >= NE[3] ? 3 : sE >= NE[2] ? 2 : 1;
+       var sE;
+       const RE = `${hE}:t${jE}`,
+         [BE] = (0, uE.useState)((() => function(EE, mE) {
+           const [XE] = EE.cosmeticPacks;
+           let uE = null;
+           if ((0, Em.c)(EE) ? uE = "rank" : void 0 === XE && EE.premiumCurrency > 0 && (uE = "gems"), void 0 === XE) return {
+             cosmetics: mE,
+             badge: uE
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2239-L2253` → after: `L921-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L921-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L921-L959) · [Before (L2239-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2239-L2253)

```diff
-         te.current = He, Ne.setPointerCapture(qe), window.addEventListener("pointermove", Re), window.addEventListener("pointerup", Le), window.addEventListener("lostpointercapture", me)
-       }), []);
-       return {
-         drag: qe,
-         press: se,
-         consumeClick: (0, Me.useCallback)((() => le.current), [])
-       }
-     }
- 
-     function VN() {
-       const ee = (0, kP.l)(DP.d),
-         [Pe, Ne] = (0, KP.C)(fP),
-         Me = ee ? UP : Pe,
-         qe = CP(Me, UP) ? null : () => {
-           Ne(UP)
+           const OE = (0, mm.e)(XE),
+             pE = void 0 === OE ? void 0 : Xm.d[OE];
+           if (void 0 !== pE) return {
+             cosmetics: pE.cosmetics,
+             badge: uE
+           };
+           const lE = {
+               ...mE
+             },
+             UE = new Set;
+           for (const DE of (0, um.h)(XE)) {
+             const [EE, mE] = DE.split("|");
+             UE.has(EE) || (UE.add(EE), lE[EE] = mE)
+           }
+           return {
+             cosmetics: lE,
+ ... (23 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2255-L2307` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L961) · [Before (L2255-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2255-L2307)

```diff
-       return {
-         narrow: ee,
-         layout: Me,
-         setLayout: Ne,
-         reset: qe
-       }
-     }
- 
-     function FN(ee) {
-       const {
-         layout: Pe
-       } = VN();
-       return function(ee, Pe) {
-         const Ne = BP(ee, Pe);
-         return AP.flatMap((ee => Ne[ee].map((ee => ee.active))))
-       }(Pe, ee)
- ... (37 more removed lines; see GitHub link above)
+       (0, PE.g)("paused"), (0, uE.useEffect)((() => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2309-L2310` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L963-L964) · [Before (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2309-L2310)

```diff
-           ue(null)
-         }), 5e3);
+           ZE(!0)
+         }), pm);
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2315-L2341` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1020-L1021) · [Before (L2315-L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2315-L2341)

```diff
-       const He = (0, Me.useCallback)(((ee, Pe) => {
-           ue({
-             front: ee,
-             content: ye("codeEditorPanels:joinedForCode", {
-               panel: ye(vP[ee]),
-               group: ye(vP[Pe])
-             })
-           })
-         }), [ye]),
-         Xe = (0, Me.useCallback)(((ee, Pe, Ne) => {
-           le(GP(fP.get(), ee, Pe)), Ne && "join" in Pe && He(ee, Pe.join)
-         }), [le, He]),
-         {
-           drag: de,
-           press: Ve,
-           consumeClick: Ze
- ... (11 more removed lines; see GitHub link above)
+       const Um = () => {
+           (0, yE.b)(mE)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2343-L2354` → after: `L1023-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1023-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1023-L1028) · [Before (L2343-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2343-L2354)

```diff
-         ze = (ee, Pe) => {
-           const Ne = function(ee, Pe, Ne, Me) {
-             const qe = EP(ee, Ne),
-               ye = BP(ee, Pe)[qe],
-               Ye = Me.groups[Ne];
-             if (!ye.some((ee => 1 === ee.ids.length && ee.ids[0] === Ne)) || !Ye) return null;
-             const te = wP(qe);
-             return (ye.length > 1 ? (te ? Ye.height : Ye.width) < 160 : te ? Me.codeWidth < 280 : Me.code.height < 160) ? lN(Object.keys(Me.groups).filter((ee => ee !== Ne)), Ye, Me) : null
-           }(Pe, Qe, ee, XN(Ke(ee).closest(".CodeEditorMainArea")));
-           return Ne ? (He(ee, Ne), GP(Pe, ee, {
-             join: Ne
-           })) : Pe
+         Dm = () => {
+           var EE;
+           bE || (0, DE.reportAnalyticsClick)({
+             id: "gift.open_skip",
+             value: `${RE}:${KE}`
+           }), null === (EE = aE.current) || void 0 === EE || EE.skip()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2356-L2378` → after: `L1030-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1030-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1030-L1140) · [Before (L2356-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2356-L2378)

```diff
-         We = (0, Me.useRef)(null),
-         ke = Qe.join();
-       (0, Me.useLayoutEffect)((() => {
-         const ee = We.current;
-         We.current = Qe;
-         const Pe = Qe.filter((Pe => ee && !ee.includes(Pe)));
-         if (Ye || 0 === Pe.length) return;
-         const Ne = fP.get(),
-           Me = Pe.reduce(rP, Ne),
-           qe = 1 === Pe.length ? ze(Pe[0], Me) : Me;
-         CP(qe, Ne) || le(qe)
-       }), [ke, Ye]);
-       const De = Object.fromEntries(Qe.map((ee => [ee, xe(ee).close]))),
-         Je = BP(te, Qe),
-         ve = ee => TP(te, ee.ids[0]).ids[0],
-         pe = function(ee) {
- ... (7 more removed lines; see GitHub link above)
+         qm = nE || rE,
+         Cm = "arrive" === KE || "wait" === KE || "charge" === KE,
+         Im = "charge" === KE || "reveal" === KE || "card" === KE || "wait" === KE && qm,
+         cm = {
+           "--gift-tier": GE[jE]
+         };
+       return (0, oE.jsx)(CE.b, {
+         className: "GiftOpeningScreen",
+         close: "done" === KE ? Um : Im ? Dm : () => {},
+         togglePointerLock: !0,
+         forcePointerUnlock: !0,
+         globallyUniqueKey: "giftOpening",
+         closeOnPressBackground: !1,
+         children: (0, oE.jsxs)("div", {
+           className: pE()("GiftOpening", `GiftOpeningTier${jE}`, `GiftOpeningPhase_${KE}`),
+           style: cm,
+ ... (95 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2380-L2450` → after: `L1142-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1142-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1142-L1144) · [Before (L2380-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2380-L2450)

```diff
-             Me = Pe("left").some((ee => "chat" !== ee));
-           return {
-             left: Ne("left"),
-             right: Me ? `min(${Ne("right")}, calc(70% - ${Ne("left")}))` : Ne("right"),
-             top: aP(Pe("top")),
-             bottom: aP(Pe("bottom"))
-           }
-         }(Je),
-         Ae = ee => Je[ee].length > 0 && (0, ne.jsx)(eN, {
-           dock: ee,
-           groups: Je[ee],
-           groupKey: ve,
-           size: pe[ee],
-           hostFor: Ke,
-           closers: De,
-           worldExpanded: Ne,
- ... (55 more removed lines; see GitHub link above)
+             onClose: Um
+           })]
+         })
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2455-L2466` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1162) · [Before (L2455-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2455-L2466)

```diff
-       let {
-         setting: Pe,
-         label: Ne,
-         hint: Me
-       } = ee;
-       const [qe, ye] = (0, KP.C)(Pe);
-       return (0, ne.jsx)(jN, {
-         label: Ne,
-         hint: Me,
-         checked: qe,
-         onChange: ye
-       })
+       return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2468-L2489` → after: `L1164-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1164-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1164-L1205) · [Before (L2468-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2468-L2489)

```diff
- 
-     function zN() {
-       const {
-         t: ee
-       } = (0, Se.D)(), Pe = (0, FP.b)(), Ne = (0, FP.e)();
-       return Pe ? (0, ne.jsx)(ne.Fragment, {
-         children: ["logs", "errors"].map((Me => {
-           var qe;
-           const ye = dP.p[Me],
-             Ye = Pe.state.rules.find((ee => ee.key === ye));
-           return Ye ? (0, ne.jsx)(jN, {
-             label: ee("logs" === Me ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
-             hint: ee("codeEditorConsole:inChatHint"),
-             checked: null !== (qe = Ne.get(ye)) && void 0 !== qe ? qe : !0 === Ye.value,
-             onChange: ee => {
-               Ne.hold(ye, ee, Pe.send({
- ... (6 more removed lines; see GitHub link above)
+     var IE = XE(475),
+       cE = XE.n(IE),
+       LE = XE(38453),
+       ME = XE(33),
+       eE = XE(25),
+       AE = XE(38407),
+       PE = XE(38410),
+       oE = XE(38414),
+       JE = XE(38422),
+       TE = XE(38427),
+       yE = XE(38439),
+       bE = XE(38446),
+       HE = XE(38448);
+     const hE = new Set(["note"]),
+       jE = {
+         gunHeadshot: .96,
+ ... (26 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2491-L2536` → after: `L1207-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1207-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1207-L1270) · [Before (L2491-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2491-L2536)

```diff
-       }) : null
-     }
- 
-     function WN() {
-       const {
-         t: ee
-       } = (0, Se.D)(), {
-         reset: Pe
-       } = VN();
-       return Pe ? (0, ne.jsxs)("div", {
-         className: "CodeEditorMoreOptionsRow",
-         children: [(0, ne.jsx)(ZN, {
-           label: ee("codeEditorPanels:panelLayout"),
-           hint: ee("codeEditorPanels:panelLayoutHint")
-         }), (0, ne.jsx)(ue.i, {
-           className: "CodeEditorButton",
- ... (30 more removed lines; see GitHub link above)
+       }
+       play() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const mE = this._howl.play(lE.b);
+         EE && this._howl.loop(!0, mE);
+         let XE = 1;
+         (0, lE.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mE);
+         const uE = {
+           stop: () => {
+             var EE;
+             return null === (EE = this.liveHowl()) || void 0 === EE || EE.stop(mE), uE
+           },
+           fade: (EE, XE, OE) => {
+             var pE;
+             return null === (pE = this.liveHowl()) || void 0 === pE || pE.fade(EE, XE, OE, mE), uE
+           },
+ ... (48 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2538-L2633` → after: `L1272-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1272-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1272-L1317) · [Before (L2538-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2538-L2633)

```diff
-         }), Me && (0, ne.jsx)(jN, {
-           label: Ye("codeEditorAiHints:toggle"),
-           hint: Ye("codeEditorAiHints:toggleHint"),
-           checked: Me.shown,
-           onChange: Me.setShown
-         }), Me && se && (0, ne.jsx)(jN, {
-           label: Ye("aiHelperSafetyCheck:toggle"),
-           hint: Ye("aiHelperSafetyCheck:toggleHint"),
-           checked: !0 === le,
-           onChange: zP.f
-         }), Me && KP.k.canChange && (0, ne.jsx)(jN, {
-           label: Ye("codeEditorAiKeySafetyCheck:toggle"),
-           hint: Ye("codeEditorAiKeySafetyCheck:toggleHint"),
-           checked: te,
-           onChange: zP.b
-         }), (0, ne.jsx)(KN, {
- ... (80 more removed lines; see GitHub link above)
+         };
+         return uE
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, lE.h)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(EE) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", EE), this._howl.volume(EE)
+ ... (30 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2635-L2660` → after: `L1319-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1319-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1319-L1364) · [Before (L2635-L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2635-L2660)

```diff
-     const UN = "winterGameJamPopupShown",
-       wN = ["welcome", "docsOverview", "aiHelperOverview"];
- 
-     function EN(ee) {
-       let {
-         onExport: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Se.D)(), qe = (0, Me.useRef)(null), ye = (0, Me.useRef)(Pe);
-       ye.current = Pe;
-       const Ye = () => {
-         AN.k.setItem(UN, !0), qe.current = function(ee) {
-           let {
-             onPublish: Pe
-           } = ee;
- ... (10 more removed lines; see GitHub link above)
+     const SE = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
+           const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const XE of mE) XE.setGlobalVolume(EE)
+         }))
+       }
+       play(EE, mE) {
+         var XE;
+         let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
+           UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
+           DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
+           IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var ME;
+         (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
+         const eE = (0, uE.d)(EE),
+ ... (30 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2662-L2668` → after: `L1366-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1366-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1366-L1391) · [Before (L2662-L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2662-L2668)

```diff
-             }),
-             unlockPointerKey: "winterGameJam",
-             middleScreenPopupContainerClassName: re.c
-           })
-         }({
-           onPublish: () => {
-             ye.current("Holiday")
+             })) return zE
+         }
+         return yE = PE.play(IE), yE.setRelativeVolume(mE), yE.setPannerAttr({
+           refDistance: DE
+         }), yE.setPosition([JE[0], JE[1] + OE.f.QL * OE.f.playerEyeToHeightRatio, JE[2]]), !IE && (0, bE.i)() && (0, bE.h)(eE, EE, JE[0] - TE[0], JE[2] - TE[2]), yE
+       }
+       preload(EE) {
+         const mE = (0, uE.g)(EE) ? [EE] : (0, uE.n)(EE);
+         if (0 === mE.length) throw new Error(`Invalid sound name ${EE} (no sound has it or starts with it)`);
+         for (const XE of mE) this.loadSound(this.stereoSounds, XE)
+       }
+       preloadAtIdle(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE.e;
+         const XE = EE.filter((EE => !this.idlePreloads.has(EE)));
+         for (const OE of XE) this.idlePreloads.add(OE);
+         const uE = this.idlePreloadGeneration;
+ ... (10 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2671-L2682` → after: `L1394-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1394-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1394-L1399) · [Before (L2671-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2671-L2682)

```diff
-       };
-       return (0, Me.useEffect)((() => {
-         const ee = () => {
-           !0 === AN.k.getItem(UN) || wN.some((ee => null !== (0, vN.k)(ee))) || pe.NotificationProvider.hasPopup() || Ye()
-         };
-         let Pe = setTimeout(ee, 0);
-         const Ne = () => {
-             clearTimeout(Pe), Pe = setTimeout(ee, 0)
-           },
-           Me = (0, vN.I)(Ne),
-           ye = pe.NotificationProvider.subscribePopupChanges(Ne);
-         return () => {
+       }
+       loadSound(EE, mE) {
+         const XE = EE[mE];
+         if (XE) return XE;
+         const OE = this.makeSound(EE, mE);
+         for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2684` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1401) · [Before (L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2684)

```diff
-           clearTimeout(Pe), Me(), ye(), null === (ee = qe.current) || void 0 === ee || ee.tearDownNotification()
+           EE[lE] || this.makeSound(EE, lE)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2686-L7326` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1403) · [Before (L2686-L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L2686-L7326)

```diff
-       }), []), (0, ne.jsxs)(ue.e, {
-         className: "CodeEditorButton WinterGameJamButton",
-         ariaLabel: Ne("winterGameJam:button"),
-         onClick: Ye,
-         children: [(0, ne.jsx)(Je.b, {
-           name: "snowflake"
-         }), (0, ne.jsx)("span", {
-           className: "WinterGameJamButtonLabel",
-           children: Ne("winterGameJam:button")
-         })]
-       })
-     }
-     var TN = Ne(804),
-       oN = Ne(2610),
-       gN = Ne(41825),
-       GN = Ne(5609);
- ... (4625 more removed lines; see GitHub link above)
+         return OE
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7328-L7383` → after: `L1405-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1405-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1405-L1408) · [Before (L7328-L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L7328-L7383)

```diff
-     }
-   },
-   41276: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       A: () => xe,
-       D: () => de,
-       E: () => He,
-       G: () => Xe,
-       H: () => Fe,
-       c: () => qe,
-       g: () => me,
-       i: () => Ye,
-       l: () => he,
-       m: () => Ve,
-       p: () => Re,
-       s: () => Se,
- ... (40 more removed lines; see GitHub link above)
+       makeSound(EE, mE) {
+         (0, TE.d)(mE);
+         const XE = new QE(mE, eE.e.get("soundVolume"));
+         return EE[mE] = XE, XE
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7385-L7395` → after: `L1410-L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1410-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1410-L1411) · [Before (L7385-L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L7385-L7395)

```diff
-     }
- 
-     function xe(ee, Pe, Ne) {
-       const Me = Qe(ee, Pe),
-         {
-           numLines: ye,
-           charsPerLine: Ye
-         } = qe[Ne];
-       return {
-         numLines: Math.max(1, Math.floor(ye / te * Me.height)),
-         charsPerLine: Math.max(1, Math.floor(Ye * Me.width))
+       freeSoundsAfterGame() {
+         (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7397-L7444` → after: `L1413-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1413-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1413-L1415) · [Before (L7397-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L7397-L7444)

```diff
-     }
- 
-     function Re(ee, Pe, Ne, Me) {
-       const {
-         numLines: qe,
-         charsPerLine: ye
-       } = xe(Ne, Me, Pe);
-       return Ze(ee, qe, ye, !1)
-     }
-     const Le = Math.max(...qe.map(((ee, Pe) => {
-         const {
-           numLines: Ne,
-           charsPerLine: Me
-         } = xe(se, se, Pe);
-         return Ne * (3 * Me + 1)
-       }))),
- ... (32 more removed lines; see GitHub link above)
+       freeSounds() {
+         for (const EE of [this.stereoSounds, this.spatialSounds])
+           for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7662-L7667` → after: `L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/265.js#L1418) · [Before (L7662-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/265.js#L7662-L7667)

```diff
- 
-     function le(ee) {
-       return Object.fromEntries(Object.keys(ee).map((ee => [ee, ye])))
-     }
-   },
-   41852: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (109 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [266, 303];
+ export const ids = [264, 266];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L4)

```diff
-   38644: (ee, Pe, Ne) => {
+   41636: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L6-L7)

```diff
-       EverythingMenu: () => Xh,
-       preloadAchievementsBody: () => Hh
+       openTeamRace: () => Hm,
+       showTeamRaceResult: () => hm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L9-L75` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L9-L38) · [Before (L9-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L9-L75)

```diff
-     var Me = Ne(64),
-       qe = Ne(80),
-       ye = Ne(1458),
-       Ye = Ne(1195),
-       te = Ne(4262),
-       le = Ne(99),
-       se = Ne(1535),
-       Qe = Ne(2640),
-       xe = Ne(6964),
-       Re = Ne(1900),
-       Le = Ne(23),
-       me = Ne(1381),
-       he = Ne(1389),
-       ue = Ne(1966),
-       He = Ne(449),
-       Xe = Ne(755),
- ... (51 more removed lines; see GitHub link above)
+     XE(4690), XE(38996), XE(38999);
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(86),
+       lE = XE(1530),
+       UE = XE(1850),
+       DE = XE(5136),
+       qE = XE(38393),
+       CE = XE(38375),
+       IE = XE(4559),
+       cE = XE(4124),
+       LE = XE(1897),
+       ME = XE(3223),
+       eE = XE(1991),
+       AE = XE(1441),
+       PE = (XE(5226), XE(2714)),
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L78-L87` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L41) · [Before (L78-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L78-L87)

```diff
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe;
-       if ("useTouchControls" === ee) return void(0, Ke.d)(Pe);
-       ee in Le.d.get("clientEscMenuOptions") && Le.d.setClientEscMenuOptions({
-         [ee]: Pe
-       });
-       const Me = We(ee);
-       null !== Me && Qe.gameBridge.send("setChunkAddDistance", {
-         ...Me,
-         [ze.get(ee)]: Pe
-       }), je.k.setItem(ee, Ne)
+       return EE(`teamRace:team_${mE}`)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L95` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L45) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L95)

```diff
-       return Object.keys(ee).some((ee => ee.startsWith("__reactFiber$")))
+       return `TeamRaceTeam-${EE}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L100-L101` → after: `L49-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L49-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L49-L60) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L100-L101)

```diff
-       var Pe;
-       return (null !== (Pe = ee.textContent) && void 0 !== Pe ? Pe : "").replace(/\s+/g, " ").trim()
+       let {
+         team: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, lE.F)();
+       return (0, RE.jsxs)("span", {
+         className: OE()("TeamRaceTeamName", fE(mE)),
+         children: [(0, RE.jsx)(sE.c, {
+           team: mE
+         }), " ", BE(XE, mE)]
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L105-L113` → after: `L64-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L64-L69) · [Before (L105-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L105-L113)

```diff
-       for (const Pe of function(ee) {
-           const Pe = new Set;
-           for (const Ne of ee.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) Pe.add(Ne);
-           for (const Ne of [ee, ...ee.querySelectorAll(Te)])
-             for (const ee of Ne.children) Pe.add(ee);
-           return [...Pe]
-         }(ee))
-         if (!Ee(Pe) || !Pe.matches(Te) && Ue.test(oe(Pe))) return Pe;
-       return null
+       const [mE, XE] = EE.teams, uE = mE.superGems + XE.superGems;
+       if (uE <= 0 || mE.superGems === XE.superGems) return [50, 50];
+       const OE = mE.superGems > XE.superGems,
+         [pE, lE] = OE ? [mE.superGems, XE.superGems] : [XE.superGems, mE.superGems],
+         UE = lE > 0 ? Math.min(Math.ceil(100 * pE / uE), 99) : 100;
+       return OE ? [UE, 100 - UE] : [100 - UE, UE]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L117` → after: `L73-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L73-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L73-L144) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L117)

```diff
-       return ee.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
+       let {
+         race: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, lE.F)(), [uE, UE] = mE.teams, DE = gE(mE), qE = DE[0], [CE, IE] = (0, pE.useState)(50);
+       return (0, pE.useEffect)((() => {
+         const EE = requestAnimationFrame((() => {
+           IE(qE)
+         }));
+         return () => {
+           cancelAnimationFrame(EE)
+         }
+       }), [qE]), (0, RE.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, RE.jsx)("div", {
+ ... (56 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L122-L134` → after: `L148-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L148-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L148-L165) · [Before (L122-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L122-L134)

```diff
-       const Pe = document.createTreeWalker(ee, NodeFilter.SHOW_TEXT, {
-         acceptNode: ee => {
-           var Pe, Ne;
-           return re.has(null !== (Pe = null === (Ne = ee.parentElement) || void 0 === Ne ? void 0 : Ne.tagName.toUpperCase()) && void 0 !== Pe ? Pe : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
-         }
-       });
-       for (let ye = Pe.nextNode(); null !== ye; ye = Pe.nextNode()) {
-         var Ne;
-         const ee = (null !== (Ne = ye.textContent) && void 0 !== Ne ? Ne : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
-         if ("" !== ee) {
-           var Me, qe;
-           return (null !== (Me = null === (qe = ee.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === qe ? void 0 : qe[0]) && void 0 !== Me ? Me : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
-         }
+       let {
+         race: mE
+       } = EE;
+       const {
+         t: XE,
+         selectedLanguage: uE
+       } = (0, lE.F)();
+       if (Date.now() >= mE.endsAtMs) {
+         const EE = (0, lE.e)(uE.code, "teamRace:raceOver", mE.fixAtMs, {
+           day: "numeric",
+           month: "short"
+         });
+         return (0, RE.jsx)("span", {
+           className: "TeamRaceOver SmallTextBold",
+           children: XE("teamRace:raceOver", {
+             date: EE
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L136-L141` → after: `L167-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L167-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L167-L175) · [Before (L136-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L136-L141)

```diff
-       return ""
-     }
- 
-     function Ce(ee, Pe) {
-       const Ne = Ge(Pe).slice(0, 40) || "blank";
-       return `${(Ge(ee.toLowerCase())||"none").slice(0,Math.max(23,Ae.ob-1-Ne.length))}:${Ne}`.slice(0, Ae.ob)
+       return (0, RE.jsxs)("span", {
+         className: "TeamRaceClock",
+         children: [(0, RE.jsx)(LE.d, {
+           name: "hourglass"
+         }), (0, RE.jsx)(SE.g, {
+           toTime: mE.endsAtMs,
+           short: !0
+         })]
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L143-L170` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L177-L178) · [Before (L143-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L143-L170)

```diff
-     const fe = ["bug", "feedback"],
-       Ie = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
-       ie = ["idea", "balance", "like", "dislike", "other"],
-       Oe = {
-         bug: Ie,
-         feedback: ie
-       },
-       ce = ["minor", "moderate", "urgent"];
-     const ae = ["image/png", "image/jpeg", "image/webp"],
-       be = [...ae, "video/mp4", "video/webm"];
-     const eP = {
-         stringLength: 200,
-         userAgentLength: 500,
-         routeLength: 300,
-         deviceLines: 12,
-         deviceLineLength: 200,
- ... (12 more removed lines; see GitHub link above)
+     const NE = "nova",
+       FE = "hands_0";
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L174` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L182) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L174)

```diff
-       return (new TextEncoder).encode(null !== (Pe = JSON.stringify(ee)) && void 0 !== Pe ? Pe : "").length
+       return null !== (mE = EE.hyperPack) && void 0 !== mE ? mE : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L177-L215` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L185-L194) · [Before (L177-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L177-L215)

```diff
-     function QP(ee) {
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
-           var ee, Pe;
-           const Ne = null !== (ee = null === (Pe = YP.userContextManager.peekCurrentUserContext()) || void 0 === Pe ? void 0 : Pe.getMetricsCookies()) && void 0 !== ee ? ee : null;
-           return tP - (null === Ne ? 4096 : sP(Ne) + 512)
-         }(),
-         Ne = ee;
-       for (const Me of lP) {
-         if (sP(Ne) <= Pe) break;
-         const ee = {
-           ...Ne.context
-         };
-         delete ee[Me], Ne = {
-           ...Ne,
-           context: ee
-         }
- ... (23 more removed lines; see GitHub link above)
+     function GE(EE, mE) {
+       return "gloves" === mE ? {
+         pack: wE(EE),
+         cut: !1
+       } : "boots" === mE && null !== EE.restPack ? {
+         pack: EE.restPack,
+         cut: !1
+       } : {
+         pack: EE.topPack,
+         cut: "boots" === mE
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L223-L224` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L199) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L223-L224)

```diff
-       const Ne = 10 ** Pe;
-       return Math.round(ee * Ne) / Ne
+       return null === GE(EE, mE).pack
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L237-L365` → after: `L204-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L204-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L204-L208) · [Before (L237-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L237-L365)

```diff
-       const Ne = [`inner ${KP(window.innerWidth,window.innerHeight)}`, `screen ${KP(window.screen.width,window.screen.height)}`],
-         Me = window.visualViewport;
-       Me && Ne.push(`visual ${zP(Me.width,Me.height,Me.offsetLeft,Me.offsetTop)}@${jP(Me.scale,2)}`), Ne.push(`dpr ${jP(window.devicePixelRatio,2)}`, "fullscreen " + ((0, ZP.u)() ? "yes" : "no"));
-       const qe = null === (ee = window.screen.orientation) || void 0 === ee ? void 0 : ee.type;
-       qe && Ne.push(`orientation ${qe}`);
-       const ye = null !== (Pe = document.getElementById("wasm-game-canvas")) && void 0 !== Pe ? Pe : document.getElementById("noa-canvas");
-       if (ye) {
-         const ee = ye.getBoundingClientRect(),
-           Pe = "hidden" === getComputedStyle(ye).visibility ? " hidden" : "";
-         Ne.push(`canvas ${zP(ee.width,ee.height,ee.left,ee.top)}${Pe}`)
-       } else Ne.push("canvas none");
-       return Ne.join(" ")
-     }
-     let kP = null;
-     var DP = Ne(2451);
-     async function JP(ee) {
- ... (113 more removed lines; see GitHub link above)
+       if ("gloves" === mE) {
+         var OE, pE;
+         const mE = wE(EE);
+         return null !== (OE = null === mE ? null : null === (pE = (0, DE.l)(mE)) || void 0 === pE ? void 0 : pE.cosmetics) && void 0 !== OE ? OE : {
+           hands: FE
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L377-L385` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L220-L221) · [Before (L377-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L377-L385)

```diff
-     function BP() {
-       return rP(function() {
-         var ee;
-         const Pe = null === (ee = YP.userContextManager.peekCurrentUserContext()) || void 0 === ee ? void 0 : ee.signedInAccountId();
-         return void 0 === Pe || null === Pe
-       }())
-     }
- 
-     function CP(ee, Pe) {
+     function VE(EE) {
+       var mE;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L387-L391` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L223-L226) · [Before (L387-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L387-L391)

```diff
-         kind: Ne,
-         category: Me,
-         severity: qe,
-         text: ye,
-         files: Ye
+         prizes: XE,
+         piece: uE,
+         className: pE,
+         onOpen: UE
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L393-L429` → after: `L228-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L228-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L228-L256) · [Before (L393-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L393-L429)

```diff
-       if (!(Ne in Oe)) return "invalid";
-       if (!Oe[Ne].includes(Me)) return "badCategory";
-       if (! function(ee, Pe) {
-           return void 0 === Pe || null === Pe ? "bug" !== ee : ce.includes(Pe)
-         }(Ne, qe)) return "badSeverity";
-       if (ye.length < Pe.minTextLength) return "textTooShort";
-       if (ye.length > Pe.maxTextLength) return "textTooLong";
-       if (Ye.length > Pe.maxFiles) return "tooManyAttachments";
-       for (const te of Ye) {
-         if (!Pe.contentTypes.includes(te.type)) return "attachmentTypeNotAllowed";
-         if (te.size < 1) return "invalid";
-         if (te.size > Pe.maxFileBytes) return "attachmentTooLarge"
-       }
-       return null
-     }
-     async function fP(ee, Pe) {
- ... (21 more removed lines; see GitHub link above)
+       const {
+         t: DE
+       } = (0, lE.F)(), {
+         pack: qE,
+         cut: CE
+       } = GE(XE, uE), IE = "gloves" === uE ? function(EE) {
+         var mE, XE;
+         const uE = wE(EE);
+         return null !== (mE = null !== (XE = null === uE ? null : (0, HE.c)(uE)) && void 0 !== XE ? XE : (0, HE.e)("hands", FE)) && void 0 !== mE ? mE : (0, QE.i)(NE)
+       }(XE) : null !== (mE = null === qE ? null : (0, HE.c)(qE)) && void 0 !== mE ? mE : (0, QE.i)(NE), cE = OE()("TeamRaceArt", pE, {
+         TeamRaceArtFeet: CE
+       }), ME = (0, RE.jsx)("img", {
+         src: IE,
+         alt: "",
+         draggable: !1
+       });
+ ... (13 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L432-L467` → after: `L259-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L259-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L259-L271) · [Before (L432-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L432-L467)

```diff
-     function IP(ee) {
-       if (!(ee instanceof MP.b)) return {
-         ok: !1,
-         reason: "failed"
-       };
-       if (435 === ee.httpCode) {
-         const Pe = ee.responseBody,
-           Ne = function(ee) {
-             return "string" === typeof ee && PP.includes(ee)
-           }(null === Pe || void 0 === Pe ? void 0 : Pe.reason) ? Pe.reason : "invalid";
-         return "disabled" === Ne ? (function() {
-           const ee = oP();
-           UP = !0, ee && gP()
-         }(), {
-           ok: !1,
-           reason: Ne
- ... (20 more removed lines; see GitHub link above)
+     function YE(EE, mE) {
+       const {
+         topPack: XE,
+         restPack: uE
+       } = EE, OE = wE(EE);
+       return (0, pE.useMemo)((() => ({
+         cosmetics: nE({
+           topPack: XE,
+           restPack: uE,
+           hyperPack: OE
+         }, mE),
+         emote: null
+       })), [XE, uE, OE, mE])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L471-L472` → after: `L275-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L275-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L275-L292) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L471-L472)

```diff
-       return (0, YP.postJsonWithMetricsCookiesAndJsonResponse)(`${yP.clientSideServerUrls.indexUrl}/index/player-report/submit`, ee, {
-         retries: 0
+       let {
+         prizes: mE,
+         piece: XE,
+         name: uE
+       } = EE;
+       const OE = YE(mE, XE);
+       return (0, RE.jsx)("div", {
+         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
+         role: "img",
+         "aria-label": uE,
+         children: (0, RE.jsx)(zE.d, {
+           outfit: OE,
+           fallback: (0, RE.jsx)(VE, {
+             prizes: mE,
+             piece: XE,
+             className: "TeamRaceHeroWornFallback"
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L536-L546` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L296-L297) · [Before (L536-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L536-L546)

```diff
-     function cP() {
-       const [ee, Pe] = (0, Me.useState)(GP);
-       return (0, Me.useEffect)((() => {
-         const ee = () => {
-           Pe(GP())
-         };
-         return ee(), Ne = ee, TP.add(Ne), () => {
-           TP.delete(Ne)
-         };
-         var Ne
-       }), []), ee
+     function rE(EE, mE) {
+       return "gloves" === mE || "boots" === mE && (null !== EE.restPack || null === EE.topPack)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L561` → after: `L302-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L302-L307) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L561)

```diff
-         setApplySettingsCallback: Pe
+         prizes: mE,
+         piece: XE,
+         reveal: uE = !1,
+         onOpen: UE,
+         name: DE = "",
+         children: qE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L564-L695` → after: `L310-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L310-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L310-L334) · [Before (L564-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L564-L695)

```diff
-         clientEscMenuOptions: Ne
-       } = (0, Le.m)(["clientEscMenuOptions"]), [qe, ye] = (0, Me.useState)(!1), [Ye, te] = (0, Me.useState)(!1), [le, se] = (0, Me.useState)(6400), [Qe, xe] = (0, Me.useState)(3600), [Re, me] = (0, Me.useState)(!1), [he, ue] = (0, Me.useState)(!1);
- 
-       function He(ee) {
-         const Pe = "screenshot" === ee ? te : ye;
-         Pe(!0);
-         const Ne = Re ? "normals" : he ? "depth" : null;
-         yN.devTools.downloadScene(ee, {
-           width: le,
-           height: Qe,
-           colouring: Ne
-         }).catch((ee => {
-           console.error("Couldn't download the scene", ee)
-         })).finally((() => {
-           Pe(!1)
-         }))
- ... (116 more removed lines; see GitHub link above)
+         t: CE
+       } = (0, lE.F)(), IE = (0, pE.useRef)(null);
+       return (0, iE.d)(IE), (0, RE.jsxs)("div", {
+         className: OE()("TeamRaceHero", {
+           TeamRaceHeroReveal: uE
+         }),
+         children: [(0, RE.jsx)("div", {
+           ref: IE,
+           className: "TeamRaceRays",
+           "aria-hidden": !0
+         }), uE && (0, RE.jsx)(dE, {}), uE && rE(mE, XE) ? (0, RE.jsx)(kE, {
+           prizes: mE,
+           piece: XE,
+           name: DE
+         }) : (0, RE.jsx)(VE, {
+           prizes: mE,
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L699-L719` → after: `L338-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L338-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L338-L351) · [Before (L699-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L699-L719)

```diff
-     var sN = Ne(3982),
-       QN = Ne(5718),
-       xN = Ne(38726),
-       RN = Ne(4850),
-       LN = Ne(4866),
-       mN = Ne(2028),
-       hN = Ne(783),
-       uN = Ne(2855),
-       HN = Ne(3002),
-       XN = Ne(38733),
-       dN = Ne(2006),
-       VN = Ne(459),
-       FN = Ne(722),
-       SN = Ne(4155),
-       ZN = Ne(2784),
-       jN = Ne(6806),
- ... (5 more removed lines; see GitHub link above)
+ 
+     function dE() {
+       return (0, RE.jsx)("div", {
+         className: "TeamRaceBurst",
+         "aria-hidden": !0,
+         children: Array.from({
+           length: 8
+         }, ((EE, mE) => (0, RE.jsx)("span", {
+           style: {
+             transform: `rotate(${45*mE}deg)`
+           }
+         }, mE)))
+       })
+     }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L723` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L355) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L723)

```diff
-         preview: Pe
+         team: mE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L727-L734` → after: `L359-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L359-L364) · [Before (L727-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L727-L734)

```diff
-       } = (0, se.D)(), Me = (0, DN.k)(Pe, "store:retiredRankRefundText"), qe = Pe.premiumCurrency.toLocaleString();
-       return (0, tN.jsx)(tN.Fragment, {
-         children: Ne("store:retiredRankRefundText", {
-           time: Me,
-           amount: qe,
-           superFriendLimit: (0, KN.d)([FN.q.rank]),
-           friendLimit: (0, KN.d)([])
-         })
+       } = (0, lE.F)();
+       return (0, RE.jsxs)("span", {
+         className: OE()("TeamRaceBadge", fE(mE)),
+         children: [(0, RE.jsx)(LE.d, {
+           name: "award"
+         }), XE("teamRace:profileBadge")]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L739-L744` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L369) · [Before (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L739-L744)

```diff
-       WN.NotificationProvider.showAlertPopup({
-         title: ee,
-         textOpts: Pe,
-         confirmText: "general:ok",
-         unlockPointerKey: "retiredRankRefund"
-       })
+       return "rest" !== EE && (0, bE.k)(mE) ? "skin" : "boots"
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L748-L749` → after: `L373-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L373-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L373-L379) · [Before (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L748-L749)

```diff
-       const Me = Pe instanceof MP.b ? Pe.errorMessageForUser : null;
-       null === Me && console.error(`Retired rank refund: ${ee} failed:`, Pe), vN(null !== Me && void 0 !== Me ? Me : Ne)
+       return "gloves" === XE ? function(EE, mE) {
+         return null === mE ? EE("teamRace:skinGloves") : (0, jE.e)(mE)
+       }(EE, wE(mE)) : "boots" === XE ? function(EE, mE) {
+         return null === mE ? EE("teamRace:skinBoots") : (0, jE.e)(mE)
+       }(EE, mE.restPack) : function(EE, mE) {
+         return null === mE ? EE("teamRace:fullSkin") : (0, jE.e)(mE)
+       }(EE, mE.topPack)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L754` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L385-L387) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L754)

```diff
-         className: Pe
+         labelKey: mE,
+         gems: XE,
+         options: uE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L758-L795` → after: `L391-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L391-L398) · [Before (L758-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L758-L795)

```diff
-       } = (0, se.D)(), [qe, ye] = (0, Me.useState)(!1);
-       return (0, tN.jsx)(eN.i, {
-         className: Pe,
-         loading: qe,
-         analyticsClick: {
-           id: "store.retired_rank_refund"
-         },
-         onClick: () => {
-           ye(!0), async function() {
-             let ee;
-             try {
-               ee = await (0, zN.k)()
-             } catch (Pe) {
-               return void pN("loading the preview", Pe, "store:rankCheckFailed")
-             }
-             if (!0 === await WN.NotificationProvider.showPromptPopup({
- ... (22 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), [pE, UE = ""] = OE(mE, {
+         ...uE,
+         gems: mm
+       }).split(mm).map((EE => EE.replace(/^ | $/g, "\xa0")));
+       return (0, RE.jsxs)(RE.Fragment, {
+         children: [pE, void 0 === XE ? (0, RE.jsx)(hE.g, {}) : (0, RE.jsx)(hE.f, {
+           amount: XE
+         }), UE]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L798-L804` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L401-L404) · [Before (L798-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L798-L804)

```diff
-     var nN = Ne(4714),
-       UN = Ne(6798),
-       wN = Ne(6800);
-     var EN = Ne(6677),
-       TN = Ne(4857),
-       oN = Ne(10058);
-     var gN = Ne(10081);
+ 
+     function um(EE, mE) {
+       return null !== mE && mE <= EE.topPlaces ? "top" : null !== mE && mE <= EE.prizePlaces ? "skin" : "rest"
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L808` → after: `L409-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L409-L411) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L808)

```diff
-         className: Pe
+         race: uE,
+         team: OE,
+         openPrize: pE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L812-L829` → after: `L415-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L415-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L415-L467) · [Before (L812-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L812-L829)

```diff
-       } = (0, se.D)(), Me = function() {
-         const {
-           userContext: ee
-         } = (0, ye.d)(), {
-           superRankInfo: Pe
-         } = ee, Ne = (0, VN.uc)(Pe) ? Pe.tier : null, Me = null === Ne ? null : (0, FN.k)(Ne), qe = null === Me ? null : {
-           entitlementId: Me,
-           placementId: (0, SN.s)(FN.g.id).placementId
-         }, Ye = (0, oN.e)(qe, null !== Ne || ee.ranksMayChange);
-         return {
-           ...Ye,
-           tierId: null === Ye.subscription ? null : Ne
-         }
-       }();
-       return (0, tN.jsx)(gN.c, {
-         management: Me,
- ... (2 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), DE = uE.prizes[OE], qE = BE(UE, OE), CE = null === uE.result && uE.own.team === OE && uE.own.superGems > 0 ? tE(um(uE, uE.own.place), DE) : null, IE = (0, bE.k)(DE), cE = IE ? [{
+         piece: "skin",
+         title: UE("teamRace:topPlayers", {
+           places: uE.prizePlaces
+         })
+       }, {
+         piece: "boots",
+         title: UE("teamRace:everyoneElse", {
+           places: uE.prizePlaces
+         })
+       }] : [{
+         piece: "boots",
+         title: UE("teamRace:everyoneOnTeam", {
+           places: uE.prizePlaces
+         })
+       }];
+ ... (37 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L844-L870` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L481-L486) · [Before (L844-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L844-L870)

```diff
-         t: Pe,
-         selectedLanguage: Ne
-       } = (0, se.D)(), {
-         userContext: qe
-       } = (0, ye.d)(), {
-         superRankInfo: Ye
-       } = qe, te = (0, CN.usePurchasesAllowed)(), le = ee && ((0, VN.uc)(Ye) || qe.ranksMayChange) && te, {
-         accountId: Qe,
-         data: xe
-       } = (0, IN.i)(ON.d, le);
-       if ((0, Me.useEffect)((() => {
-           if (le) return ON.d.watchAccount(), ON.d.refreshOnPush(iN.d, "billing")
-         }), [le]), !le || !(0, VN.uc)(Ye) || null === xe || Qe !== qe.whamm) return null;
-       const Re = (0, FN.k)(Ye.tier),
-         Le = null === Re ? null : (0, aN.b)(xe, Re, Date.now());
-       if (null === Le) return null;
- ... (11 more removed lines; see GitHub link above)
+         t: qE
+       } = (0, lE.F)(), CE = Em(qE, mE, XE);
+       return (0, RE.jsxs)("button", {
+         type: "button",
+         className: OE()("TeamRaceTier", `TeamRaceTier-${XE}`, UE, {
+           TeamRaceTierOwn: pE
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L872-L873` → after: `L488-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L488-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L488-L540) · [Before (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L872-L873)

```diff
-         manageUrl: He
-       }
+         "aria-label": `${uE}: ${CE}. ${qE("teamRace:seePrize")}`,
+         onClick: () => {
+           DE(XE)
+         },
+         children: [(0, RE.jsx)(VE, {
+           prizes: mE,
+           piece: XE
+         }), (0, RE.jsxs)("div", {
+           className: "TeamRaceTierText",
+           children: [(0, RE.jsx)("span", {
+             className: "TeamRaceTierRank SmallTextBold",
+             children: uE
+           }), (0, RE.jsx)("span", {
+             className: "TeamRaceTierPrize",
+             children: CE
+           })]
+ ... (37 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L882-L886` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L545-L546) · [Before (L882-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L882-L886)

```diff
-         subscribable: Pe,
-         days: Ne,
-         price: qe,
-         buying: ye,
-         onBuyDays: Ye
+         prizes: mE,
+         openPrize: XE
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L890-L913` → after: `L550-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L550-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L550-L556) · [Before (L890-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L890-L913)

```diff
-       } = (0, se.D)(), [le, Qe] = (0, Me.useState)(CN.subscriptionsSold), xe = (0, eM.e)(Pe && le), Re = Pe && le && !xe;
-       return (0, tN.jsxs)(tN.Fragment, {
-         children: [Pe && (0, tN.jsx)("div", {
-           className: "AccountSettingsHyperRankSubscribe",
-           children: (0, tN.jsx)(PM.c, {
-             onOfferedChange: Qe,
-             source: "accountSettings"
-           })
-         }), Re && (0, tN.jsx)(eM.b, {
-           days: Ne,
-           price: qe,
-           disabled: ye,
-           onClick: Ye
-         }), !Re && (0, tN.jsxs)(eN.m, {
-           className: MM()("AccountSettingsHyperRankProlong", {
-             GemSalientB: xe
- ... (8 more removed lines; see GitHub link above)
+       } = (0, lE.F)();
+       return (0, RE.jsx)(pm, {
+         prizes: mE,
+         piece: "gloves",
+         title: uE("teamRace:hyperPiece"),
+         className: "TeamRaceHyperPiece",
+         onOpen: XE
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L916-L919` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L559-L561) · [Before (L916-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L916-L919)

```diff
-     var yM = Ne(1623),
-       YM = Ne(38744),
-       tM = Ne(5650),
-       lM = Ne(4214);
+     var Dm = XE(2001),
+       qm = XE(4915),
+       Cm = XE(5044);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L921` → after: `L563-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L563-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L563-L569) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L921)

```diff
-     function sM() {
+     function Im(EE) {
+       let {
+         race: mE,
+         team: XE,
+         piece: uE,
+         back: pE
+       } = EE;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L924-L929` → after: `L572-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L572-L574) · [Before (L924-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L924-L929)

```diff
-       } = (0, se.D)(), {
-         data: Pe,
-         failed: Ne
-       } = (0, IN.i)(tM.c, !0);
-       return 0 === (null === Pe || void 0 === Pe ? void 0 : Pe.length) || null === Pe && !Ne ? null : (0, tN.jsxs)("div", {
-         className: "SettingBox AccountSettingsPaymentHistory",
+       } = (0, lE.F)(), DE = mE.prizes[XE], qE = BE(UE, XE), CE = YE(DE, uE), IE = (0, bE.k)(DE), cE = uE === (IE ? "skin" : "boots");
+       return (0, RE.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L931-L939` → after: `L576-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L576-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L576-L602) · [Before (L931-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L931-L939)

```diff
-           className: "AccountSettingsLabel",
-           children: ee("paymentHistory:title")
-         }), null === Pe && Ne && (0, tN.jsx)("div", {
-           className: "AccountSettingsPaymentHistoryError",
-           children: ee("paymentHistory:loadFailed")
-         }), null !== Pe && (0, tN.jsx)("ul", {
-           className: "PaymentHistoryList",
-           children: Pe.map((Pe => (0, tN.jsxs)("li", {
-             className: "PaymentHistoryEntry",
+           className: "PremiumCurrencyPurchaseTitle SmallTextBold",
+           children: Em(UE, DE, uE)
+         }), (0, RE.jsxs)("div", {
+           className: "TeamRacePrizeDetailStage",
+           children: [(0, RE.jsx)(zE.d, {
+             outfit: CE
+           }), vE(DE, uE) && (0, RE.jsx)("div", {
+             className: "TeamRaceArtComing SmallTextBold",
+             children: UE("teamRace:artComingSoon")
+           })]
+         }), null === mE.result && (0, RE.jsxs)("div", {
+           className: "TeamRacePrizeDetailWho SmallTextBold",
+           children: ["boots" === uE && UE(IE ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
+             team: qE
+           }), "boots" === uE && (0, RE.jsx)("span", {
+             children: UE("teamRace:bootsLosingTop", {
+ ... (11 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L941-L948` → after: `L604-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L604-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L604-L613) · [Before (L941-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L941-L948)

```diff
-               entry: Pe
-             }), (0, tN.jsxs)("div", {
-               className: "PaymentHistoryEntryText",
-               children: [(0, tN.jsx)("div", {
-                 children: (0, lM.j)(ee, Pe)
-               }), (0, tN.jsxs)("div", {
-                 className: "PaymentHistoryEntryDate",
-                 children: [new Date(Pe.at).toLocaleDateString(), "number" === typeof Pe.orderId && ` \xb7 ${ee("paymentHistory:order",{orderId:Pe.orderId})}`]
+               className: "TeamRacePrizeDetailBadgeIcon",
+               name: "award"
+             }), (0, RE.jsxs)("span", {
+               className: "TeamRacePrizeDetailBadgeText",
+               children: [(0, RE.jsx)("span", {
+                 className: "TeamRacePrizeDetailBadgeName",
+                 children: UE("teamRace:profileBadge")
+               }), UE("teamRace:badgeGoesTo", {
+                 team: qE,
+                 places: mE.topPlaces
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L951` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L616-L620) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L951)

```diff
-           }, (0, tM.b)(Pe))))
+           })]
+         }), (0, RE.jsx)(eE.V, {
+           className: "TeamRaceAction",
+           onClick: pE,
+           children: UE("teamRace:back")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L965-L966` → after: `L625-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L625-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L625-L639) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L965-L966)

```diff
-     function dM() {
-       return QM.h ? (0, tN.jsx)(VM, {}) : null
+     function cm(EE, mE) {
+       const [XE, uE] = (0, pE.useState)(null);
+       return [null === XE ? null : (0, RE.jsx)(Im, {
+         race: EE,
+         team: XE.team,
+         piece: XE.piece,
+         back: () => {
+           uE(null)
+         }
+       }), function(EE) {
+         uE({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mE,
+           piece: EE
+         })
+       }]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L969-L970` → after: `L642-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L642-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L642-L645) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L969-L970)

```diff
-     function VM() {
-       var ee;
+     function Lm(EE) {
+       let {
+         race: mE
+       } = EE;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L973-L1051` → after: `L648-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L648-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L648-L664) · [Before (L973-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L973-L1051)

```diff
-       } = (0, se.D)(), {
-         data: Ne,
-         failed: Me
-       } = (0, xM.h)(), qe = (0, oN.e)(RM.h, !0), ye = null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.active) && void 0 !== ee ? ee : [], Ye = null !== Ne && (Ne.ownedCores > 0 || ye.length > 0) || null !== qe.subscription && (null !== Ne || Me), te = null !== Ne && qe. … [truncated]
-       return Ye || null !== le ? (0, tN.jsxs)("div", {
-         className: "SettingBox AccountSettingsMemberCores",
-         children: [(0, tN.jsxs)("div", {
-           className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
-           children: [(0, tN.jsx)(HM.c, {}), Pe("memberCores:planName"), null !== Ne && Ne.ownedCores > 0 && (0, tN.jsxs)("div", {
-             className: "AccountSettingsMemberCoresFree",
-             children: ["(", Pe("memberCores:freeCount", {
-               free: String(Ne.freeCores),
-               owned: String(Ne.ownedCores)
-             }), ")"]
-           })]
-         }), null !== le && (0, tN.jsxs)(tN.Fragment, {
- ... (63 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         team: uE,
+         place: OE,
+         prizeCutoff: pE,
+         superGems: UE
+       } = mE.own, DE = BE(XE, uE);
+       if (null !== mE.result) return null;
+       if (UE > 0 && "rest" !== um(mE, OE) || null === pE) return null;
+       const qE = Math.max(pE - UE + 1, 1);
+       return (0, RE.jsx)("span", {
+         className: "TeamRaceStanding",
+         children: (0, RE.jsx)(Xm, {
+           labelKey: "teamRace:gemsToTopPlayers",
+           gems: qE,
+           options: {
+             team: DE,
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1053-L1056` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L666) · [Before (L1053-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1053-L1056)

```diff
-         }),
-         middleScreenPopupClassName: "GiftCardRedeemPopup",
-         ignoreBackgroundPress: !0,
-         unlockPointerKey: "GiftCardRedeemPopup"
+         })
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1059-L1096` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L669-L670) · [Before (L1059-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1059-L1096)

```diff
- 
-     function KM() {
-       const {
-         t: ee
-       } = (0, se.D)();
-       return (0, SM.h)() ? (0, tN.jsxs)("div", {
-         className: "SettingBox",
-         children: [(0, tN.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: ee("giftCardRedeem:settingsLabel")
-         }), (0, tN.jsx)(FM.d, {
-           onClick: jM,
-           children: ee("giftCardRedeem:link")
-         })]
-       }) : null
-     }
- ... (22 more removed lines; see GitHub link above)
+     const Mm = -1,
+       em = ["gold", "silver", "bronze"];
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1100-L1101` → after: `L674-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L674-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L674-L681) · [Before (L1100-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1100-L1101)

```diff
-         warnings: Pe,
-         subscriptions: Ne
+         race: mE,
+         team: XE,
+         row: uE,
+         rowKey: pE,
+         open: UE,
+         toggle: DE,
+         openPrize: qE,
+         rowRef: CE
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1105-L1127` → after: `L685-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L685-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L685-L708) · [Before (L1105-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1105-L1127)

```diff
-       } = (0, se.D)();
-       return (0, tN.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [Pe.map((ee => (0, tN.jsx)("div", {
-           className: "DeleteAccountSubtitleWarning",
-           children: Me(ee)
-         }, ee))), null === Ne && (0, tN.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
-           children: Me("auth:deleteAccountSubscriptionsLoadFailed")
-         }), null !== Ne && Ne.length > 0 && (0, tN.jsxs)(tN.Fragment, {
-           children: [(0, tN.jsx)("div", {
-             className: "DeleteAccountSubtitleNote",
-             children: Me("auth:deleteAccountStoreSubscriptions")
-           }), (0, tN.jsx)(AM.c, {
-             className: "DeleteAccountSubtitleLinks",
-             links: Ne.map((ee => {
- ... (7 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         place: cE,
+         superGems: ME,
+         isOwn: eE,
+         player: AE
+       } = uE, PE = um(mE, cE), oE = null !== cE && cE <= em.length ? em[cE - 1] : null, JE = null === mE.result, TE = mE.prizes[XE], yE = tE(PE, TE), bE = BE(IE, XE), HE = OE()("SeasonGiftingRow", {
+         SeasonGiftingRowOwn: eE,
+         SeasonGiftingOwnRow: null === AE
+       }), jE = (0, RE.jsxs)(RE.Fragment, {
+         children: [(0, RE.jsx)("span", {
+           className: OE()("SeasonGiftingRank", {
+             TeamRaceMedal: null !== oE
+           }, null !== oE && `TeamRaceMedal-${oE}`),
+           children: null === cE ? "-" : cE.toLocaleString()
+         }), null === AE ? (0, RE.jsx)("span", {
+           className: "SeasonGiftingPlayer",
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1129` → after: `L710-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L710-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L710-L779) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1129)

```diff
-             }))
+             },
+             showLocation: !1,
+             opensProfileCard: !JE
+           })
+         }), (0, RE.jsx)(hE.f, {
+           className: "SeasonGiftingRowGems SmallTextBold",
+           amount: ME
+         })]
+       });
+       return (0, RE.jsxs)("li", {
+         ref: CE,
+         className: OE()("TeamRaceRow", {
+           TeamRaceRowOpen: UE,
+           TeamRaceRowBadgePlace: "top" === PE,
+           TeamRaceRowLastBadgePlace: cE === mE.topPlaces
+         }),
+ ... (54 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1137` → after: `L787-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L787-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L787-L795) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1137)

```diff
-         deletion: Pe
+         race: mE,
+         teamState: XE,
+         share: uE,
+         lists: UE,
+         shown: DE,
+         openPrize: qE,
+         openKey: CE,
+         setOpenKey: IE,
+         scrollMemory: cE
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1165-L1225` → after: `L799-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L799-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L799-L833) · [Before (L1165-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1165-L1225)

```diff
-       } = (0, se.D)(), [qe, Ye] = (0, Me.useState)(!1), [te, Qe] = (0, Me.useState)(null), [xe, Re] = (0, Me.useState)(null), me = (0, pM.d)(), he = Pe || qe, ue = qe || Pe && (null === xe || void 0 === xe ? void 0 : xe.account) === ee.whamm;
-       return (0, tN.jsxs)("div", {
-         className: "AccountSettingsDeleteAccount",
-         children: [(0, tN.jsxs)(FM.d, {
-           onClick: async function() {
-             if (!qe) {
-               Ye(!0);
-               try {
-                 const Pe = await async function() {
-                   const [Pe, Me] = await Promise.all([(0, cN.d)(), gM(ee)]);
-                   if (!me.current) return WM.e.ok();
-                   const qe = (0, kM.d)(ee.getPlayerName(), !le.featureFlags.canSeeRealPlayerNames);
-                   if (!0 !== await WN.NotificationProvider.showPromptPopup({
-                       title: "auth:deleteAccountPopupTitleNamed",
-                       textOpts: {
-                         title: {
- ... (45 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         team: ME,
+         top: eE
+       } = XE, AE = EE => {
+         IE(ME, CE === EE ? null : EE)
+       }, PE = "loaded" === UE, oE = PE && eE.some((EE => EE.isOwn)), JE = PE && mE.own.team === ME && !oE && mE.own.superGems > 0, TE = (0, pE.useRef)(null), yE = (0, pE.useRef)(null), bE = (0, pE.useRef)(!1);
+       return (0, pE.useEffect)((() => {
+         const EE = TE.current,
+           mE = yE.current;
+         if (bE.current || null === EE || 0 === EE.clientHeight) return;
+         const XE = cE[ME];
+         null !== XE ? (EE.scrollTop = XE, bE.current = !0) : null !== mE && (EE.scrollTop = mE.offsetTop - EE.offsetTop - EE.clientHeight / 2, bE.current = !0)
+       }), [oE, DE, PE, cE, ME]), (0, RE.jsxs)("section", {
+         className: OE()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", fE(ME)),
+         children: [(0, RE.jsxs)("h2", {
+           className: "SeasonGiftingCardTitle",
+ ... (19 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1227-L1233` → after: `L835-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L835-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L835-L869) · [Before (L1227-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1227-L1233)

```diff
-           className: "AccountSettingsDeleteAccountLink",
-           disabled: he,
-           children: [Ne("auth:deleteAccount"), ue ? (0, tN.jsx)("span", {
-             className: "DeletingAccountLoader",
-             children: (0, tN.jsx)(NN.b, {})
-           }) : (0, tN.jsx)(PN.b, {
-             name: "arrow-up-right-from-square"
+           children: eE.map((EE => (0, RE.jsx)(Am, {
+             race: mE,
+             team: ME,
+             row: {
+               place: EE.place,
+               superGems: EE.superGems,
+               isOwn: EE.isOwn,
+               player: EE.player
+             },
+             rowKey: EE.place,
+             open: CE === EE.place,
+             toggle: AE,
+             openPrize: qE,
+             rowRef: EE.isOwn ? yE : void 0
+           }, EE.place)))
+         }), JE && (0, RE.jsxs)("div", {
+ ... (19 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1242-L1262` → after: `L875-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L875-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L875-L879) · [Before (L1242-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1242-L1262)

```diff
-     function oM(ee, Pe) {
-       const Ne = ee ? ["auth:deleteAccountPromptWarning"] : [Pe ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
-       return (0, de.isDiscordClient)() ? [...Ne, "auth:discordActivityKickWarning"] : Ne
-     }
-     async function gM(ee) {
-       try {
-         const {
-           accountCreatedAt: Pe
-         } = await (0, JM.m)(dN.c.getPlayerProfile(ee, {
-           lowerCaseName: ee.getPlayerName().toLowerCase()
-         }), 5e3, "The player's profile got no answer in 5 s");
-         return null !== Pe && Date.now() - Pe >= 7 * VN.i
-       } catch (Pe) {
-         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Pe), !0
-       }
-     }
- ... (5 more removed lines; see GitHub link above)
+     function om(EE) {
+       let {
+         race: mE,
+         lists: XE
+       } = EE;
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1265-L1281` → after: `L882-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L882-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L882-L902) · [Before (L1265-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1265-L1281)

```diff
-       } = (0, se.D)(), {
-         data: Pe,
-         failed: Ne
-       } = (0, IN.i)(GM.c, !0), Me = null === Pe ? null : (0, GM.d)(Pe);
-       return (0, tN.jsxs)("div", {
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, tN.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: ee("settingsMenu:blockedAndIgnoredPlayers")
-         }), null === Me && !Ne && (0, tN.jsx)(NN.b, {}), null === Me && Ne && (0, tN.jsxs)("div", {
-           className: "BlockedAndIgnoredPlayersError",
-           children: [ee("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, tN.jsx)(eN.e, {
-             className: "SmallTextLight",
-             onClick: () => {
-               GM.c.refresh()
-             },
- ... (1 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), [UE, DE] = (0, pE.useState)(mE.own.team), [qE, CE] = cm(mE, mE.own.team), [IE, cE] = (0, pE.useState)({
+         sun: null,
+         moon: null
+       }), LE = (EE, mE) => {
+         cE((XE => ({
+           ...XE,
+           [EE]: mE
+         })))
+       }, ME = (0, pE.useRef)({
+         sun: null,
+         moon: null
+       }), eE = gE(mE);
+       return null !== qE ? qE : (0, RE.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
+         children: [(0, RE.jsxs)("div", {
+           className: "TeamRaceHead",
+ ... (5 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1283-L1288` → after: `L904-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L904-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L904-L909) · [Before (L1283-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1283-L1288)

```diff
-         }), 0 === (null === Me || void 0 === Me ? void 0 : Me.length) && (0, tN.jsx)("div", {
-           className: "BlockedAndIgnoredPlayersEmpty",
-           children: ee("settingsMenu:noBlockedOrIgnoredPlayers")
-         }), null !== Me && Me.length > 0 && (0, tN.jsx)("ul", {
-           className: "BlockedAndIgnoredPlayersList",
-           children: Me.map((Pe => {
+         }), (0, RE.jsx)(Cm.c, {
+           className: "TeamRaceTabs",
+           ariaLabel: uE("teamRace:teamTabs"),
+           value: UE,
+           onChange: DE,
+           options: mE.teams.map(((EE, mE) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1290-L1291` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L911) · [Before (L1290-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1290-L1291)

```diff
-               name: Ne,
-               exclusion: Me
+               team: XE
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1293-L1308` → after: `L913-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L913-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L913-L922) · [Before (L1293-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1293-L1308)

```diff
-             const qe = BM.i[Me];
-             return (0, tN.jsxs)("li", {
-               className: "BlockedAndIgnoredPlayer",
-               children: [(0, tN.jsx)("div", {
-                 className: "BlockedAndIgnoredPlayerName",
-                 children: Ne
-               }), (0, tN.jsx)(eN.i, {
-                 className: "SmallTextLight",
-                 onClick: () => {
-                   (0, rM.f)(qe, Ne, {
-                     chatMessage: null
-                   })
-                 },
-                 children: ee(BM.m[qe].text)
-               })]
-             }, Ne)
+             return {
+               value: XE,
+               label: (0, RE.jsxs)(RE.Fragment, {
+                 children: [(0, RE.jsx)(KE, {
+                   team: XE
+                 }), " ", uE("teamRace:share", {
+                   share: eE[mE]
+                 })]
+               })
+             }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1313-L1382` → after: `L945-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L945-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L945-L948) · [Before (L1313-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1313-L1382)

```diff
-     const fM = (0, Me.memo)((function(ee) {
-       var Pe;
-       let {
-         inGame: Ne
-       } = ee;
-       const {
-         t: qe,
-         selectedLanguage: Ye
-       } = (0, se.D)(), {
-         hideSocialLocationFrom: te
-       } = (0, Le.m)(["hideSocialLocationFrom"]), Qe = (0, CN.usePurchasesAllowed)(), xe = (0, zM.k)();
-       (0, TN.h)();
-       const Re = (0, sN.d)(),
-         {
-           userContext: he,
-           isUserContextUpdating: ue
- ... (54 more removed lines; see GitHub link above)
+     var Jm = XE(7172),
+       Tm = XE(7180);
+ 
+     function ym(EE) {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1384-L1560` → after: `L950-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L950-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L950-L952) · [Before (L1384-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1384-L1560)

```diff
-         const ee = setInterval(Re, 1e3);
-         return () => {
-           clearInterval(ee)
-         }
-       }), [Re]), (0, Me.useEffect)((() => {
-         if (!fe || ue) return;
-         let ee = !1;
-         return Ce(!0), re([]), dN.c.getPlayerProfile(he, {
-           lowerCaseName: he.getPlayerName().toLowerCase()
-         }).then((Pe => {
-           ee || re(Pe.socialLinks)
-         })).catch((ee => {
-           console.error("Failed to load social links", ee)
-         })).finally((() => {
-           ee || Ce(!1)
-         })), () => {
- ... (161 more removed lines; see GitHub link above)
+         EE && qE.soundManager.play("exp_levelup", .6)
+       }), [EE])
+     }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1562-L1571` → after: `L954-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L954-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L954-L962) · [Before (L1562-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1562-L1571)

```diff
-     function eq() {
-       const {
-         t: ee
-       } = (0, se.D)();
-       return (0, cM.m)("localPlayerAlive") ? (0, tN.jsx)(aM.b, {
-         icon: "camera-alt",
-         title: ee("screenshotMode:title"),
-         sub: ee("screenshotMode:entrySub"),
-         onClick: bM.d
-       }) : null
+     function bm(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       UE.NotificationProvider.showCustomPopup({
+         body: EE,
+         middleScreenPopupClassName: OE()("PremiumCurrencyPurchasePopup TeamRacePopup", {
+           TeamRacePopupWide: mE
+         }),
+         unlockPointerKey: "teamRace"
+       })
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1577-L1594` → after: `L965-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L965-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L965-L969) · [Before (L1577-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1577-L1594)

```diff
-     function qq() {
-       const {
-         state: ee
-       } = (0, Nq.B)();
-       return (0, Mq.i)() && (0, Nq.j)(ee) ? (0, tN.jsxs)("div", {
-         className: "SettingBox SettingsGamePicks",
-         children: [(0, tN.jsx)("span", {
-           className: "SliderText",
-           children: "Your game picks"
-         }), (0, tN.jsx)(eN.e, {
-           onClick: () => {
-             var ee, Pe;
-             me.h.close();
-             (null !== (ee = null === (Pe = (0, Mq.p)()) || void 0 === Pe ? void 0 : Pe.changePicks) && void 0 !== ee ? ee : Nq.n)()
-           },
-           children: "Change"
- ... (2 more removed lines; see GitHub link above)
+     function Hm(EE, mE) {
+       null !== EE.result ? ((0, Jm.g)("result", EE.raceId, mE), hm(EE, EE.result, !0)) : (0, Jm.e)("intro", EE.raceId, mE) ? jm(EE) : ((0, Jm.g)("intro", EE.raceId, mE), bm((mE => (0, RE.jsx)(Qm, {
+         race: EE,
+         close: mE
+       }))))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1599` → after: `L973-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L973-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L973-L998) · [Before (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1599)

```diff
-       if (null !== ee && "site" !== ee) return Pe("disableChat" === ee ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
+       let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       bm((uE => (0, RE.jsx)(Bm, {
+         race: EE,
+         result: mE,
+         close: uE,
+         sting: XE
+       })))
+     }
+ 
+     function jm(EE) {
+       bm((mE => (0, RE.jsx)(sm, {
+         opened: EE,
+         close: mE
+       })))
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1601` → after: `L1000-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1000-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1000-L1001) · [Before (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1601)

```diff
-     const tq = (0, Me.memo)((function(ee) {
+ 
+     function Qm(EE) {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1603` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1003-L1004) · [Before (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1603)

```diff
-         inGame: Pe
+         race: mE,
+         close: XE
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1608-L1629` → after: `L1009-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1009-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1009-L1022) · [Before (L1608-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1608-L1629)

```diff
-       } = (0, se.D)(), {
-         clientEscMenuOptions: qe,
-         showDebugOverlay: ye,
-         isTouchScreen: Ye
-       } = (0, Le.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Qe = (0, te.j)("hideCoordinates"), xe = (0, OM.h)();
-       let Re = "settingsMenu:showCoordinates",
-         me = "settingsMenu:showChunkCoordinates";
- 
-       function he(ee) {
-         const Pe = new Intl.DisplayNames([ee], {
-           type: "language"
-         }).of(ee);
-         return Pe.charAt(0).toUpperCase() + Pe.slice(1)
-       }
-       return Qe && (Re = "settingsMenu:showCoordinatesHidden", me = "settingsMenu:showChunkCoordinatesHidden"), (0, tN.jsxs)("div", {
-         className: "SettingsMenuRightInner",
- ... (6 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), UE = mE.own.team, DE = BE(uE, UE), [qE, CE] = cm(mE, UE);
+       if (ym(!0), null !== qE) return qE;
+       const IE = EE => (0, lE.e)(pE.code, "teamRace:dates", EE, {
+         day: "numeric",
+         month: "short"
+       });
+       return (0, RE.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+         children: [(0, RE.jsx)("div", {
+           className: "TeamRaceKicker SmallTextBold",
+           children: uE("teamRace:dates", {
+             from: IE(mE.startsAtMs),
+             to: IE(mE.endsAtMs)
+           })
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1631-L1677` → after: `L1024-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1024-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1024-L1034) · [Before (L1631-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1631-L1677)

```diff
-           className: "SettingBox",
-           children: [(0, tN.jsx)("div", {
-             className: "SliderText SettingsMenuLanguageLabel",
-             children: Ne("settingsMenu:language")
-           }), (0, tN.jsx)(iM.d, {
-             options: Object.entries(se.n).map((ee => {
-               let [Pe, Ne] = ee;
-               return {
-                 label: (0, tN.jsxs)("div", {
-                   className: "SettingsMenuLanguageOption",
-                   children: [(0, tN.jsx)("img", {
-                     src: Ne.flagImg,
-                     alt: "flag"
-                   }), (0, tN.jsxs)("span", {
-                     children: [he(Pe), " ", (0, tN.jsxs)("span", {
-                       className: "SettingsMenuLanguageOptionCode",
- ... (31 more removed lines; see GitHub link above)
+           className: OE()("TeamRaceReveal", fE(UE)),
+           children: [(0, RE.jsxs)("div", {
+             className: "TeamRaceRevealEmblem",
+             children: [(0, RE.jsx)(dE, {}), (0, RE.jsx)(sE.c, {
+               team: UE,
+               large: !0
+             })]
+           }), (0, RE.jsx)("div", {
+             className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
+             children: uE("teamRace:yourTeam", {
+               team: DE
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1744-L1750` → after: `L1037-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1037-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1037-L1056) · [Before (L1744-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1744-L1750)

```diff
-         }), (0, tN.jsx)(qN.d, {
-           label: Ne("settingsMenu:legacyNavigationBar"),
-           checked: qe.legacyNavigationBar,
-           onClick: ee => {
-             Le.d.setClientEscMenuOptions({
-               legacyNavigationBar: ee
-             })
+         }), (0, RE.jsx)(WE, {
+           race: mE
+         }), (0, RE.jsx)("div", {
+           className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
+           children: (0, RE.jsx)(Xm, {
+             labelKey: "teamRace:mostWins"
+           })
+         }), (0, RE.jsx)("div", {
+           className: "TeamRaceLine",
+           children: uE("teamRace:howItScores", {
+             team: DE
+           })
+         }), (0, RE.jsx)(Om, {
+           race: mE,
+           team: UE,
+           openPrize: CE
+ ... (4 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1752` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1058) · [Before (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1752)

```diff
-           circleInfoText: Ne("settingsMenu:legacyNavigationBarInfo")
+           children: uE("teamRace:letsGo")
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1755` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1061) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1755)

```diff
-     }));
+     }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1758-L1760` → after: `L1064-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1064-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1064-L1068) · [Before (L1758-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1758-L1760)

```diff
-       return `${Math.round(100*ee)}%`
-     }
-     const sq = (0, Me.memo)((function() {
+       let {
+         race: mE,
+         close: XE,
+         from: uE
+       } = EE;
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1763-L1806` → after: `L1071-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1071-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1071-L1088) · [Before (L1763-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1763-L1806)

```diff
-       } = (0, se.D)(), {
-         soundVolume: Pe,
-         musicVolume: Ne,
-         clientEscMenuOptions: Me
-       } = (0, Le.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
-       return (0, tN.jsxs)("div", {
-         className: "SettingsMenuRightInner",
-         children: [(0, tN.jsxs)("div", {
-           className: "SettingBoxGroup",
-           children: [(0, tN.jsx)(qN.i, {
-             name: ee("settingsMenu:musicVolume"),
-             min: 0,
-             max: 1,
-             step: .01,
-             initValue: Ne,
-             onChange: ee => {
- ... (28 more removed lines; see GitHub link above)
+       } = (0, lE.F)();
+       return (0, RE.jsxs)(eE.V, {
+         className: "TeamRaceLeaderboardLink",
+         analyticsClick: {
+           id: "team_race.leaderboard",
+           value: uE
+         },
+         onClick: () => {
+           XE(),
+             function(EE) {
+               bm((() => (0, RE.jsx)(zm, {
+                 opened: EE
+               })), !0)
+             }(mE)
+         },
+         children: [(0, RE.jsx)(LE.d, {
+ ... (2 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1808-L1816` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1090) · [Before (L1808-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1808-L1816)

```diff
-     }));
-     var Qq = Ne(1112),
-       xq = Ne(3213),
-       Rq = Ne(3201);
-     const Lq = {
-       app: "notificationSettings:pushTargetsApp",
-       browser: "notificationSettings:pushTargetsBrowser",
-       msnPlay: "notificationSettings:pushTargetsMsnPlay"
-     };
+     }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1818` → after: `L1092-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1092-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1092-L1096) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1818)

```diff
-     function mq() {
+     function im(EE) {
+       let {
+         race: mE,
+         close: XE
+       } = EE;
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1821-L1839` → after: `L1099-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1099-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1099-L1103) · [Before (L1821-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1821-L1839)

```diff
-       } = (0, se.D)(), Pe = (0, pM.d)(), {
-         mobilePushNotificationsCanAsk: Ne
-       } = (0, Le.m)(["mobilePushNotificationsCanAsk"]), [qe, ye] = (0, Me.useState)(null), [Ye, te] = (0, Me.useState)(!1), [le, Qe] = (0, Me.useState)(null), [xe, Re] = (0, Me.useState)(!1), me = (0, Me.useCallback)((() => {
-         (0, xq.e)().then((ee => {
-           Pe.current && (ye(ee), te(!1))
-         })).catch((ee => {
-           console.error("Failed to load push notification targets:", ee), Pe.current && te(!0)
-         }))
-       }), [Pe]), he = (0, Me.useCallback)((() => {
-         (0, Rq.e)().then((ee => {
-           Pe.current && Qe((() => ee))
-         }))
-       }), [Pe]);
-       (0, Me.useEffect)((() => {
-         me()
-       }), [me]), (0, Me.useEffect)((() => {
- ... (3 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         team: pE,
+         superGems: UE,
+         place: DE
+       } = mE.own, qE = BE(uE, pE);
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1841-L1857` → after: `L1105-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1105-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1105-L1120) · [Before (L1841-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1841-L1857)

```diff
-         className: "SettingBox PushNotificationSettings",
-         children: [(0, tN.jsx)("div", {
-           className: "SliderText",
-           children: ee("notificationSettings:pushNotifications")
-         }), null === qe && Ye && (0, tN.jsx)("div", {
-           className: "PushNotificationSettingsText",
-           children: ee("notificationSettings:pushTargetsLoadFailed")
-         }), null !== qe && 0 === He.length && (0, tN.jsx)("div", {
-           className: "PushNotificationSettingsText",
-           children: ee("notificationSettings:pushTargetsNone")
-         }), He.length > 0 && (0, tN.jsx)("ul", {
-           className: "PushNotificationSettingsTargets",
-           children: He.map((Pe => {
-             var Ne;
-             return (0, tN.jsx)("li", {
-               children: ee(Lq[Pe], {
- ... (1 more removed lines; see GitHub link above)
+         className: OE()("TeamRaceYou SmallTextBold", fE(pE)),
+         children: [(0, RE.jsxs)("span", {
+           className: "TeamRaceYouScore",
+           children: [(0, RE.jsx)(sE.c, {
+             team: pE
+           }), 0 === UE && uE("teamRace:yourTeam", {
+             team: qE
+           }), UE > 0 && (0, RE.jsxs)(RE.Fragment, {
+             children: [(0, RE.jsx)(Xm, {
+               labelKey: "teamRace:yourScore",
+               gems: UE
+             }), null !== DE && (0, RE.jsx)("span", {
+               className: "TeamRacePlace",
+               children: uE("teamRace:placeOnTeam", {
+                 place: DE.toLocaleString(),
+                 team: qE
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1859-L1871` → after: `L1122-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1122-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1122-L1129) · [Before (L1859-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1859-L1871)

```diff
-             }, Pe)
-           }))
-         }), null !== le && (0, tN.jsx)(eN.e, {
-           className: "PushNotificationSettingsButton",
-           loading: xe,
-           onClick: () => {
-             Re(!0), le().catch((ee => {
-               console.error("Failed to turn on push notifications:", ee)
-             })).finally((() => {
-               Pe.current && (Re(!1), he())
-             }))
-           },
-           children: ee("notificationSettings:pushTurnOn")
+             })]
+           })]
+         }), (0, RE.jsx)(Sm, {
+           race: mE,
+           close: XE,
+           from: "panel"
+         }), (0, RE.jsx)(Lm, {
+           race: mE
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1937-L1938` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1136-L1137) · [Before (L1937-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1937-L1938)

```diff
-         setting: Pe,
-         value: Ne
+         opened: mE,
+         close: XE
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1942-L2016` → after: `L1141-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1141-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1141-L1151) · [Before (L1942-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L1942-L2016)

```diff
-       } = (0, se.D)(), ye = (0, pM.d)(), [Ye, te] = (0, Me.useState)(null), [le, Qe] = (0, Me.useState)(!1), [xe, Re] = (0, Me.useState)(null);
-       return (0, Me.useEffect)((() => {
-         "remindersOn" === Pe && (0, Rq.e)().then((ee => {
-           ye.current && Re((() => ee))
-         }), (ee => {
-           console.error("Couldn't tell whether this device can take push notifications:", ee)
-         }))
-       }), [Pe, ye]), (0, tN.jsx)(qN.d, {
-         className: MM()({
-           DailyDropSettingFailed: le
-         }),
-         label: qe(Zq[Pe].label),
-         checked: null !== Ye && void 0 !== Ye ? Ye : Ne,
-         note: le ? qe("dailyDrop:settingFailed") : void 0,
-         onClick: ee => {
-           null === Ye && (te(ee), Qe(!1), ee && null !== xe && xe().catch((ee => {
- ... (59 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), OE = function(EE) {
+         const mE = (0, Tm.e)(!0);
+         return "loaded" === mE.status && mE.race.raceId === EE.raceId ? mE.race : EE
+       }(mE), [pE, UE] = cm(OE, OE.own.team);
+       return null !== pE ? pE : (0, RE.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+         children: [(0, RE.jsxs)("div", {
+           className: "TeamRaceHead",
+           children: [(0, RE.jsx)("div", {
+             className: "PremiumCurrencyPurchaseTitle SmallTextBold",
+             children: uE("teamRace:title")
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L2018-L2019` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1153) · [Before (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L2018-L2019)

```diff
-             setting: "hidden",
-             value: Me.hidden
+             race: OE
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L2021-L2103` → after: `L1155-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1155-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1155-L1184) · [Before (L2021-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L2021-L2103)

```diff
-         }), (0, tN.jsx)(mq, {})]
-       })
-     }));
-     var zq = Ne(923),
-       Wq = Ne(1024),
-       kq = Ne(1074),
-       Dq = Ne(5822),
-       Jq = Ne(5818),
-       vq = Ne(29),
-       pq = Ne(1150),
-       Aq = Ne(1167),
-       nq = Ne(1159);
- 
-     function Uq() {
-       const {
-         t: ee
- ... (67 more removed lines; see GitHub link above)
+         }), (0, RE.jsx)(WE, {
+           race: OE
+         }), (0, RE.jsx)("div", {
+           className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
+           children: (0, RE.jsx)(Xm, {
+             labelKey: "teamRace:mostWins"
+           })
+         }), (0, RE.jsx)(im, {
+           race: OE,
+           close: XE
+         }), (0, RE.jsx)(Om, {
+           race: OE,
+           team: OE.own.team,
+           openPrize: UE
+         }), Date.now() < OE.endsAtMs && (0, RE.jsx)(eE.o, {
+           className: "TeamRaceAction",
+ ... (14 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L2109` → after: `L1190-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1190-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1190-L1192) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L2109)

```diff
-         on: Pe
+         race: mE,
+         result: XE,
+         className: uE
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L2113-L2123` → after: `L1196-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1196-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1196-L1212) · [Before (L2113-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L2113-L2123)

```diff
-       } = (0, se.D)();
-       return (0, tN.jsx)(eN.Z, {
-         ariaLabel: Ne("settingsMenu:pixelScaleAutoLabel"),
-         active: Pe,
-         pressed: Pe,
-         onClick: () => {
-           Pe ? (0, Eq.j)("pixelScale") : ((0, Eq.d)("pixelScale"), Le.d.setClientEscMenuOptions({
-             pixelScale: (0, le.getDeviceDefaultPixelScale)()
-           })), (0, Tq.g)()
-         },
-         children: Ne("settingsMenu:pixelScaleAuto")
+       } = (0, lE.F)(), {
+         team: UE,
+         superGems: DE,
+         place: qE
+       } = mE.own, CE = !(XE.winningTeam === UE ? "top" === XE.ownPrize || "skin" === XE.ownPrize : "rest" === XE.ownPrize) && null !== qE && qE <= mE.prizePlaces, IE = null !== qE && !CE;
+       return (0, RE.jsxs)("span", {
+         className: OE()("TeamRaceFinalScore", uE, fE(UE)),
+         children: [(0, RE.jsx)(Xm, {
+           labelKey: "teamRace:yourScore",
+           gems: DE
+         }), IE && (0, RE.jsx)("span", {
+           className: "TeamRacePlace",
+           children: pE("teamRace:placeOnTeam", {
+             place: qE.toLocaleString(),
+             team: BE(pE, UE)
+           })
+ ... (1 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L2133-L2136` → after: `L1218-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1218-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1218-L1221) · [Before (L2133-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L2133-L2136)

```diff
-         minChunkAddDist: Ye,
-         getValue: Qe,
-         onChange: xe,
-         setApplySettingsCallback: Re
+         race: mE,
+         result: XE,
+         close: uE,
+         sting: pE
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L2140-L13994` → after: `L1225-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1225-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1225-L1237) · [Before (L2140-L13994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L2140-L13994)

```diff
-       } = (0, se.D)(), {
-         clientEscMenuOptions: he
-       } = (0, Le.m)(["clientEscMenuOptions", "showDistantNametags"]), [, de] = (0, Me.useReducer)((ee => ee + 1), 0);
-       (0, ue.i)("updatedChunkLoadDist", de);
-       const Fe = (0, Me.useRef)(he.antiAliasing),
-         Se = (0, Me.useRef)(he.useWebGpu),
-         [Ze, Ke] = (0, Me.useState)(null),
-         [ze, We] = (0, Me.useState)(!1),
-         [ke, De] = (0, Me.useState)((() => (0, Jq.h)(le.featureFlags.settings.canUseShaderPacks))),
-         [pe] = (0, Me.useState)((() => Le.d.isWebGpuDefaultOff())),
-         [Ae] = (0, Me.useState)(Wq.g),
-         [ne] = (0, Me.useState)(kq.k),
-         [Ue] = (0, Me.useState)((() => !0 === je.k.getItem(He.jc)));
-       (0, Me.useEffect)((() => {
-         let ee = !1;
-         return (0, le.hasUsableWebGpuAdapter)().then((async Pe => {
- ... (11839 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         winningTeam: qE,
+         ownPrize: ME,
+         restPrizeTo: PE
+       } = XE, {
+         team: oE,
+         superGems: JE
+       } = mE.own, TE = qE === oE, yE = mE.prizes[oE], bE = BE(UE, oE), HE = tE(null !== ME && void 0 !== ME ? ME : "skin", yE), hE = Em(UE, yE, HE), jE = null === ME ? null : "boots" === HE ? yE.restPack : yE.topPack, zE = TE && "rest" === ME && !0 === XE.ownHyperPiece, {
+         userContext: QE
+       } = (0, AE.d)(), [SE, iE] = cm(mE, oE);
+       return ym(pE && null !== ME), null !== SE ? SE : (0, RE.jsxs)("div", {
+         className: OE()("PremiumCurrencyPurchase TeamRace", {
+           TeamRaceLost: !TE
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L13997-L14008` → after: `L1240-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1240-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1240-L1245) · [Before (L13997-L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L13997-L14008)

```diff
-           className: "NewPlayerDealPackArt",
-           children: [se && (0, me.jsxs)("span", {
-             className: "NewPlayerDealPackLight",
-             "aria-hidden": !0,
-             children: [(0, me.jsx)("span", {
-               className: "NewPlayerDealPackRays"
-             }), (0, me.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, me.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, me.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
+           className: OE()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", fE(qE)),
+           children: [TE && (0, RE.jsxs)(RE.Fragment, {
+             children: [(0, RE.jsx)(LE.d, {
+               name: "trophy"
+             }), " ", UE("teamRace:won", {
+               team: bE
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14010-L14427` → after: `L1247-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1247-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1247-L1251) · [Before (L14010-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L14010-L14427)

```diff
-           }), (0, me.jsx)("img", {
-             src: Le.b[Pe.tier],
-             alt: "",
-             draggable: !1
-           }), (0, me.jsx)(te.e, {
-             level: 3,
-             as: "span",
-             className: "NewPlayerDealTag",
-             children: he("newPlayerDeal:tag")
-           })]
-         }), (0, me.jsxs)("div", {
-           className: "NewPlayerDealPackText",
-           children: [(0, me.jsx)(xe.d, {
-             className: "NewPlayerDealPackAmount",
-             amount: ue.gems
-           }), se && (0, me.jsx)(te.e, {
- ... (402 more removed lines; see GitHub link above)
+           }), !TE && (0, RE.jsxs)(RE.Fragment, {
+             children: [(0, RE.jsx)(sE.c, {
+               team: qE
+             }), " ", UE("teamRace:otherTeamWon", {
+               team: BE(UE, qE)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14445-L14696` → after: `L1254-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1254-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1254-L1273) · [Before (L14445-L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L14445-L14696)

```diff
-         }), de && (0, Re.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: de
-         })]
-       })
-     }
-   },
-   38911: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => Re
-     });
-     var Me = Ne(1623),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(1993),
-       te = Ne(1989),
- ... (236 more removed lines; see GitHub link above)
+         }), null !== ME && (0, RE.jsxs)(ZE, {
+           prizes: yE,
+           piece: HE,
+           reveal: !0,
+           name: hE,
+           onOpen: () => {
+             iE(HE)
+           },
+           children: [(0, RE.jsx)("div", {
+             className: "TeamRaceHeroLabel SmallTextBold",
+             children: UE("teamRace:youGot")
+           }), (0, RE.jsx)("div", {
+             className: "TeamRaceHeroName",
+             children: hE
+           }), "top" === ME && (0, RE.jsx)(aE, {
+             team: oE
+ ... (4 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14698-L14722` → after: `L1275-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1275-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1275-L1330) · [Before (L14698-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L14698-L14722)

```diff
-         })
-       }
-       return (0, Le.jsxs)(Re.e, {
-         as: "button",
-         level: 3,
-         interactive: !0,
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           "--boxBackground": He.color
-         },
-         ...(0, le.jb)(),
-         onClick: () => {
-           Xe()
-         },
-         children: [(0, Le.jsx)(he, {
- ... (9 more removed lines; see GitHub link above)
+         }), zE && (0, RE.jsx)(Um, {
+           prizes: yE,
+           openPrize: iE
+         }), (0, RE.jsx)(WE, {
+           race: mE
+         }), TE && null === ME && (0, RE.jsx)("div", {
+           className: "TeamRaceLine",
+           children: UE("spentDuringRace" === PE ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
+             team: bE
+           })
+         }), !TE && (0, RE.jsx)("div", {
+           className: "TeamRaceLine",
+           children: UE("teamRace:lostThanks", {
+             team: bE
+           })
+         }), !TE && null === ME && JE > 0 && (0, RE.jsx)(Rm, {
+ ... (40 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14779` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1336) · [Before (L14779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L14779)

```diff
-   38367: (ee, Pe, Ne) => {
+   38393: (EE, mE, XE) => {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14781-L14854` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1338-L1339) · [Before (L14781-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L14781-L14854)

```diff
-       prefetchStoreOffers: () => Ye
-     });
-     var Me = Ne(23),
-       qe = Ne(4720),
-       ye = Ne(10087);
- 
-     function Ye() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === Me.d.get("gameState");
-       (0, qe.m)(), ee && (0, ye.d)()
-     }
-   },
-   38944: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Ye
-     });
-     var Me = Ne(1373),
- ... (58 more removed lines; see GitHub link above)
+       soundManager: () => SE,
+       soundVolumes: () => jE
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14856-L14934` → after: `L1341-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1341-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1341-L1347) · [Before (L14856-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L14856-L14934)

```diff
-     var Me = Ne(459);
-     const qe = "bedwarsHud:",
-       ye = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function Ye(ee) {
-       if ("" !== ee) return {
-         "--team": (0, Me.V)(ee),
-         "--teamText": (0, Me.W)(ee)
-       }
-     }
- 
-     function te(ee) {
-       return `${(0,Me.R)(ee)} Bed`
-     }
- 
-     function le(ee) {
- ... (63 more removed lines; see GitHub link above)
+     var uE = XE(13259),
+       OE = XE(939),
+       pE = XE(7917),
+       lE = XE(13256),
+       UE = XE(38398),
+       DE = XE(38456),
+       qE = XE(3359);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14937-L14961` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1350) · [Before (L14937-L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L14937-L14961)

```diff
-       return ee.split(",").map(Number)
-     }
- 
-     function Xe(ee, Pe) {
-       const Ne = null === Pe ? void 0 : He(Pe);
-       return Object.fromEntries(ye.map(((Pe, Me) => {
-         var qe;
-         const ye = ee[Pe],
-           Ye = null !== (qe = null === ye || void 0 === ye ? void 0 : ye.amount) && void 0 !== qe ? qe : 0,
-           te = null === ye || void 0 === ye ? void 0 : ye.inventoryAmount;
-         return [Pe, Ne && void 0 !== te ? Math.max(0, Ye + Ne[Me] - te) : Ye]
-       })))
-     }
- 
-     function de(ee, Pe) {
-       const Ne = He(Pe);
- ... (9 more removed lines; see GitHub link above)
+       return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14963-L14978` → after: `L1352-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1352-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1352-L1372) · [Before (L14963-L14978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L14963-L14978)

```diff
-     Ne.d(Pe, {
-       d: () => Me
-     })
-   },
-   38740: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Xe,
-       g: () => se,
-       j: () => he,
-       m: () => me
-     });
-     var Me = Ne(742),
-       qe = Ne(1609),
-       ye = Ne(1541),
-       Ye = Ne(1464),
-       te = Ne(2393);
+     var IE = XE(475),
+       cE = XE.n(IE),
+       LE = XE(38453),
+       ME = XE(33),
+       eE = XE(25),
+       AE = XE(38407),
+       PE = XE(38410),
+       oE = XE(38414),
+       JE = XE(38422),
+       TE = XE(38427),
+       yE = XE(38439),
+       bE = XE(38446),
+       HE = XE(38448);
+     const hE = new Set(["note"]),
+       jE = {
+         gunHeadshot: .96,
+ ... (5 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14980-L14983` → after: `L1374-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1374-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1374-L1385) · [Before (L14980-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L14980-L14983)

```diff
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
+       stop: () => zE,
+       fade: () => zE,
+       rate: () => zE,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => zE,
+       setPannerAttr: () => zE,
+       setPosition: () => zE,
+       setMuffle: () => zE
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14985-L15010` → after: `L1387-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1387-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1387-L1394) · [Before (L14985-L15010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L14985-L15010)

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
- ... (10 more removed lines; see GitHub link above)
+     class QE {
+       constructor(EE, mE) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new DE.d, this._volumeMultiplier.setMultiplierType("globalVolume", mE), this._howl = (0, UE.countDecodesAs)(new pE.Howl({
+           src: [...(0, uE.k)(EE).src],
+           pool: 15
+         }), "sound"), this._howl.once("loaderror", (() => {
+           this._loadFailed = !0
+         }))
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15012-L15045` → after: `L1396-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1396-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1396-L1461) · [Before (L15012-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15012-L15045)

```diff
-     }
-     async function me(ee) {
-       const Pe = await xe(ee, "/index/name/random", {});
-       return Re(Pe) ? Pe : "err" in Pe ? Le(Pe.err) : (ee.setPlayerName(Pe.name), {
-         outcome: "changed",
-         name: Pe.name
-       })
-     }
-     async function he(ee, Pe) {
-       const Ne = await xe(ee, "/index/name/update", {
-         name: Pe
-       });
-       return Re(Ne) ? Ne : "err" in Ne ? Le(Ne.err) : Ne.nameExists ? {
-         outcome: "taken"
-       } : (ee.setPlayerName(Pe), {
-         outcome: "changed",
- ... (18 more removed lines; see GitHub link above)
+       play() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const mE = this._howl.play(lE.b);
+         EE && this._howl.loop(!0, mE);
+         let XE = 1;
+         (0, lE.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mE);
+         const uE = {
+           stop: () => {
+             var EE;
+             return null === (EE = this.liveHowl()) || void 0 === EE || EE.stop(mE), uE
+           },
+           fade: (EE, XE, OE) => {
+             var pE;
+             return null === (pE = this.liveHowl()) || void 0 === pE || pE.fade(EE, XE, OE, mE), uE
+           },
+           rate: EE => {
+ ... (50 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15047-L15048` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1463-L1464) · [Before (L15047-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15047-L15048)

```diff
-       return {
-         outcome: "taken"
+       liveHowl() {
+         return this._unloaded ? null : this._howl
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15050-L15063` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1466-L1467) · [Before (L15050-L15063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15050-L15063)

```diff
-     }
-   },
-   38832: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => te,
-       f: () => ye,
-       g: () => Ye
-     });
-     var Me = Ne(38650);
-     let qe = null;
- 
-     function ye(ee) {
-       qe = null === ee ? null : {
-         ...ee
+       loaded() {
+         return "loaded" === this._howl.state()
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15065-L15070` → after: `L1469-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1469-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1469-L1472) · [Before (L15065-L15070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15065-L15070)

```diff
-     }
- 
-     function Ye(ee) {
-       return null === qe ? ee : {
-         horizontal: Math.min(ee.horizontal, qe.horizontal),
-         vertical: Math.min(ee.vertical, qe.vertical)
+       unloadOnceIdle() {
+         (0, lE.h)(this._howl, (() => {
+           this._unloaded = !0
+         }))
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15072-L15122` → after: `L1474-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1474-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1474-L1475) · [Before (L15072-L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15072-L15122)

```diff
-     }
- 
-     function te(ee) {
-       const [Pe, Ne] = (0, Me.c)(ee);
-       return null === qe ? [Pe, Ne] : [Math.max(ee[0], Math.min(Pe, qe.horizontal)), Math.max(ee[1], Math.min(Ne, qe.vertical))]
-     }
-   },
-   38824: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => te,
-       d: () => le
-     });
-     var Me = Ne(23);
-     const qe = 24,
-       ye = "farNametags",
-       Ye = 1e5;
- ... (35 more removed lines; see GitHub link above)
+       setGlobalVolume(EE) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", EE), this._howl.volume(EE)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15124-L15142` → after: `L1477-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1477-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1477-L1504) · [Before (L15124-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15124-L15142)

```diff
-       const Ne = (0, Me.s)();
-       return null !== Ne && ee.has(Ne) ? ee => (0, Me.o)((0, ye.d)(ee).vendor, Ne) : void 0
-     }
- 
-     function se(ee, Pe) {
-       return "override" === ee ? () => !0 : Pe()
-     }
-     async function Qe() {
-       try {
-         const ee = le(),
-           Pe = navigator.gpu;
-         if (void 0 === ee || void 0 === Pe) return !1;
-         const Ne = await (0, ye.n)(Pe, {
-           seed: !1,
-           compatibility: ee
-         });
- ... (3 more removed lines; see GitHub link above)
+       _setPannerAttr(EE) {
+         let {
+           id: mE,
+           coneInnerAngle: XE = 360,
+           coneOuterAngle: uE = 360,
+           coneOuterGain: OE = 0,
+           distanceModel: pE = "inverse",
+           maxDistance: lE = 1e3,
+           panningModel: UE = "HRTF",
+           refDistance: DE = LE.f,
+           rolloffFactor: qE = 1
+         } = EE;
+         const CE = this.liveHowl();
+         if (null === CE) return;
+         CE.pannerAttr({
+           coneOuterAngle: uE
+ ... (12 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15145-L15353` → after: `L1507-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1507-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1507-L1512) · [Before (L15145-L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15145-L15353)

```diff
-   },
-   38953: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => qe,
-       e: () => Ye
-     });
-     const Me = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
- ... (193 more removed lines; see GitHub link above)
+     const SE = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
+           const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const XE of mE) XE.setGlobalVolume(EE)
+         }))
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15355-L15369` → after: `L1514-L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1514-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1514-L1581) · [Before (L15355-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15355-L15369)

```diff
-       const {
-         threshold: le,
-         suffix: se
-       } = Me[Me.length - te / 3], Qe = qe / le, xe = Number(1000n * (qe % le) / le), Re = Number(Qe) + xe / 1e3;
-       let Le;
-       return Le = Re >= 100 ? Math.floor(Re).toString() : Re >= 10 ? Re.toFixed(1).replace(/\.0$/, "") : Re.toFixed(2).replace(/\.?0+$/, ""), `${ye}${Le}${se}`
-     }
-     const ye = Me.map((ee => {
-       let {
-         threshold: Pe,
-         suffix: Ne
-       } = ee;
-       return {
-         threshold: Number(Pe),
-         suffix: Ne
+       play(EE, mE) {
+         var XE;
+         let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
+           UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
+           DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
+           IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var ME;
+         (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
+         const eE = (0, uE.d)(EE),
+           PE = this.loadSound(pE ? this.spatialSounds : this.stereoSounds, EE);
+         if (!pE) {
+           const EE = PE.play(IE);
+           return EE.setRelativeVolume(mE), EE
+         }
+         const oE = (0, qE.h)(),
+           JE = Array.isArray(lE) ? lE : oE.iW.Fy(lE),
+ ... (52 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15371-L15383` → after: `L1583-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1583-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1583-L1589) · [Before (L15371-L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15371-L15383)

```diff
-     })).filter((ee => {
-       let {
-         threshold: Pe
-       } = ee;
-       return Number.isFinite(Pe)
-     }));
- 
-     function Ye(ee) {
-       const Pe = Math.abs(ee),
-         Ne = ee < 0 ? "-" : "";
-       for (const {
-           threshold: Me,
-           suffix: qe
+       loadSound(EE, mE) {
+         const XE = EE[mE];
+         if (XE) return XE;
+         const OE = this.makeSound(EE, mE);
+         for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
+           var pE;
+           EE[lE] || this.makeSound(EE, lE)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15385-L15445` → after: `L1591-L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1591-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1591-L1604) · [Before (L15385-L15445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15385-L15445)

```diff
-         of ye)
-         if (Pe >= Me) {
-           const ee = Pe / Me;
-           if (ee >= 1e3) return `${Ne}${Pe.toExponential(2).replace("e+","e")}`;
-           let ye;
-           return ye = ee >= 100 ? Math.floor(ee).toString() : ee >= 10 ? ee.toFixed(1).replace(/\.0$/, "") : ee.toFixed(2).replace(/\.?0+$/, ""), `${Ne}${ye}${qe}`
-         } return `${Ne}${Pe}`
-     }
-   },
-   38650: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => qe
-     });
-     var Me = Ne(923);
- 
-     function qe(ee) {
- ... (45 more removed lines; see GitHub link above)
+         return OE
+       }
+       makeSound(EE, mE) {
+         (0, TE.d)(mE);
+         const XE = new QE(mE, eE.e.get("soundVolume"));
+         return EE[mE] = XE, XE
+       }
+       freeSoundsAfterGame() {
+         (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const EE of [this.stereoSounds, this.spatialSounds])
+           for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
+       }
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15447-L15448` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/266.js#L1606) · [Before (L15447-L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/266.js#L15447-L15448)

```diff
-   },
-   39039: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L7)

```diff
-   38373: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       getLatestPublishedUpdateLog: () => te,
-       updateLogsData: () => Ye
+   38459: (EE, mE, XE) => {
+     XE.d(mE, {
+       encode: () => KE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L9-L2934` → after: `L8-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L8-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/267.js#L8-L319) · [Before (L9-L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/267.js#L9-L2934)

```diff
-     var Me = Ne(193),
-       qe = Ne(449);
-     const ye = "\xa0\xa0\xa0\xa0",
-       Ye = [{
-         author: "Slushie",
-         date: new Date("2026-12-16T15:45:00Z"),
-         title: "SuperGem Gift Cards \ud83c\udf81",
-         description: "Give SuperGems to any Bloxd player with a gift card!\n\n\ud83c\udf81 Anyone can buy one at bloxd.io/gift-card, no account needed\n\u26a1 The code arrives in seconds\n\ud83d\udc8e Got a code? Redeem it from the Store",
-         image: "gift_cards.jpg",
-         onClickImage: {
-           type: "custom",
-           id: "giftCards"
-         },
-         callToAction: {
-           color: "gold",
-           label: "See gift cards",
- ... (2910 more removed lines; see GitHub link above)
+     var uE = (EE => (EE[EE.Border = -1] = "Border", EE[EE.Data = 0] = "Data", EE[EE.Function = 1] = "Function", EE[EE.Position = 2] = "Position", EE[EE.Timing = 3] = "Timing", EE[EE.Alignment = 4] = "Alignment", EE))(uE || {});
+     const OE = [1, 0],
+       pE = [2, 3],
+       lE = [3, 2],
+       UE = {
+         L: [0, 1],
+         M: OE,
+         Q: pE,
+         H: lE
+       },
+       DE = /^\d*$/,
+       qE = /^[A-Z0-9 $%*+./:-]*$/,
+       CE = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       IE = 1,
+       cE = 40,
+       LE = [
+ ... (296 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2937-L2939` → after: `L322-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L322-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/267.js#L322-L340) · [Before (L2937-L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/267.js#L2937-L2939)

```diff
-       const Pe = Date.now();
-       let Ne = null;
-       for (const Me of Ye) Me.date.getTime() > Pe || void 0 !== Me.showIf || ee && !ee(Me) || (!Ne || Me.date.getTime() > Ne.date.getTime()) && (Ne = Me);
+       if (EE < IE || EE > cE) throw new RangeError("Version number out of range");
+       let mE = (16 * EE + 128) * EE + 64;
+       if (EE >= 2) {
+         const XE = Math.floor(EE / 7) + 2;
+         mE -= (25 * XE - 10) * XE - 55, EE >= 7 && (mE -= 36)
+       }
+       return mE
+     }
+ 
+     function RE(EE, mE) {
+       return Math.floor(sE(EE) / 8) - LE[mE[0]][EE] * ME[mE[0]][EE]
+     }
+ 
+     function BE(EE, mE) {
+       const XE = mE.map((EE => 0));
+       for (const uE of EE) {
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/268.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/268.js#L2)

```diff
- export const ids = [268, 269];
+ export const ids = [267, 268];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/268.js#L4-L45) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   38375: (ee, Pe, Ne) => {
+   38681: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => DE
+     });
+     var uE = XE(5388),
+       OE = XE(1530),
+       pE = XE(5421),
+       lE = XE(1991),
+       UE = XE(1412);
+ 
+     function DE(EE) {
+       let {
+         text: mE,
+         shareLabel: XE
+       } = EE;
+       const {
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L6` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/268.js#L47) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/268.js#L6)

```diff
-       logProfilePictureLayerFailure: () => ye
+       DevPhoneTestOverlay: () => AE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L8-L18` → after: `L49-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L49-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/268.js#L49-L115) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/268.js#L8-L18)

```diff
-     var Me = Ne(1670),
-       qe = Ne(38380);
- 
-     function ye(ee, Pe, Ne, ye) {
-       (0, Me.logClientLineFromEveryPage)("profile picture layer failed to load", {
-         site: "profilePicture",
-         layer: ee,
-         src: Pe,
-         outcome: Ne,
-         failures: String(ye),
-         ...(0, qe.deviceLogFields)()
+     var uE = XE(86),
+       OE = XE(38459),
+       pE = XE(902),
+       lE = XE(426),
+       UE = XE(38681),
+       DE = XE(6131),
+       qE = XE(1649),
+       CE = XE(6169),
+       IE = XE(6177),
+       cE = XE(1412);
+     const LE = "DevPhoneTest";
+ 
+     function ME() {
+       const [EE, mE] = (0, uE.useState)((() => {
+         if ((0, IE.g)(window.location.hostname, (0, CE.r)())) return window.location.href;
+         const EE = (0, CE.v)();
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L22-L24` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/268.js#L164-L166) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/268.js#L22-L24)

```diff
-   38380: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       deviceLogFields: () => Ye
+   38459: (EE, mE, XE) => {
+     XE.d(mE, {
+       encode: () => KE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L26-L33` → after: `L168-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L168-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/268.js#L168-L519) · [Before (L26-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/268.js#L26-L33)

```diff
-     var Me = Ne(3149),
-       qe = Ne(961);
- 
-     function ye(ee) {
-       return "number" === typeof ee && Number.isFinite(ee) && ee > 0 ? String(ee) : "unknown"
-     }
- 
-     function Ye() {
+     var uE = (EE => (EE[EE.Border = -1] = "Border", EE[EE.Data = 0] = "Data", EE[EE.Function = 1] = "Function", EE[EE.Position = 2] = "Position", EE[EE.Timing = 3] = "Timing", EE[EE.Alignment = 4] = "Alignment", EE))(uE || {});
+     const OE = [1, 0],
+       pE = [2, 3],
+       lE = [3, 2],
+       UE = {
+         L: [0, 1],
+         M: OE,
+         Q: pE,
+         H: lE
+       },
+       DE = /^\d*$/,
+       qE = /^[A-Z0-9 $%*+./:-]*$/,
+       CE = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       IE = 1,
+       cE = 40,
+       LE = [
+ ... (336 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L35-L39` → after: `L521-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L521-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/268.js#L521-L582) · [Before (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/268.js#L35-L39)

```diff
-       return {
-         gpu: null !== (ee = (0, qe.A)()) && void 0 !== ee ? ee : "unknown",
-         deviceMemory: ye((0, Me.u)()),
-         cores: ye(navigator.hardwareConcurrency)
-       }
+       if (!PE) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof EE);
+       const JE = function(EE, mE) {
+           let XE, uE, UE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             DE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             qE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             CE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(IE <= UE && UE <= DE && DE <= cE) || qE < -1 || qE > 7) throw new RangeError("Invalid value");
+           for (XE = UE;; XE++) {
+             const OE = 8 * RE(XE, mE),
+               pE = SE(EE, XE);
+             if (pE <= OE) {
+               uE = pE;
+               break
+             }
+             if (XE >= DE) throw new RangeError("Data too long")
+           }
+ ... (46 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L22` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L9825) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L22)

```diff
-   38380: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       deviceLogFields: () => Ye
-     });
-     var Me = Ne(3149),
-       qe = Ne(961);
- 
-     function ye(ee) {
-       return "number" === typeof ee && Number.isFinite(ee) && ee > 0 ? String(ee) : "unknown"
-     }
- 
-     function Ye() {
-       var ee;
-       return {
-         gpu: null !== (ee = (0, qe.A)()) && void 0 !== ee ? ee : "unknown",
-         deviceMemory: ye((0, Me.u)()),
- ... (3 more removed lines; see GitHub link above)
+   38467: function(EE) {
+     var mE;
+     "undefined" !== typeof self && self, mE = function() {
+       return function(EE) {
+         var mE = {};
+ 
+         function XE(uE) {
+           if (mE[uE]) return mE[uE].exports;
+           var OE = mE[uE] = {
+             i: uE,
+             l: !1,
+             exports: {}
+           };
+           return EE[uE].call(OE.exports, OE, OE.exports, XE), OE.l = !0, OE.exports
+         }
+         return XE.m = EE, XE.c = mE, XE.d = function(EE, mE, uE) {
+ ... (9806 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [269, 270];
+ export const ids = [270];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/270.js#L4)

```diff
-   55012: (ee, Pe, Ne) => {
+   38476: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/270.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/270.js#L6)

```diff
-       CharacterPreview: () => Se
+       PRESET_SOURCES: () => uE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L8-L39` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/270.js#L8-L37) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/270.js#L8-L39)

```diff
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(64),
-       Ye = Ne(5714),
-       te = Ne(792),
-       le = Ne(4578),
-       se = Ne(4885),
-       Qe = Ne(38992),
-       xe = Ne(5673),
-       Re = Ne(4803),
-       Le = Ne(1670),
-       me = Ne(4883),
-       he = Ne(4887),
-       ue = Ne(38380),
-       He = Ne(1411);
- 
- ... (16 more removed lines; see GitHub link above)
+     const uE = {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L11892` → after: `L4-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L68) · [Before (L4-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L11892)

```diff
-   38388: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(ee, Pe, Ne) {
-               ee.exports = Ne(7588)
-             },
-             5036: function(ee, Pe, Ne) {
-               Ne(1719), Ne(5677), Ne(6394), Ne(5334), Ne(6969), Ne(2021), Ne(8328), Ne(2129);
-               var Me = Ne(1287);
-               ee.exports = Me.Promise
-             },
-             2582: function(ee, Pe, Ne) {
-               Ne(1646), Ne(6394), Ne(2004), Ne(462), Ne(8407), Ne(2429), Ne(1172), Ne(8288), Ne(1274), Ne(8201), Ne(6626), Ne(3211), Ne(9952), Ne(15), Ne(9831), Ne(7521), Ne(2972), Ne(6956), Ne(5222), Ne(2257);
-               var Me = Ne(1287);
- ... (11873 more removed lines; see GitHub link above)
+   38482: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       harnessPackFiles: () => lE,
+       harnessPresetPack: () => UE
+     });
+     const uE = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function OE(EE) {
+       return [{
+         path: "pack.wgsl",
+         source: (await EE).default
+       }]
+     }
+     const pE = {
+       water: () => OE(Promise.resolve().then((function() {
+         var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw EE.code = "MODULE_NOT_FOUND", EE
+ ... (49 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/272.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/272.js#L4-L6)

```diff
-   38416: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => se
+   38491: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       checkShaderPackPreset: () => OE,
+       parseShaderPack: () => pE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L13` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/272.js#L9) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/272.js#L8-L13)

```diff
-     var Me = Ne(1535),
-       qe = Ne(1874),
-       ye = Ne(5379),
-       Ye = Ne(5643),
-       te = Ne(5531),
-       le = Ne(1411);
+     var uE = XE(5735);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L16-L141` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/272.js#L12-L15) · [Before (L16-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/272.js#L16-L141)

```diff
-       let {
-         children: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Me.D)();
-       return (0, le.jsxs)(Ye.b, {
-         className: "SocialMenuBox SocialMenuParty",
-         children: [(0, le.jsx)(te.f, {
-           label: (0, le.jsxs)(le.Fragment, {
-             children: [(0, le.jsx)(qe.b, {
-               name: "user-group"
-             }), " ", Ne("socialBar:party")]
-           })
-         }), (0, le.jsx)(ye.c, {}), Pe]
-       })
- ... (110 more removed lines; see GitHub link above)
+       if (!EE.has("shaderPackPreset")) return;
+       if (null === (0, uE.r)(EE)) throw new Error(`Unknown shaderPackPreset "${EE.get("shaderPackPreset")}" - use ${uE.d.join(", ")}`);
+       const mE = (0, uE.k)(EE);
+       if (void 0 !== mE) throw new Error(`shaderPackPreset= runs its own pack: drop ${mE}`)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L145-L156` → after: `L19-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/272.js#L19-L35) · [Before (L145-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/272.js#L145-L156)

```diff
-       let {
-         text: Pe
-       } = ee;
-       const Ne = (0, Me.useRef)(null);
-       return (0, Ye.b)(Ne, {
-         minScale: .7,
-         tooLong: "hide"
-       }), (0, le.jsx)("h1", {
-         ref: Ne,
-         className: "HomeDesignPageTitle",
-         children: Pe
-       })
+       var mE;
+       const XE = EE.get("shaderPackUrl"),
+         OE = null !== (mE = EE.get("shaderPackMode")) && void 0 !== mE ? mE : "strict";
+       if (null === XE) {
+         if (EE.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== EE.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(EE) {
+           return "strict" === EE || "allow" === EE
+         }(OE)) throw new Error(`Unknown shaderPackMode "${OE}" - use strict or allow`);
+       const pE = (0, uE.n)(EE);
+       if (void 0 !== pE) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${pE.trim()}`);
+       return {
+         url: XE,
+         mode: OE
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L158-L159` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/272.js#L37) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/272.js#L158-L159)

```diff
-   },
-   38408: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273];
+ export const ids = [273, 274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/273.js#L4)

```diff
-   38421: (ee, Pe, Ne) => {
+   38512: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       reportJsMainStall: () => UE,
+       resetJsMainStallReport: () => DE
+     });
+     var uE = XE(38517),
+       OE = XE(2433),
+       pE = XE(38522);
+     let lE = !1;
+ 
+     function UE(EE, mE, XE, UE) {
+       lE || (lE = !0, (0, OE.reportClientError)("wasm_load", (0, pE.b)(EE, mE, XE, UE, (0, pE.c)()), "JS-mainStall", !0, uE.CAPPED_COUNTS_VISIT_CAP))
+     }
+ 
+     function DE() {
+       lE = !1
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L7` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/273.js#L24-L25) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/273.js#L6-L7)

```diff
-       e: () => He,
-       g: () => Le
+       b: () => lE,
+       c: () => pE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9-L18` → after: `L27-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L27-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/273.js#L27-L48) · [Before (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/273.js#L9-L18)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(38434),
-       te = Ne(4450),
-       le = Ne(38426),
-       se = Ne(1874),
-       Qe = Ne(3258),
-       xe = Ne(1411);
-     const Re = new Map;
+     var uE = XE(981),
+       OE = XE(38527);
+ 
+     function pE() {
+       var EE;
+       return null !== (EE = (0, uE.z)()) && void 0 !== EE ? EE : "unknown"
+     }
+ 
+     function lE(EE, mE, XE, uE, pE) {
+       const lE = null === mE ? "untimed" : `${Math.round(mE)} ms`;
+       return `frames stalled, ${XE}, gpu ${(0,OE.d)(pE)}, blocking ${lE}, drawn ${Math.round(EE)} ms apart, timers ${uE.timers}, timer gap ${Math.round(uE.longestGapMs)} ms`
+     }
+   },
+   38517: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       CAPPED_COUNTS_VISIT_CAP: () => pE,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L21-L26` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/273.js#L51) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/273.js#L21-L26)

```diff
-       return (0, le.g)(ee).then((Pe => {
-         if (null !== Pe) {
-           Re.set(ee, Pe);
-           for (const ee of Object.values(Pe))(0, Qe.j)(ee)
-         }
-       }))
+       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L28-L29` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/273.js#L53) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/273.js#L28-L29)

```diff
-     const me = 128;
-     let he = 0;
+     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L31-L208` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/273.js#L55-L57) · [Before (L31-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/273.js#L31-L208)

```diff
-     function ue(ee) {
-       let {
-         src: Pe,
-         silhouette: Ne
-       } = ee;
-       const [qe] = (0, Me.useState)((() => he++)), [ye, Ye] = (0, Me.useState)(!1);
-       if (ye) return null;
-       const te = `AchievementArtOutline${qe}${Ne?"Silhouette":""}`;
-       return (0, xe.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, xe.jsxs)("filter", {
-           id: te,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, xe.jsx)("feComponentTransfer", {
-             in: Ne ? "SourceAlpha" : "SourceGraphic",
- ... (162 more removed lines; see GitHub link above)
+     function lE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, uE.MAX_ERRORS_PER_VISIT, {
+         context: OE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L213-L225` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/273.js#L62-L63) · [Before (L213-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/273.js#L213-L225)

```diff
-       const Ye = ye.filter((ee => {
-         var Pe;
-         return (null === (Pe = (0, qe.j)(ee)) || void 0 === Pe ? void 0 : Pe.scope) === Ne
-       })).length;
-       if (Ne === Me.ob) return 1 === Ye ? ee("achievements:toastBackfillAccountOne") : ee("achievements:toastBackfillAccountMany", {
-         count: Ye.toLocaleString(Pe)
-       });
-       const le = te(ee, Ne);
-       return 1 === Ye ? ee("achievements:toastBackfillOne", {
-         game: le
-       }) : ee("achievements:toastBackfillMany", {
-         count: Ye.toLocaleString(Pe),
-         game: le
+       (0, uE.reportClientError)(EE, mE, XE, !1, 1 / 0, {
+         context: OE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L254-L350` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/273.js#L68-L69) · [Before (L254-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/273.js#L254-L350)

```diff
-       const qe = null === Ne ? [] : [Ne];
-       for (const ye of Me) qe.push(xe(ee, Pe, ye));
-       return qe
-     }
- 
-     function ue(ee, Pe, Ne, Me) {
-       return he(ee, Pe, Le(ee, Pe, Ne), Me)
-     }
- 
-     function He(ee, Pe, Ne, Me) {
-       return he(ee, Pe, me(ee, Pe, Ne), Me)
-     }
- 
-     function Xe(ee, Pe, Ne, Me, qe) {
-       const ye = ue(ee, Pe, Ne, Me);
-       if (0 === ye.length) return null;
- ... (81 more removed lines; see GitHub link above)
+       (0, uE.reportClientError)(EE, mE, XE, !1, pE, {
+         context: OE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L354-L356` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/273.js#L73-L79) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/273.js#L354-L356)

```diff
-   41603: (ee, Pe, Ne) => {
-     const Me = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
-     (0, Ne(1535).d)(Me)
+   38527: (EE, mE, XE) => {
+     function uE(EE) {
+       return String(EE).replace(/\d/g, (EE => String.fromCharCode(97 + Number(EE))))
+     }
+     XE.d(mE, {
+       d: () => uE
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L10) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L7)

```diff
-   38421: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => He,
-       g: () => Le
+   38517: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       CAPPED_COUNTS_VISIT_CAP: () => pE,
+       reportCappedWasmFailure: () => DE,
+       reportUncappedWasmFailure: () => UE,
+       reportWasmCrash: () => OE,
+       reportWasmFailure: () => lE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L9-L18` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/274.js#L12) · [Before (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/274.js#L9-L18)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(38434),
-       te = Ne(4450),
-       le = Ne(38426),
-       se = Ne(1874),
-       Qe = Ne(3258),
-       xe = Ne(1411);
-     const Re = new Map;
+     var uE = XE(2433);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L21-L26` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/274.js#L15) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/274.js#L21-L26)

```diff
-       return (0, le.g)(ee).then((Pe => {
-         if (null !== Pe) {
-           Re.set(ee, Pe);
-           for (const ee of Object.values(Pe))(0, Qe.j)(ee)
-         }
-       }))
+       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L28-L29` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/274.js#L17) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/274.js#L28-L29)

```diff
-     const me = 128;
-     let he = 0;
+     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L31-L86` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/274.js#L19-L21) · [Before (L31-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/274.js#L31-L86)

```diff
-     function ue(ee) {
-       let {
-         src: Pe,
-         silhouette: Ne
-       } = ee;
-       const [qe] = (0, Me.useState)((() => he++)), [ye, Ye] = (0, Me.useState)(!1);
-       if (ye) return null;
-       const te = `AchievementArtOutline${qe}${Ne?"Silhouette":""}`;
-       return (0, xe.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, xe.jsxs)("filter", {
-           id: te,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, xe.jsx)("feComponentTransfer", {
-             in: Ne ? "SourceAlpha" : "SourceGraphic",
- ... (40 more removed lines; see GitHub link above)
+     function lE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, uE.MAX_ERRORS_PER_VISIT, {
+         context: OE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L89-L138` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/274.js#L24-L27) · [Before (L89-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/274.js#L89-L138)

```diff
-     const He = (0, Me.memo)((function(ee) {
-       let {
-         scope: Pe,
-         id: Ne,
-         locked: qe,
-         hidden: Qe = !1,
-         lockBadge: Le = !0,
-         className: me
-       } = ee;
-       const he = function(ee) {
-           var Pe;
-           const [Ne, qe] = (0, Me.useState)(null);
-           return (0, Me.useEffect)((() => {
-             if (null === ee || Re.has(ee) || !(0, le.d)(ee)) return;
-             let Pe = !0;
-             return (0, le.g)(ee).then((Ne => {
- ... (34 more removed lines; see GitHub link above)
+ 
+     function UE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, 1 / 0, {
+         context: OE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L178-L197` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/274.js#L31-L34) · [Before (L178-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/274.js#L178-L197)

```diff
-     function se(ee) {
-       var Pe, Ne;
-       return null !== (Pe = null === (Ne = Me.c.getDefinition(ee)) || void 0 === Ne ? void 0 : Ne.description) && void 0 !== Pe ? Pe : null
-     }
- 
-     function Qe(ee) {
-       const Pe = (0, qe.j)(ee);
-       return null !== Pe && void 0 !== Me.c.getDefinition(ee) && (0, Ye.d)(Pe.scope)
-     }
- 
-     function xe(ee) {
-       let {
-         achievementKey: Pe
-       } = ee;
-       const Ne = (0, qe.j)(Pe);
-       return Ne && Me.c.getDefinition(Pe) ? (0, te.jsx)(ye.e, {
- ... (4 more removed lines; see GitHub link above)
+     function DE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, pE, {
+         context: OE
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L8)

```diff
-   38443: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Qe,
-       i: () => Re,
-       k: () => xe
+   38621: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       coreDevTools: () => OE,
+       devTools: () => pE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L10-L29` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/275.js#L9-L22) · [Before (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/275.js#L10-L29)

```diff
-     var Me = Ne(4456);
- 
-     function qe(ee) {
-       return Number.isInteger(ee) && ee > 0 && ee <= Me.v
-     }
- 
-     function ye(ee, Pe, Ne, ye) {
-       const le = (0, Me.zb)(Pe);
-       return void 0 === Pe.reward || ye && qe(Pe.reward) || le.push(`reward must be an integer 1-${Me.v}, in a set with a reward`), (0, Me.ub)(ee) || le.push(`id must match ${Me.k} and not be a prototype key`), Pe.progress && (Object.hasOwn(Ne, Pe.progress.counter) || le.push(`pr … [truncated]
-     }
-     const Ye = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function te(ee) {
-       return void 0 === ee || /(Z|[+-]\d\d:\d\d)$/.test(ee) && !Number.isNaN(Date.parse(ee))
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(1661);
+     const OE = {
+       tools: XE(38627).c,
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L31-L754` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/275.js#L24-L27) · [Before (L31-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/275.js#L31-L754)

```diff
-     }
-     const se = function(ee) {
-         var Pe, Ne, se, Qe, xe;
-         const Re = null !== (Pe = ee.counters) && void 0 !== Pe ? Pe : {},
-           Le = function(ee) {
-             const Pe = [],
-               Ne = ee.scope === Me.ob;
-             (0, Me.ub)(ee.scope) || Pe.push(`scope must match ${Me.k} and not be a prototype key`), Ne !== (ee.games === Me.B) ? Pe.push(`games is "${Me.B}" exactly for the ${Me.ob} set`) : 0 === ee.games.length && Pe.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: qe = null
-             } = ee;
-             null === qe || Number.isInteger(qe) && qe > 0 || Pe.push("seedVersion must be a positive integer");
-             for (const ye in ee.counters) {
-               (0, Me.ub)(ye) || Pe.push(`counter ${ye} must match ${Me.k} and not be a prototype key`);
-               const {
-                 kind: qe = "sum",
- ... (708 more removed lines; see GitHub link above)
+     };
+     const pE = new class {
+       constructor() {
+         this.host = OE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L756-L763` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/275.js#L29-L30) · [Before (L756-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/275.js#L756-L763)

```diff
-       add(ee) {
-         if (this.setByScope.has(ee.scope) || (0, Me.i)(ee.scope)) throw new Error(`Achievement set scope ${ee.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(ee.scope, ee), ee.games !== qe.B)
-           for (const Ne of ee.games) {
-             var Pe;
-             const Me = null !== (Pe = this.setsByGame.get(Ne)) && void 0 !== Pe ? Pe : [];
-             Me.push(ee), this.setsByGame.set(Ne, Me)
-           }
+       setHost(EE) {
+         this.host = null !== EE && void 0 !== EE ? EE : OE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L765-L767` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/275.js#L32-L33) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/275.js#L765-L767)

```diff
-       getAchievementSet(ee) {
-         var Pe;
-         return null !== (Pe = this.setByScope.get(ee)) && void 0 !== Pe ? Pe : null
+       supports(EE) {
+         return this.host.tools.has(EE)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L769-L771` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/275.js#L35-L36) · [Before (L769-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/275.js#L769-L771)

```diff
-       getAchievementSetsForGame(ee) {
-         var Pe;
-         return null !== (Pe = this.setsByGame.get(ee)) && void 0 !== Pe ? Pe : []
+       downloadScene(EE, mE) {
+         return this.host.downloadScene(EE, mE)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L773-L775` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/275.js#L38-L39) · [Before (L773-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/275.js#L773-L775)

```diff
-       getModeKey(ee) {
-         var Pe, Ne;
-         return null !== (Pe = null === (Ne = this.getAchievementSetsForGame(ee)[0]) || void 0 === Ne ? void 0 : Ne.scope) && void 0 !== Pe ? Pe : ee
+       setAmbientLightIntensity(EE) {
+         return this.host.setAmbientLightIntensity(EE)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L777-L780` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/275.js#L41-L42) · [Before (L777-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/275.js#L777-L780)

```diff
-       getDefinition(ee) {
-         const Pe = (0, Me.j)(ee),
-           Ne = Pe && this.getAchievementSet(Pe.scope);
-         return Ne && Object.hasOwn(Ne.achievements, Pe.name) ? Ne.achievements[Pe.name] : null
+       capturePhoto(EE, mE, XE) {
+         return this.host.capturePhoto(EE, mE, XE)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L782-L785` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/275.js#L44-L45) · [Before (L782-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/275.js#L782-L785)

```diff
-       getReward(ee) {
-         const Pe = (0, Me.j)(ee),
-           Ne = Pe && this.getAchievementSet(Pe.scope);
-         return Ne ? (0, qe.bb)(Ne, Pe.name) : null
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L787-L806` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/275.js#L47-L50) · [Before (L787-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/275.js#L787-L806)

```diff
-       givesClaimAt(ee, Pe) {
-         const Ne = this.getDefinition(ee);
-         return null !== Ne && (0, Ye.e)(Ne, this.getReward(ee), Pe)
-       }
-       isClaimableIn(ee, Pe) {
-         var Ne;
-         if (null === this.getReward(ee)) return !0;
-         const qe = null === (Ne = (0, Me.j)(ee)) || void 0 === Ne ? void 0 : Ne.scope;
-         return void 0 !== qe && Pe.includes(qe)
-       }
-       getKnownKeys(ee) {
-         return ee.filter((ee => null !== this.getDefinition(ee)))
-       }
-     }
-     const le = new te(ye.e.map((ee => {
-       let {
- ... (4 more removed lines; see GitHub link above)
+     };
+     (0, uE._)((() => {
+       pE.setHost(OE)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276];
+ export const ids = [275, 276];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   38457: (ee, Pe, Ne) => {
+   38627: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/276.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/276.js#L6)

```diff
-       showInterestPopup: () => se
+       c: () => uE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L49` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L56) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L49)

```diff
-     Ne(7160);
-     var Me = Ne(64),
-       qe = Ne(1834),
-       ye = Ne(4525),
-       Ye = Ne(7163),
-       te = Ne(6776),
-       le = Ne(1411);
- 
-     function se() {
-       var ee;
-       const Pe = {
-         saved: !1
-       };
-       return qe.NotificationProvider.showCustomPopup({
-         body: ee => (0, le.jsx)(Qe, {
-           onSave: Ne => {
- ... (26 more removed lines; see GitHub link above)
+     const uE = new Set(["chunkBorders"])
+   },
+   38621: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       coreDevTools: () => OE,
+       devTools: () => pE
+     });
+     var uE = XE(1661);
+     const OE = {
+       tools: XE(38627).c,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277, 278];
+ export const ids = [277];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L6)

```diff
-   38476: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       GemsBought: () => Be
+   38639: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => BE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L37` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L56) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L37)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(1535),
-       te = Ne(4803),
-       le = Ne(38478),
-       se = Ne(7031),
-       Qe = Ne(4217),
-       xe = Ne(5037),
-       Re = Ne(3237),
-       Le = Ne(6147),
-       me = Ne(4757),
-       he = Ne(4628),
-       ue = Ne(4620),
-       He = Ne(4631),
-       Xe = Ne(1411);
- ... (14 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(38664),
+       pE = XE(25),
+       lE = XE(1530),
+       UE = XE(4636),
+       DE = XE(7252),
+       qE = XE(1993),
+       CE = XE(2930),
+       IE = XE(2001),
+       cE = XE(4216),
+       LE = XE(1991),
+       ME = XE(1640),
+       eE = XE(2306),
+       AE = XE(2936),
+       PE = XE(2978),
+       oE = XE(1441),
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L50` → after: `L59-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L59-L65) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L50)

```diff
-         console.warn("[gems-bought] a sound failed to play", Me)
+         return lE instanceof JE.d && 435 === lE.httpCode && lE.errorMessageForUser === bE.i ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", lE), {
+           ok: !1,
+           reason: "failed"
+         })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L52-L71` → after: `L67-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L67-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L67-L115) · [Before (L52-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L52-L71)

```diff
-     }
- 
-     function je(ee) {
-       const Pe = ee.getBoundingClientRect();
-       if (0 === Pe.width || 0 === Pe.height) return !1;
-       for (const Ne of document.elementsFromPoint(Pe.left + Pe.width / 2, Pe.top + Pe.height / 2))
-         if (null === Ne.closest(".GemsBoughtScreen")) {
-           if (ee.contains(Ne)) return !0;
-           if (!ze(Ne)) return !1
-         } return !1
-     }
-     const Ke = .9;
- 
-     function ze(ee) {
-       return !(ee instanceof HTMLImageElement || ee instanceof HTMLCanvasElement || ee instanceof HTMLVideoElement || ee instanceof HTMLIFrameElement || ee instanceof SVGElement) && [null, "::before", "::after"].every((Pe => function(ee) {
-         var Pe;
- ... (4 more removed lines; see GitHub link above)
+       const pE = function(EE) {
+         if ("object" !== typeof EE || null === EE) return null;
+         const mE = EE;
+         if (!0 === mE.ok) {
+           if ("number" !== typeof mE.gems || "number" !== typeof mE.balance) return null;
+           const EE = {
+             ok: !0,
+             gems: mE.gems,
+             balance: mE.balance
+           };
+           return !0 === mE.alreadyRedeemed ? {
+             ...EE,
+             alreadyRedeemed: !0
+           } : EE
+         }
+         if (!1 !== mE.ok || "string" !== typeof mE.reason) return null;
+ ... (33 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L76-L239` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L120-L121) · [Before (L76-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L76-L239)

```diff
-         flight: Pe,
-         count: Ne,
-         total: qe,
-         endAfterMs: ye = Se,
-         takeHeld: Ye,
-         onDone: te
-       } = ee;
-       const le = (0, Me.useRef)([]),
-         se = (0, Me.useRef)(te);
-       se.current = te;
-       const xe = (0, Me.useRef)(Ye);
-       xe.current = Ye;
-       const Re = (0, Me.useRef)(null);
-       return (0, Me.useEffect)((() => {
-         if (null === Pe) return;
-         const {
- ... (148 more removed lines; see GitHub link above)
+         initialCode: mE,
+         onSpend: XE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L243-L325` → after: `L125-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L125-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L125-L130) · [Before (L243-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L243-L325)

```diff
-       } = (0, Ye.D)(), [he, ue] = (0, Me.useState)("load"), [Ve, Fe] = (0, Me.useState)(null), [Se, Ke] = (0, Me.useState)(!1), [ze] = (0, Me.useState)(te.b), Be = (0, Me.useRef)(null), Ce = (0, Me.useRef)(null), fe = (0, Me.useRef)(he);
-       fe.current = he;
-       const Ie = null !== (Pe = re[Ne.tier]) && void 0 !== Pe ? Pe : re[0],
-         ie = Re.b[Ne.tier],
-         Oe = Ne.bonus > 0 && null !== Ne.bonusTrack,
-         [ce, ae] = (0, Me.useState)(ze);
-       (0, Le.h)(ce ? "unseen" : null), (0, Me.useEffect)((() => {
-         const ee = setTimeout((() => {
-           ae(!0)
-         }), Ee + 100);
-         return () => {
-           clearTimeout(ee)
-         }
-       }), []);
-       const be = !ze && void 0 !== Ne.heldInWallet,
-         eP = (0, Me.useRef)(null),
- ... (67 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), HE = function() {
+         const EE = (0, zE.c)(),
+           [mE, XE] = (0, uE.useState)(!1);
+         return (0, uE.useEffect)((() => {
+           if (null !== EE) return;
+           const mE = setTimeout((() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L327-L341` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L132) · [Before (L327-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L327-L341)

```diff
-           }), ge), setTimeout((() => {
-             Oe && Ze("harp_pling", .35)
-           }), oe), setTimeout((() => {
-             be && YP.current()
-           }), Je), setTimeout((() => {
-             ue("exit")
-           }), De)];
-           return () => {
-             for (const Pe of ee) clearTimeout(Pe)
-           }
-         }
-         if ("exit" === he) {
-           const ee = setTimeout((() => {
-             (0, me.f)(Ne)
-           }), ze ? 0 : ve);
+           }), sE);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L345-L363` → after: `L136-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L136-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L136-L209) · [Before (L345-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L345-L363)

```diff
-         }
-       }), [he, Ie, Oe, Ne, ze, be]);
-       const sP = Ne.amount + Ne.bonus;
-       return (0, Xe.jsx)(se.c, {
-         className: "GemsBoughtScreen",
-         close: qP,
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "gemsBought",
-         closeOnPressBackground: !1,
-         escDoesExit: !1,
-         children: (0, Xe.jsxs)("div", {
-           className: ye()("GemsBought", `GemsBought_${he}`, `GemsBought_tier${Ne.tier}`, {
-             GemsBoughtBig: Ie.big,
-             GemsBoughtOwnWallet: PP
-           }),
- ... (3 more removed lines; see GitHub link above)
+         }), [EE]), null !== EE && void 0 !== EE ? EE : mE ? "on" : null
+       }(), {
+         userContext: hE,
+         isUserContextUpdating: BE
+       } = (0, oE.d)(), {
+         gameState: fE
+       } = (0, pE.m)(["gameState"]), KE = (0, PE.c)(), [gE, WE] = (0, uE.useState)((() => function(EE) {
+         if (null === EE) return "";
+         const mE = (0, OE.j)(EE);
+         return null === mE ? EE : (0, OE.f)(mE)
+       }(mE))), [xE, NE] = (0, uE.useState)({
+         kind: "enter"
+       }), [FE, wE] = (0, uE.useState)(!1), [GE, vE] = (0, uE.useState)(null), [nE, VE] = (0, uE.useState)(null), [YE, kE] = (0, uE.useState)(0), rE = (0, uE.useRef)(null), ZE = (0, uE.useRef)(new Set), dE = (0, OE.j)(gE), aE = hE.isLoggedIn();
+       (0, uE.useEffect)((() => {
+         vE(null)
+       }), [aE]), (0, uE.useEffect)((() => {
+ ... (58 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L365-L369` → after: `L211-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L211-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L211-L255) · [Before (L365-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L365-L369)

```diff
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-label": qe("gemsBought:label", {
-             amount: sP.toLocaleString()
-           }),
+           children: bE("giftCardRedeem:changeCode")
+         });
+       if ("done" === xE.kind) return (0, SE.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, SE.jsx)(qE.b, {
+           showSignal: YE
+         }), xE.alreadyRedeemed ? (0, SE.jsxs)(SE.Fragment, {
+           children: [(0, SE.jsx)(ME.b, {
+             children: bE("giftCardRedeem:title")
+           }), (0, SE.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: bE("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, SE.jsxs)(SE.Fragment, {
+           children: [(0, SE.jsx)(ME.b, {
+             children: bE("giftCardRedeem:doneTitle")
+ ... (29 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L371-L374` → after: `L257-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L257-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L257-L285) · [Before (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L371-L374)

```diff
-             className: "GemsBoughtBackdrop",
-             onAnimationEnd: ee => {
-               ee.target === ee.currentTarget && ae(!0)
-             }
+             className: "GiftCardRedeemText",
+             children: bE("giftCardRedeem:loginText")
+           }), (0, SE.jsx)(CE.e, {
+             showProgressUpdateMessage: !1
+           })]
+         }), Xm]
+       });
+       if ("confirm" === xE.kind && null !== dE) {
+         const EE = hE.getPlayerName();
+         return (0, SE.jsxs)("div", {
+           className: "GiftCardRedeemStep",
+           children: [(0, SE.jsx)(ME.b, {
+             children: bE("giftCardRedeem:title")
+           }), (0, SE.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: bE("giftCardRedeem:confirmTo", {
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L376-L406` → after: `L287-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L287-L294) · [Before (L376-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L376-L406)

```diff
-             className: "GemsBoughtStage",
-             children: [(0, Xe.jsx)("div", {
-               className: "GemsBoughtRays"
-             }), (0, Xe.jsx)("div", {
-               className: "GemsBoughtGlow"
-             }), (0, Xe.jsx)("div", {
-               className: "GemsBoughtRing"
-             }), Ie.big && (0, Xe.jsx)("div", {
-               className: "GemsBoughtRing GemsBoughtRingSecond"
-             }), (0, Xe.jsx)("div", {
-               className: "GemsBoughtShards",
-               children: Ge.slice(0, Ie.shards).map(((ee, Pe) => {
-                 let [Ne, Me] = ee;
-                 return (0, Xe.jsx)("div", {
-                   className: "GemsBoughtShard",
-                   style: {
- ... (15 more removed lines; see GitHub link above)
+             className: "GiftCardRedeemLinks",
+             children: [Xm, !(0, pE.h)(fE) && (0, SE.jsx)(AE.e, {
+               disabled: FE,
+               onClick: () => {
+                 (0, DE.d)(hE.whamm)
+               },
+               children: bE("giftCardRedeem:switchAccount", {
+                 name: EE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L460` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L337) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L460)

```diff
-   38488: (ee, Pe, Ne) => {
+   38634: (EE, mE, XE) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L464-L467` → after: `L342-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L342-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L342-L352) · [Before (L464-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L464-L467)

```diff
-     var Me = Ne(3377);
- 
-     function qe(ee) {
-       return ee === (0, Me.g)().Cp ? (0, Me.g)().Ip : ee
+     var uE = XE(129),
+       OE = XE(4188);
+ 
+     function pE() {
+       const EE = uE.featureFlags.isOwnTopLevelSite,
+         mE = OE.c.useAnswer(EE);
+       return EE ? null === mE ? null : mE ? "on" : "off" : "offSite"
+     }
+ 
+     function lE() {
+       return "on" === pE()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L470-L473` → after: `L355-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L355-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L355-L359) · [Before (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L470-L473)

```diff
-   38478: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       soundManager: () => ke,
-       soundVolumes: () => Ke
+   38656: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE,
+       e: () => OE,
+       h: () => UE
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L475-L503` → after: `L361-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L361-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L361-L419) · [Before (L475-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L475-L503)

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
- ... (13 more removed lines; see GitHub link above)
+     var uE = XE(38648);
+ 
+     function OE(EE) {
+       return new Date(EE).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
+     }
+ 
+     function pE(EE) {
+       const mE = new Date(EE);
+       return mE.toDateString() === (new Date).toDateString() ? mE.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : OE(EE)
+     }
+ 
+ ... (43 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L505-L735` → after: `L421-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L421-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/277.js#L421-L445) · [Before (L505-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/277.js#L505-L735)

```diff
-       stop: () => ze,
-       fade: () => ze,
-       rate: () => ze,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => ze,
-       setPannerAttr: () => ze,
-       setPosition: () => ze,
-       setMuffle: () => ze
-     };
-     class We {
-       constructor(ee, Pe) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new le.g, this._volumeMultiplier.setMultiplierType("globalVolume", Pe), this._howl = (0, te.countDecodesAs)(new ye.Howl({
- ... (215 more removed lines; see GitHub link above)
+       cancellationWaiver: "1"
+     }
+   },
+   38664: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => OE,
+       f: () => UE,
+       j: () => lE
+     });
+     const uE = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       OE = 16,
+       pE = 4;
+ 
+     function lE(EE) {
+       const mE = EE.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (mE.length !== OE) return null;
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L6)

```diff
-   38488: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => qe
+   42317: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => Hm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L26` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L17) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L26)

```diff
-     var Me = Ne(3377);
- 
-     function qe(ee) {
-       return ee === (0, Me.g)().Cp ? (0, Me.g)().Ip : ee
-     }
-   },
-   38478: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       soundManager: () => ke,
-       soundVolumes: () => Ke
-     });
-     var Me = Ne(13351),
-       qe = Ne(923),
-       ye = Ne(7918),
-       Ye = Ne(13347),
-       te = Ne(38486),
- ... (3 more removed lines; see GitHub link above)
+     XE(42319);
+     var uE = XE(2151),
+       OE = XE(1530),
+       pE = XE(7327),
+       lE = XE(6179),
+       UE = XE(2050),
+       DE = XE(38921),
+       qE = XE(1607),
+       CE = (XE(5006), XE(86)),
+       IE = XE(1392),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L28-L47` → after: `L19-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L19-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/278.js#L19-L189) · [Before (L28-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/278.js#L28-L47)

```diff
-       Re = Ne(3377),
-       Le = Ne(38536),
-       me = Ne(29),
-       he = Ne(23),
-       ue = Ne(38493),
-       He = Ne(38495),
-       Xe = Ne(38500),
-       de = Ne(38505),
-       Ve = Ne(38507),
-       Fe = Ne(38517),
-       Se = Ne(38526),
-       Ze = Ne(38529);
-     const je = new Set(["note"]),
-       Ke = {
-         gunHeadshot: .96,
-         bulletShellBounce: .18,
- ... (4 more removed lines; see GitHub link above)
+       LE = XE(5016),
+       ME = XE(5026),
+       eE = XE(1991),
+       AE = XE(6828),
+       PE = XE(1640),
+       oE = XE(105),
+       JE = XE(1859),
+       TE = XE(1412);
+ 
+     function yE(EE) {
+       let {
+         close: mE,
+         children: XE
+       } = EE;
+       return (0, oE.createPortal)((0, TE.jsx)(JE.d, {
+         close: mE,
+ ... (155 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L49-L60` → after: `L191-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L191-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/278.js#L191-L358) · [Before (L49-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/278.js#L49-L60)

```diff
-       stop: () => ze,
-       fade: () => ze,
-       rate: () => ze,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => ze,
-       setPannerAttr: () => ze,
-       setPosition: () => ze,
-       setMuffle: () => ze
+         redeemed: "giftCard:statusRedeemed",
+         voided: "giftCard:statusVoided"
+       },
+       NE = [3e3, 6e3, 12e3, 24e3];
+ 
+     function FE(EE, mE) {
+       const XE = mE.filter((mE => void 0 !== mE.intentId && EE.includes(mE.intentId))),
+         uE = new Set(XE.map((EE => EE.intentId)));
+       return {
+         bought: XE,
+         unlisted: EE.filter((EE => !uE.has(EE)))
+       }
+     }
+ 
+     function wE(EE) {
+       let {
+ ... (152 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L62-L69` → after: `L360-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L360-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/278.js#L360-L380) · [Before (L62-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/278.js#L62-L69)

```diff
-     class We {
-       constructor(ee, Pe) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new le.g, this._volumeMultiplier.setMultiplierType("globalVolume", Pe), this._howl = (0, te.countDecodesAs)(new ye.Howl({
-           src: [...(0, Me.q)(ee).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
-         }))
+     um.g;
+ 
+     function pm(EE, mE) {
+       const XE = Om[EE];
+       return (Math.floor(mE / XE) + 1) * XE
+     }
+     var lm = XE(4838),
+       Um = XE(4792),
+       Dm = XE(4856),
+       qm = XE(33),
+       Cm = XE(1580);
+     const Im = 6e5;
+     let cm = !1;
+ 
+     function Lm(EE) {
+       return {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L71-L201` → after: `L382-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L382-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/278.js#L382-L402) · [Before (L71-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/278.js#L71-L201)

```diff
-       play() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Pe = this._howl.play(Ye.d);
-         ee && this._howl.loop(!0, Pe);
-         let Ne = 1;
-         (0, Ye.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pe);
-         const Me = {
-           stop: () => {
-             var ee;
-             return null === (ee = this.liveHowl()) || void 0 === ee || ee.stop(Pe), Me
-           },
-           fade: (ee, Ne, qe) => {
-             var ye;
-             return null === (ye = this.liveHowl()) || void 0 === ye || ye.fade(ee, Ne, qe, Pe), Me
-           },
-           rate: ee => {
- ... (115 more removed lines; see GitHub link above)
+     }
+ 
+     function Mm() {
+       const EE = (0, Dm.d)(),
+         [mE, XE] = (0, CE.useState)(null),
+         [uE, OE] = (0, CE.useState)([]),
+         [pE, lE] = (0, CE.useState)((() => cm)),
+         [UE] = (0, CE.useState)((() => new lm.b(kE.getBillingClient, kE.addPurchaseRecordOrTimerListener))),
+         DE = (0, CE.useRef)(new Set),
+         qE = (0, CE.useRef)(!1);
+ 
+       function IE(EE) {
+         OE((mE => mE.includes(EE) ? mE : [...mE, EE]))
+       }(0, CE.useEffect)((() => {
+         qE.current = !0;
+         const EE = UE.listen(),
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L203-L227` → after: `L404-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L404-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/278.js#L404-L429) · [Before (L203-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/278.js#L203-L227)

```diff
-         const Xe = (0, Re.g)(),
-           de = Array.isArray(Ye) ? Ye : Xe.pW.oV(Ye),
-           Ve = Xe.pW.oV(Xe.Ip);
-         if (!de || xe().sqrDist(de, Ve) > te * te) return ze;
-         let Fe;
-         if (!Qe) {
-           if (!this.spatialVoices.admit({
-               group: je.has(he) ? null : (0, ue.j)(ee),
-               loudness: (0, ue.h)(Pe, xe().sl(de, Ve), le),
-               startMs: performance.now(),
-               getDurationMs: () => {
-                 var ee, Pe;
-                 return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.getDurationMs()) && void 0 !== ee ? ee : 0
-               },
-               isAlive: () => {
-                 var ee, Pe;
- ... (9 more removed lines; see GitHub link above)
+       }), [UE]);
+       const cE = void 0 !== (null === mE || void 0 === mE ? void 0 : mE.pendingIntentId);
+       return {
+         buyHeld: EE || cE,
+         notice: mE,
+         boughtIntentIds: uE,
+         waiverRefused: pE,
+         buy: async function(EE, mE) {
+           XE(null), qm.n.DI("purchaseStarted", {
+             product: EE.productId
+           });
+           const uE = await async function(EE, mE, XE, uE) {
+             try {
+               const {
+                 intentId: OE
+               } = await EE.purchasePackage(mE, {
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L253` → after: `L432-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L432-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/278.js#L432-L494) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/278.js#L253)

```diff
-               return Promise.reject(Pe)
+               return (0, Um.h)(OE, null)
+             }
+           }((0, kE.getBillingClient)(), EE, mE, (() => {
+             XE(Um.f)
+           }));
+           switch (qm.n.DI("purchaseEnded", {
+               outcome: uE.kind
+             }), XE((0, Um.i)(uE, {
+               awaitingApproval: "giftCard:purchasePending",
+               processing: "giftCard:purchasePending",
+               alreadyOwned: {
+                 kind: "error",
+                 key: Um.d
+               }
+             })), uE.kind) {
+             case "completed":
+ ... (47 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L258-L264` → after: `L805-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L805-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/278.js#L805-L882) · [Before (L258-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/278.js#L258-L264)

```diff
-       loadSound(ee, Pe) {
-         const Ne = ee[Pe];
-         if (Ne) return Ne;
-         const qe = this.makeSound(ee, Pe);
-         for (const Ye of null !== (ye = (0, Me.n)(Pe)) && void 0 !== ye ? ye : []) {
-           var ye;
-           ee[Ye] || this.makeSound(ee, Ye)
+     }
+ 
+     function UE(EE) {
+       return "invalid" === EE.reason || "notYetRedeemable" === EE.reason
+     }
+   },
+   38921: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE
+     });
+     var uE = XE(1412);
+ 
+     function OE(EE) {
+       let {
+         title: mE
+       } = EE;
+ ... (62 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L266-L281` → after: `L884-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L884-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/278.js#L884-L930) · [Before (L266-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/278.js#L266-L281)

```diff
-         return qe
-       }
-       makeSound(ee, Pe) {
-         (0, Ve.b)(Pe);
-         const Ne = new We(Pe, he.d.get("soundVolume"));
-         return ee[Pe] = Ne, Ne
-       }
-       freeSoundsAfterGame() {
-         (0, Fe.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const ee of [this.stereoSounds, this.spatialSounds])
-           for (const [Pe, Ne] of Object.entries(ee)) !He.b.has((0, Me.i)(Pe)) && Ne.loaded() && (Ne.unloadOnceIdle(), delete ee[Pe])
-       }
-     }
-   }
+       }), [EE, mE])
+     }
+   },
+   38648: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE,
+       g: () => uE,
+       i: () => pE,
+       m: () => UE,
+       n: () => lE
+     });
+     const uE = "/index/gift-cards/redeem",
+       OE = "/index/gift-cards/purchased",
+       pE = "giftCardRedeem:tooFast";
+ 
+     function lE(EE) {
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [278, 279];
+ export const ids = [279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L6)

```diff
-   41666: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       GiftOpening: () => YP
+   38731: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => Mm,
+       g: () => Wm,
+       k: () => uX,
+       m: () => XX,
+       p: () => pX,
+       s: () => Rm,
+       t: () => Km,
+       u: () => gm,
+       x: () => Nm,
+       A: () => OX,
+       B: () => xm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L27` → after: `L18-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L18-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L18-L57) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L27)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(1535),
-       te = Ne(23),
-       le = Ne(1993),
-       se = Ne(4885),
-       Qe = Ne(7031),
-       xe = Ne(1974),
-       Re = Ne(1874),
-       Le = Ne(4217),
-       me = Ne(4875),
-       he = Ne(4205),
-       ue = Ne(1458),
-       He = Ne(6147),
-       Xe = Ne(1411);
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(981),
+       OE = XE(25),
+       pE = XE(129),
+       lE = XE(2200),
+       UE = XE(6960),
+       DE = XE(5862),
+       qE = XE(5866),
+       CE = XE(6041),
+       IE = XE(6037),
+       cE = XE(6053),
+       LE = XE(6060),
+       ME = XE(6069),
+       eE = XE(51);
+     const {
+       windows: AE,
+       target: PE,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L29-L36` → after: `L59-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L59-L64) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L29-L36)

```diff
-     function Ve(ee) {
-       let {
-         wrap: Pe,
-         className: Ne,
-         rootRef: Me,
-         bodyRef: qe,
-         lidRef: Ye,
-         seamRef: te
+     function SE(EE, mE, XE) {
+       const {
+         fast: uE,
+         masked: OE,
+         longFrame: pE,
+         paced: lE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L38-L93` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L66) · [Before (L38-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L38-L93)

```diff
-       const le = de[Pe];
-       return (0, Xe.jsxs)("div", {
-         className: ye()("GiftBox", `GiftBoxWrap_${Pe}`, Ne),
-         ref: Me,
-         children: [(0, Xe.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, Xe.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: qe,
-           children: [(0, Xe.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, Xe.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [le && (0, Xe.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: le
- ... (40 more removed lines; see GitHub link above)
+       return !pE && (uE && !lE || mE) ? OE && !XE ? "hold" : "rise" : OE ? EE.dropping ? "break" : "hold" : (pE ? uE || mE : uE && !XE) ? "hold" : "break"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L95-L109` → after: `L68-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L68-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L68-L336) · [Before (L95-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L95-L109)

```diff
-     var Fe = Ne(6814),
-       Se = Ne(5072),
-       Ze = Ne(4036);
- 
-     function je(ee, Pe) {
-       const [Ne] = Pe.cosmeticPacks;
-       return void 0 !== Ne ? (0, Ze.j)(Ne) : Pe.superDays > 0 ? ee("paymentHistory:superRankDays", {
-         count: Pe.superDays
-       }) : Pe.hyperDays > 0 ? ee("paymentHistory:hyperRankDays", {
-         count: Pe.hyperDays
-       }) : void 0 !== Pe.seasonPassLevel ? ee("paymentHistory:seasonPassLevel", {
-         level: Pe.seasonPassLevel
-       }) : ee("paymentHistory:premiumCurrency", {
-         count: Pe.premiumCurrency
-       })
+     const iE = AE.windowMs,
+       sE = AE.settleMs,
+       RE = AE.graceMs,
+       BE = AE.minIntervals,
+       fE = 1e3 * BE / iE,
+       KE = Math.floor(1e4 / iE),
+       gE = TE.backoffMs,
+       WE = TE.maxMs;
+     class xE {
+       constructor(EE, mE) {
+         let {
+           lowest: XE,
+           startStep: uE = 0,
+           noGain: OE = null,
+           storesNoGain: pE = !0,
+           upWait: lE = null,
+ ... (253 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L113-L120` → after: `L344-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L344-L347) · [Before (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L113-L120)

```diff
-       var Pe, Ne;
-       const {
-         t: Me
-       } = (0, Ye.D)(), qe = (0, Se.i)(null !== (Pe = ee.message) && void 0 !== Pe ? Pe : "");
-       return null === qe ? null : Me(qe.key, {
-         name: ee.recipientName,
-         tier: null !== (Ne = ee.tierLabel) && void 0 !== Ne ? Ne : ""
-       })
+       var mE;
+       const XE = Math.floor(EE + 1e-6),
+         uE = null !== (mE = GE[XE]) && void 0 !== mE ? mE : "many";
+       return EE - XE < .001 ? uE : `${uE} plus`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L125-L126` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L352-L353) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L125-L126)

```diff
-         gift: Pe,
-         shown: Ne
+         fps: mE,
+         targetFps: XE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L129-L145` → after: `L357-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L357-L360) · [Before (L129-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L129-L145)

```diff
-         t: Me
-       } = (0, Ye.D)(), qe = Ke(Pe);
-       return (0, Xe.jsxs)("div", {
-         className: ye()("GiftOpeningCard", {
-           GiftOpeningCardShown: Ne
-         }),
-         children: [(0, Xe.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: je(Me, Pe.items)
-         }), null !== qe && (0, Xe.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: qe
-         }), (0, Xe.jsx)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: Pe.senderName
-         })]
- ... (1 more removed lines; see GitHub link above)
+         cleanShare: uE,
+         dropShare: OE
+       } = qE.b.target;
+       return mE >= XE * uE ? "fps at target" : mE < XE * OE ? "fps dropping" : "fps near target"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L150` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L365-L366) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L150)

```diff
-         gift: Pe
+         dpr: mE,
+         displayScale: XE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L152-L156` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L368) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L152-L156)

```diff
-       const Ne = Ke(Pe);
-       return null === Ne ? null : (0, Xe.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${Ne}"`
-       })
+       return null === XE ? "display scale none" : Math.abs(mE - XE) < .001 ? "display scale same" : "display scale zoomed"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L159-L199` → after: `L371-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L371-L375) · [Before (L159-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L159-L199)

```diff
-     function ke(ee) {
-       let {
-         gift: Pe,
-         preview: Ne,
-         analyticsValue: Me,
-         onReplay: qe,
-         onClose: ye
-       } = ee;
-       const {
-         t: se
-       } = (0, Ye.D)(), {
-         gameState: Qe
-       } = (0, te.m)(["gameState"]), Le = !Ne && Pe.items.cosmeticPacks.length > 0 && !(0, te.h)(Qe);
-       return (0, Xe.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [Ne && (0, Xe.jsxs)(xe.e, {
- ... (25 more removed lines; see GitHub link above)
+     function YE() {
+       var EE, mE;
+       if ("undefined" === typeof document) return !1;
+       const XE = document;
+       return null !== (null !== (EE = null !== (mE = XE.fullscreenElement) && void 0 !== mE ? mE : XE.webkitFullscreenElement) && void 0 !== EE ? EE : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L201-L217` → after: `L377-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L377-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L377-L393) · [Before (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L201-L217)

```diff
-     var De = Ne(38478);
-     const Je = {
-         1: "harp_pling",
-         2: "exp_levelup",
-         3: "trumpetFlare"
-       },
-       ve = {
-         wobble: "chestClose",
-         pop: "chestOpen",
-         sparkle: "exp_collect"
-       },
-       pe = {
-         wobble: .55,
-         pop: .8,
-         sparkle: .4,
-         sting: .7
- ... (1 more removed lines; see GitHub link above)
+     const kE = new class {
+       constructor() {
+         this.sent = new Set, this.governorSent = 0
+       }
+       take(EE) {
+         const mE = !wE.includes(EE);
+         return !(this.sent.has(EE) || mE && this.governorSent >= 3) && (this.sent.add(EE), mE && this.governorSent++, !0)
+       }
+     };
+     var rE = XE(38740),
+       ZE = XE(3107),
+       dE = XE(6136),
+       aE = XE(6932);
+     const tE = "autoGraphics",
+       Em = "autoGraphicsProbe",
+       mm = 6048e5,
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L219-L220` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L395-L396) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L219-L220)

```diff
-     function Ae(ee, Pe) {
-       return "sting" === ee ? Je[Pe] : ve[ee]
+     function um() {
+       return (0, DE.I)(OE.e.get("clientEscMenuOptions").pixelScale) * (0, DE.E)()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L223-L229` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L399-L400) · [Before (L223-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L223-L229)

```diff
-     function ne(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         De.soundManager.play(Ae(ee, Pe), pe[ee]).rate(Math.pow(2, 2 * Ne / 12))
-       } catch (Me) {
-         console.warn("[gift-opening] a sound failed to play", Me)
-       }
+     function Om() {
+       return (0, IE.c)() || (0, ME.j)()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L231-L489` → after: `L402-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L402-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L402-L430) · [Before (L231-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L231-L489)

```diff
-     const Ue = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class we {
-       constructor(ee, Pe) {
-         this.parts = ee, this.options = Pe, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(ee) {
-         this.phase = ee, this.options.onPhase(ee)
-       }
-       at(ee, Pe) {
-         this.timers.push(setTimeout(Pe, ee))
-       }
-       animate(ee, Pe, Ne) {
-         this.animations.push(ee.animate(Pe, {
-           fill: "forwards",
-           ...Ne
-         }))
- ... (243 more removed lines; see GitHub link above)
+ 
+     function pm() {
+       const EE = um(),
+         mE = (0, DE.p)(EE);
+       return Om() ? function(EE, mE) {
+         const XE = bm(EE, mE) + 1;
+         return EE.slice(XE < EE.length ? XE : 0)
+       }(mE, EE) : (0, cE.i)() && !(0, LE.i)() ? (0, cE.h)(mE, EE) : null === (0, IE.h)() ? mE : mE.slice(bm(mE, EE))
+     }
+     let lm = null;
+ 
+     function Um() {
+       if (null === lm) {
+         const EE = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: mE,
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L505-L547` → after: `L433-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L433-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L433-L453) · [Before (L505-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L505-L547)

```diff
-       reveal() {
-         const {
-           timeline: ee,
-           tier: Pe,
-           fx: Ne
-         } = this.options;
-         this.setPhase("reveal"), this.animate(this.parts.character, [{
-           opacity: 0,
-           transform: "translateY(30%) scale(0.5)"
-         }, {
-           opacity: 1,
-           transform: "translateY(-4%) scale(1.08)",
-           offset: .6
-         }, {
-           opacity: 1,
-           transform: "none"
- ... (27 more removed lines; see GitHub link above)
+       return lm
+     }
+ 
+     function Dm() {
+       return Um().share
+     }
+ 
+     function qm() {
+       return Um().byUrl ? Em : tE
+     }
+ 
+     function Cm() {
+       const EE = eE.f.getItem(qm());
+       return "object" !== typeof EE || null === EE || "string" !== typeof EE.gpu ? null : EE
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L549-L550` → after: `L455-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L455-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L455-L461) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L549-L550)

```diff
-       dispose() {
-         this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
+     }
+ 
+     function cm(EE) {
+       return void 0 === EE || "number" !== typeof EE.fps ? null : {
+         untilMs: performance.now() + (EE.untilEpochMs - Date.now()),
+         backoffMs: EE.backoffMs,
+         fps: EE.fps
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L553-L596` → after: `L464-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L464-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L464-L469) · [Before (L553-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L553-L596)

```diff
-     var Ee = Ne(5079);
-     const Te = {
-       2: 500,
-       3: 1200
-     };
-     const oe = {
-       1: {
-         arriveMs: 450,
-         wobbles: [5, 9],
-         chargeMs: 500,
-         hitStopMs: 80,
-         revealAt: 700,
-         cardAt: 1050,
-         buttonsAt: 2400,
-         burstParticles: 50,
-         flashAlpha: .25,
- ... (28 more removed lines; see GitHub link above)
+     let Lm = null;
+ 
+     function Mm() {
+       if (null === Lm) {
+         const EE = new URLSearchParams(window.location.search).get("msaa");
+         Lm = OE.e.get("clientEscMenuOptions").antiAliasing && ("0" === EE || "1" !== EE && (!(0, UE.e)("antiAliasing") && (0, ZE.f)() || !(0, UE.e)("antiAliasing") && (0, ME.j)()))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L598` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L471-L472) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L598)

```diff
-     };
+       return Lm
+     }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L601-L605` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L475-L476) · [Before (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L601-L605)

```diff
-       const Pe = oe[ee];
-       return {
-         ...Pe,
-         burstAt: Pe.chargeMs + Pe.hitStopMs
-       }
+       const mE = "number" === typeof EE ? Date.now() - EE : -1;
+       return mE >= 0 && mE < mm
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L607-L611` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L478) · [Before (L607-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L607-L611)

```diff
-     const Ge = {
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
-     };
+     let Am = null;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L613-L619` → after: `L480-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L480-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L480-L503) · [Before (L613-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L613-L619)

```diff
-     function re(ee, Pe, Ne) {
-       const Me = document.createElement("canvas"),
-         qe = Math.ceil(ee * Pe);
-       Me.width = qe, Me.height = qe;
-       const ye = Me.getContext("2d");
-       return ye && Ne(ye, qe), {
-         image: Me
+     function Pm() {
+       return Am ??= (0, pE.getDeviceDefaultPixelScale)(), om(Am)
+     }
+ 
+     function om(EE) {
+       const mE = OE.e.get("clientEscMenuOptions");
+       return mE.pixelSmoothing && !(0, UE.e)("pixelScale") && mE.pixelScale === EE
+     }
+     let Jm = null,
+       Tm = 0;
+ 
+     function ym() {
+       if (null === Jm || Tm !== um()) {
+         var EE;
+         Tm = um();
+         const mE = Number(null !== (EE = new URLSearchParams(window.location.search).get(Xm)) && void 0 !== EE ? EE : ""),
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L624-L626` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L509) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L624-L626)

```diff
-       return re(16, Pe, ((Pe, Ne) => {
-         Pe.fillStyle = ee, Pe.fillRect(.3 * Ne, 0, .4 * Ne, Ne)
-       }))
+       return (0, DE.z)(EE, (0, DE.C)(mE))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L630-L632` → after: `L513-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L513-L516) · [Before (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L630-L632)

```diff
-       return re(14, Ne, ((Ne, Me) => {
-         Ne.fillStyle = Pe, Ne.fillRect(0, 0, Me, Me), Ne.fillStyle = ee, Ne.fillRect(0, 0, Me, .35 * Me)
-       }))
+       const uE = EE.length - 1;
+       if (!(0, pE.isMobile)()) return (0, LE.i)() ? uE : Math.max(XE, (0, DE.n)(EE, mE));
+       const OE = (0, DE.z)(EE, (0, DE.C)(mE));
+       return Dm() > 0 && ((0, ZE.f)() || (0, CE.e)()) ? uE : Math.min(uE, Math.max(XE, OE + qE.b.pixels.mobileRungsBelowStart))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L636-L645` → after: `L520-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L520-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L520-L525) · [Before (L636-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L636-L645)

```diff
-       return re(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Pe, ((Pe, Ne) => {
-         const Me = Ne / 2;
-         Pe.fillStyle = ee, Pe.beginPath();
-         for (let ee = 0; ee < 10; ee++) {
-           const Ne = ee % 2 === 0 ? Me : .45 * Me,
-             qe = -Math.PI / 2 + ee * Math.PI / 5;
-           Pe.lineTo(Me + Math.cos(qe) * Ne, Me + Math.sin(qe) * Ne)
-         }
-         Pe.closePath(), Pe.fill()
-       }))
+       var XE;
+       const uE = mE.indexOf(null !== (XE = EE.failedUpN) && void 0 !== XE ? XE : -1);
+       return uE >= 0 && em(EE.failedUpAt) ? {
+         step: uE,
+         untilMs: performance.now() + qE.b.stepUp.failWaitsMs[0]
+       } : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L648-L652` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L532-L533) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L648-L652)

```diff
-     function Ie(ee, Pe) {
-       return re(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Pe, ((Pe, Ne) => {
-         const Me = Pe.createRadialGradient(Ne / 2, Ne / 2, 0, Ne / 2, Ne / 2, Ne / 2);
-         Me.addColorStop(0, "rgba(255,255,255,1)"), Me.addColorStop(.25, ee), Me.addColorStop(1, "rgba(0,0,0,0)"), Pe.fillStyle = Me, Pe.fillRect(0, 0, Ne, Ne)
-       }))
+     function im() {
+       for (const EE of Sm) EE()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L699-L701` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L536-L537) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L699-L701)

```diff
-     function ce(ee) {
-       let [Pe, Ne] = ee;
-       return Pe + Math.random() * (Ne - Pe)
+     function sm() {
+       return zm ? null : (Ym(), null === jm ? (null !== Am || null !== (0, pE.peekGpuVendor)() ? Pm() : om(1)) ? ym() : null : Pm() ? jm.currentStep() : null)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L704-L705` → after: `L540-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L540-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L540-L545) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L704-L705)

```diff
-     function ae(ee) {
-       return ee[Math.floor(Math.random() * ee.length)]
+     function Rm() {
+       const EE = sm();
+       if (null === EE) return null;
+       const mE = pm(),
+         XE = mE[Math.min(EE, mE.length - 1)];
+       return XE === Bm() ? null : XE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L707-L885` → after: `L547-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L547-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L547-L569) · [Before (L707-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L707-L885)

```diff
-     class be {
-       constructor(ee, Pe) {
-         var Ne, Me, qe;
-         this.canvas = ee, this.options = Pe, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const Pe = Math.min(ee - this.lastAt, 50);
-           this.lastAt = ee, this.spawnLingering(Pe), this.step(Pe), this.draw();
-           const Ne = ee < this.embersUntil || ee < this.rainUntil;
-           this.frame = this.particles.length > 0 || Ne ? requestAnimationFrame(this.tR) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = ee.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Pe.phone ? 1.5 : 2), this.sprites = (Ne = Pe.wrap, Me = Ge[Pe.tier], qe = this.scale, {
-           burst: ie[Ne](qe),
-           spark: Ie(Me, qe),
-           rain: [fe("#ffc83d", qe, 16), Be("#ffc83d", qe), Be("#fff1b8", qe)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (163 more removed lines; see GitHub link above)
+ 
+     function Bm() {
+       return (0, DE.v)(OE.e.get("clientEscMenuOptions").pixelScale, (0, DE.E)())
+     }
+ 
+     function fm() {
+       if (!Om()) return Bm();
+       const EE = pm();
+       return EE[bm(EE, um())]
+     }
+ 
+     function Km() {
+       const EE = null === jm ? null : Rm();
+       return null !== EE && EE !== fm()
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L895-L911` → after: `L573-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L573-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L573-L578) · [Before (L895-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L895-L911)

```diff
-       let {
-         request: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Ye.D)(), {
-         userContext: qe
-       } = (0, ue.d)(), {
-         gift: de,
-         preview: Se
-       } = Pe, {
-         isTouchScreen: Ze
-       } = (0, te.m)(["isTouchScreen"]), je = function(ee) {
-         var Pe;
-         const Ne = Ee.i.find((Pe => Pe.id === ee));
-         return null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Pe ? Pe : "classic"
- ... (1 more removed lines; see GitHub link above)
+       return Sm.add(EE), () => {
+         Sm.delete(EE)
+       }
+     }
+ 
+     function Nm(EE, mE, XE) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L913-L1023` → after: `L580-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L580-L585) · [Before (L913-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L913-L1023)

```diff
-       const ve = `${je}:t${Ke}`,
-         [pe] = (0, Me.useState)((() => function(ee, Pe) {
-           const [Ne] = ee.cosmeticPacks;
-           let Me = null;
-           if ((0, eP.g)(ee) ? Me = "rank" : void 0 === Ne && ee.premiumCurrency > 0 && (Me = "gems"), void 0 === Ne) return {
-             cosmetics: Pe,
-             badge: Me
-           };
-           const qe = (0, PP.e)(Ne),
-             ye = void 0 === qe ? void 0 : NP.e[qe];
-           if (void 0 !== ye) return {
-             cosmetics: ye.cosmetics,
-             badge: Me
-           };
-           const Ye = {
-               ...Pe
- ... (95 more removed lines; see GitHub link above)
+       if (null !== jm || zm || (0, ZE.l)()) return;
+       const pE = (0, rE.d)(EE, mE, XE);
+       null !== pE && ((0, ZE.n)(pE.vendor), (0, ME.o)(), "" !== pE.renderer && (0, uE.A)(pE.vendor, pE.renderer)), Qm = `${EE}:${(null===pE||void 0===pE?void 0:pE.renderer)||(null===pE||void 0===pE?void 0:pE.vendor)||""}`, (null === (OE = Cm()) || void 0 === OE ? void 0 : OE.gpu) … [truncated]
+         gpu: Qm
+       }), Jm = null), Vm(), km.start(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1025-L1145` → after: `L587-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L587-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L587-L591) · [Before (L1025-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1025-L1145)

```diff
-           Se || (0, le.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${ve}:${ne}`
-           }), null === (ee = ae.current) || void 0 === ee || ee.skip()
-         },
-         sP = Be || ie,
-         QP = "arrive" === ne || "wait" === ne || "charge" === ne,
-         xP = "charge" === ne || "reveal" === ne || "card" === ne || "wait" === ne && sP,
-         RP = {
-           "--gift-tier": Ge[Ke]
-         };
-       return (0, Xe.jsx)(Qe.c, {
-         className: "GiftOpeningScreen",
-         close: "done" === ne ? tP : xP ? lP : () => {},
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
- ... (105 more removed lines; see GitHub link above)
+           null === (EE = jm) || void 0 === EE || EE.hidden()
+         } catch (mE) {
+           OX(), console.error("The quality steps stopped", mE)
+         }
+       }))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1147-L1152` → after: `L593-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L593-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L593-L595) · [Before (L1147-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1147-L1152)

```diff
-   },
-   38488: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => qe
-     });
-     var Me = Ne(3377);
+     let Fm = 0,
+       wm = !0,
+       Gm = !0;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1155` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L598) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1155)

```diff
-       return ee === (0, Me.g)().Cp ? (0, Me.g)().Ip : ee
+       Gm && dm(EE)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1157-L1224` → after: `L600-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L600-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L600-L614) · [Before (L1157-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1157-L1224)

```diff
-   },
-   38478: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       soundManager: () => ke,
-       soundVolumes: () => Ke
-     });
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
- ... (52 more removed lines; see GitHub link above)
+ 
+     function Vm() {
+       var EE;
+       const mE = null !== (EE = Cm()) && void 0 !== EE ? EE : {
+           gpu: Qm
+         },
+         XE = pm();
+       Fm = um();
+       const uE = ym();
+       wm = XE[0] === (0, DE.p)(Fm)[0] && null === (0, IE.h)(), Gm = !(0, ME.j)(), jm = new xE({
+           changed: (EE, mE) => {
+             im(), Zm(mE.why, {
+               fps: "left" === mE.why ? null : mE.fps,
+               targetFps: mE.targetFps
+             })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1226-L1228` → after: `L616-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L616-L619) · [Before (L1226-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1226-L1228)

```diff
-           fade: (ee, Ne, qe) => {
-             var ye;
-             return null === (ye = this.liveHowl()) || void 0 === ye || ye.fade(ee, Ne, qe, Pe), Me
+           II: () => {
+             nm({
+               heldN: void 0
+             })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1230` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L621) · [Before (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1230)

```diff
-           rate: ee => {
+           held: EE => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1232-L1269` → after: `L623-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L623-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L623-L629) · [Before (L1232-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1232-L1269)

```diff
-             return null === (Ne = this.liveHowl()) || void 0 === Ne || Ne.rate(ee, Pe), Me
-           },
-           stopsAtOnce: () => this._howl.playing(Pe) && !this._howl._playLock,
-           isAlive: () => {
-             const ee = this._howl._soundById(Pe);
-             return !this._loadFailed && !!ee && !ee._ended
-           },
-           getDurationMs: () => this._howl._soundById(Pe) ? 1e3 * this._howl.duration(Pe) / this._howl.rate(Pe) : 0,
-           getVolume: () => Ne * this._volumeMultiplier.getTotalMultipliedVal(),
-           getRelativeVolume: () => Ne,
-           setRelativeVolume: ee => {
-             if (ee > 1) throw new Error("Volume should be <= 1");
-             Ne = he.d.get("soundOnFromAd") ? ee : 0;
-             const qe = this.liveHowl();
-             return qe && (0, Ye.f)(qe, Math.min(1, Ne * this._volumeMultiplier.getTotalMultipliedVal()), Pe), Me
-           },
- ... (22 more removed lines; see GitHub link above)
+             const XE = pm()[EE],
+               uE = {
+                 heldN: XE,
+                 heldAt: Date.now(),
+                 heldTarget: um()
+               };
+             (null === (mE = Cm()) || void 0 === mE ? void 0 : mE.failedUpN) === XE && (uE.failedUpN = void 0), nm(uE)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1271-L1273` → after: `L631-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L631-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L631-L635) · [Before (L1271-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1271-L1273)

```diff
-           setPosition: ee => {
-             var Ne;
-             return null === (Ne = this.liveHowl()) || void 0 === Ne || Ne.pos(ee[2], ee[1], ee[0], Pe), Me
+           upFailed: EE => {
+             nm({
+               failedUpN: pm()[EE],
+               failedUpAt: Date.now()
+             })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1275-L1277` → after: `L637-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L637-L640) · [Before (L1275-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1275-L1277)

```diff
-           setMuffle: ee => {
-             const Ne = this.liveHowl();
-             return Ne && (0, Ze.c)(Ne, Pe, ee), Me
+           noGain: EE => {
+             dm({
+               noGain: null === EE ? void 0 : Im(EE)
+             })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1279-L1283` → after: `L642-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L642-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L642-L683) · [Before (L1279-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1279-L1283)

```diff
-         };
-         return Me
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+         }, {
+           lowest: Hm(XE, Fm, uE),
+           startStep: uE,
+           noGain: wm ? cm(mE.noGain) : null,
+           storesNoGain: wm,
+           upWait: hm(mE, XE),
+           probeShare: Dm(),
+           fpsCap: (0, IE.h)()
+         }),
+         function(EE) {
+           const mE = {
+             get step() {
+               return EE.currentStep()
+             },
+             get n() {
+               var EE;
+ ... (26 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1285-L1286` → after: `L685-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L685-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L685-L688) · [Before (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1285-L1286)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+     }
+     const km = new class {
+       constructor(EE, mE) {
+         this.send = EE, this.read = mE, this.last = null
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1288-L1290` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L690-L692) · [Before (L1288-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1288-L1290)

```diff
-       unloadOnceIdle() {
-         (0, Ye.i)(this._howl, (() => {
-           this._unloaded = !0
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1293-L1330` → after: `L695-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L695-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L695-L714) · [Before (L1293-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1293-L1330)

```diff
-       setGlobalVolume(ee) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
-       }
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
- ... (22 more removed lines; see GitHub link above)
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
+       }
+       note(EE, mE) {
+         const XE = this.last;
+         null !== XE && this.guarded((() => {
+           const uE = this.read();
+           if (uE.n !== XE.n || uE.target !== XE.target) {
+             const OE = "target" === EE && uE.pixelScale !== XE.pixelScale ? "chosen" : EE;
+             this.send({
+               fromN: XE.n,
+               toN: uE.n,
+               fromTarget: XE.target,
+               toTarget: uE.target,
+               pixelScale: uE.pixelScale,
+               why: OE,
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1333-L1373` → after: `L717-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L717-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L717-L721) · [Before (L1333-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1333-L1373)

```diff
-       play(ee, Pe) {
-         var Ne;
-         let ye, Ye = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ne = (0, Re.g)()) || void 0 === Ne ? void 0 : Ne.Ip,
-           te = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Le.d,
-           le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Le.f,
-           Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var me;
-         (0, Re.g)() ? ye = !!Array.isArray(Ye) || (0, se.d)(Ye) !== (null === (me = (0, Re.g)()) || void 0 === me ? void 0 : me.Ip): ye = !1;
-         const he = (0, Me.i)(ee),
-           He = this.loadSound(ye ? this.spatialSounds : this.stereoSounds, ee);
-         if (!ye) {
-           const ee = He.play(Qe);
-           return ee.setRelativeVolume(Pe), ee
-         }
-         const Xe = (0, Re.g)(),
-           de = Array.isArray(Ye) ? Ye : Xe.pW.oV(Ye),
- ... (25 more removed lines; see GitHub link above)
+       guarded(EE) {
+         try {
+           EE()
+         } catch (mE) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", mE)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1379-L1397` → after: `L724-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L724-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L724-L735) · [Before (L1379-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1379-L1397)

```diff
-       preload(ee) {
-         const Pe = (0, Me.k)(ee) ? [ee] : (0, Me.s)(ee);
-         if (0 === Pe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
-         for (const Ne of Pe) this.loadSound(this.stereoSounds, Ne)
-       }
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
- ... (3 more removed lines; see GitHub link above)
+     }((function(EE) {
+       try {
+         if (!kE.take(EE.why)) return;
+         const mE = function(EE) {
+             var mE;
+             return {
+               ...EE,
+               dpr: (0, DE.m)(),
+               displayScale: null !== (mE = (0, NE.e)()) && void 0 !== mE ? mE : null,
+               fullscreen: YE(),
+               iframe: (0, FE.i)(),
+               pageMs: performance.now()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1399-L1410` → after: `L737-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L737-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L737-L778) · [Before (L1399-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1399-L1410)

```diff
-           }
-         })
-       }
-       loadSound(ee, Pe) {
-         const Ne = ee[Pe];
-         if (Ne) return Ne;
-         const qe = this.makeSound(ee, Pe);
-         for (const Ye of null !== (ye = (0, Me.n)(Pe)) && void 0 !== ye ? ye : []) {
-           var ye;
-           ee[Ye] || this.makeSound(ee, Ye)
-         }
-         return qe
+           }(EE),
+           uE = function(EE) {
+             const {
+               fromN: mE,
+               toN: XE,
+               why: uE,
+               fullscreen: OE,
+               iframe: pE
+             } = EE;
+             return [`pixel n ${vE(mE)} to ${vE(XE)}`, uE, nE(EE), VE(EE), "fullscreen " + (OE ? "yes" : "no"), "iframe " + (pE ? "yes" : "no")].join(", ")
+           }(mE),
+           OE = function(EE) {
+             return {
+               why: EE.why,
+               fps: null === EE.fps ? "unread" : "read",
+               displayScale: null === EE.displayScale ? "none" : "measured",
+ ... (26 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1412-L1415` → after: `L780-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L780-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L780-L787) · [Before (L1412-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1412-L1415)

```diff
-       makeSound(ee, Pe) {
-         (0, Ve.b)(Pe);
-         const Ne = new We(Pe, he.d.get("soundVolume"));
-         return ee[Pe] = Ne, Ne
+     }), (() => {
+       var EE;
+       const mE = (0, DE.I)(OE.e.get("clientEscMenuOptions").pixelScale);
+       return {
+         n: null !== (EE = Rm()) && void 0 !== EE ? EE : Bm(),
+         target: um(),
+         pixelScale: mE,
+         auto: Pm()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1417-L1418` → after: `L789-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L789-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L789-L795) · [Before (L1417-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1417-L1418)

```diff
-       freeSoundsAfterGame() {
-         (0, Fe.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+     }));
+ 
+     function rm() {
+       var EE, mE, XE, uE, OE;
+       return {
+         fps: null !== (EE = null === (mE = jm) || void 0 === mE || null === (XE = mE.windows.at(-1)) || void 0 === XE ? void 0 : XE.fps) && void 0 !== EE ? EE : null,
+         targetFps: null !== (uE = null === (OE = jm) || void 0 === OE ? void 0 : OE.lastTarget()) && void 0 !== uE ? uE : null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1420-L1422` → after: `L797-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L797-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/279.js#L797-L838) · [Before (L1420-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/279.js#L1420-L1422)

```diff
-       freeSounds() {
-         for (const ee of [this.stereoSounds, this.spatialSounds])
-           for (const [Pe, Ne] of Object.entries(ee)) !He.b.has((0, Me.i)(Pe)) && Ne.loaded() && (Ne.unloadOnceIdle(), delete ee[Pe])
+     }
+ 
+     function Zm(EE, mE) {
+       null !== jm && um() !== Fm || km.note(EE, mE)
+     }
+ 
+     function dm(EE) {
+       eE.f.setItem(qm(), {
+         ...Cm(),
+         ...EE,
+         gpu: Qm
+       })
+     }
+     let am = 0,
+       tm = 0,
+       EX = 0,
+ ... (26 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [278, 280];
+ export const ids = [280];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L7)

```diff
-   41695: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       openTeamRace: () => dP,
-       showTeamRaceResult: () => VP
+   41273: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => uE,
+       f: () => OE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L9-L37` → after: `L9-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L9-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L9-L282) · [Before (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L9-L37)

```diff
-     Ne(4672), Ne(39082), Ne(39089);
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(64),
-       Ye = Ne(1535),
-       te = Ne(1834),
-       le = Ne(38478),
-       se = Ne(4123),
-       Qe = Ne(1874),
-       xe = Ne(3235),
-       Re = Ne(1974),
-       Le = (Ne(5214), Ne(2742)),
-       me = Ne(3988),
-       he = Ne(4857),
-       ue = Ne(3005),
-       He = Ne(2080),
- ... (13 more removed lines; see GitHub link above)
+     const uE = "renderer",
+       OE = "bloxdRenderer"
+   },
+   41268: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => MX,
+       f: () => Am,
+       i: () => Um,
+       j: () => oX,
+       m: () => hm,
+       n: () => gm,
+       p: () => Km,
+       q: () => DX,
+       r: () => ym,
+       t: () => Tm,
+       v: () => cX,
+ ... (258 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L39-L41` → after: `L284-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L284-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L284-L317) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L39-L41)

```diff
- 
-     function De(ee) {
-       return `TeamRaceTeam-${ee}`
+     async function ZE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NE,
+         uE = null,
+         OE = !1;
+       const pE = async () => {
+         const XE = await EE.requestAdapter({
+           powerPreference: zE.b
+         });
+         if (null === XE) return "error";
+         const pE = await XE.requestDevice();
+         if (OE) return pE.destroy(), "timeout";
+         uE = pE;
+         const lE = uE.lost.then((() => "error")),
+           UE = await Promise.race([rE(uE, mE), lE]);
+         return "error" === UE ? "error" : function(EE) {
+           return !(EE.length < GE * xE) && YE.every((mE => {
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L44-L56` → after: `L321-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L321-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L321-L326) · [Before (L44-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L44-L56)

```diff
-     function Je(ee) {
-       let {
-         team: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Ye.D)();
-       return (0, We.jsxs)("span", {
-         className: qe()("TeamRaceTeamName", De(Pe)),
-         children: [(0, We.jsx)(ze.e, {
-           team: Pe
-         }), " ", ke(Ne, Pe)]
-       })
+     function aE() {
+       try {
+         return new URLSearchParams(window.location.search).has(dE)
+       } catch {
+         return !1
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L60-L65` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L339) · [Before (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L60-L65)

```diff
-       const [Pe, Ne] = ee.teams, Me = Pe.superGems + Ne.superGems;
-       if (Me <= 0 || Pe.superGems === Ne.superGems) return [50, 50];
-       const qe = Pe.superGems > Ne.superGems,
-         [ye, Ye] = qe ? [Pe.superGems, Ne.superGems] : [Ne.superGems, Pe.superGems],
-         te = Ye > 0 ? Math.min(Math.ceil(100 * ye / Me), 99) : 100;
-       return qe ? [te, 100 - te] : [100 - te, te]
+       return EE.includes("Web page caused context loss and was blocked")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L68-L140` → after: `L342-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L342-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L342-L354) · [Before (L68-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L68-L140)

```diff
-     function pe(ee) {
-       let {
-         race: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Ye.D)(), [Me, te] = Pe.teams, le = ve(Pe), se = le[0], [Qe, xe] = (0, ye.useState)(50);
-       return (0, ye.useEffect)((() => {
-         const ee = requestAnimationFrame((() => {
-           xe(se)
-         }));
-         return () => {
-           cancelAnimationFrame(ee)
-         }
-       }), [se]), (0, We.jsxs)("div", {
-         className: "TeamRaceVersus",
- ... (57 more removed lines; see GitHub link above)
+     function pm() {
+       const EE = document.createElement("canvas");
+       let mE = "";
+       EE.addEventListener("webglcontextcreationerror", (EE => {
+         mE = EE.statusMessage
+       }));
+       try {
+         var XE, uE;
+         null === (XE = EE.getContext("webgl")) || void 0 === XE || null === (uE = XE.getExtension("WEBGL_lose_context")) || void 0 === uE || uE.loseContext()
+       } catch (OE) {
+         return String(OE)
+       }
+       return mE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L144-L160` → after: `L358-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L358-L361) · [Before (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L144-L160)

```diff
-       let {
-         race: Pe
-       } = ee;
-       const {
-         t: Ne,
-         selectedLanguage: Me
-       } = (0, Ye.D)();
-       if (Date.now() >= Pe.endsAtMs) {
-         const ee = (0, Ye.g)(Me.code, "teamRace:raceOver", Pe.fixAtMs, {
-           day: "numeric",
-           month: "short"
-         });
-         return (0, We.jsx)("span", {
-           className: "TeamRaceOver SmallTextBold",
-           children: Ne("teamRace:raceOver", {
-             date: ee
- ... (1 more removed lines; see GitHub link above)
+       let mE;
+       try {
+         mE = EE.getContext("webgl", {
+           powerPreference: zE.b
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L163-L190` → after: `L366-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L366-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L366-L372) · [Before (L163-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L163-L190)

```diff
-       return (0, We.jsxs)("span", {
-         className: "TeamRaceClock",
-         children: [(0, We.jsx)(Qe.b, {
-           name: "hourglass"
-         }), (0, We.jsx)(je.e, {
-           toTime: Pe.endsAtMs,
-           short: !0
-         })]
-       })
-     }
-     const ne = "nova",
-       Ue = "hands_0";
- 
-     function we(ee) {
-       var Pe;
-       return null !== (Pe = ee.hyperPack) && void 0 !== Pe ? Pe : null
- ... (12 more removed lines; see GitHub link above)
+       if (null === mE) return null;
+       let XE = null;
+       try {
+         const EE = mE.getParameter(mE.MAX_TEXTURE_SIZE);
+         XE = "number" === typeof EE && EE > 0 ? EE : null
+       } catch {
+         XE = null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L195` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L393) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L195)

```diff
-       return null === Ee(ee, Pe).pack
+       return Lm.has(mE) || "chrome_os" === EE && Mm.has(mE)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L199-L213` → after: `L405-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L405-L407) · [Before (L199-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L199-L213)

```diff
-       var Ne, Me;
-       if ("gloves" === Pe) {
-         var qe, ye;
-         const Pe = we(ee);
-         return null !== (qe = null === Pe ? null : null === (ye = (0, de.l)(Pe)) || void 0 === ye ? void 0 : ye.cosmetics) && void 0 !== qe ? qe : {
-           hands: Ue
-         }
-       }
-       const {
-         pack: Ye,
-         cut: te
-       } = Ee(ee, Pe), le = null !== (Ne = null === Ye ? null : null === (Me = (0, de.l)(Ye)) || void 0 === Me ? void 0 : Me.cosmetics) && void 0 !== Ne ? Ne : He.e[ne].cosmetics;
-       return te ? {
-         shoes: le.shoes
-       } : le
+       if ("chrome_os" !== EE) return !1;
+       const XE = mE();
+       return null !== XE && om.has((0, lE.l)(XE.vendor, XE.renderer))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L217-L252` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L411) · [Before (L217-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L217-L252)

```diff
-       var Pe;
-       let {
-         prizes: Ne,
-         piece: Me,
-         className: ye,
-         onOpen: te
-       } = ee;
-       const {
-         t: le
-       } = (0, Ye.D)(), {
-         pack: se,
-         cut: xe
-       } = Ee(Ne, Me), Re = "gloves" === Me ? function(ee) {
-         var Pe, Ne;
-         const Me = we(ee);
-         return null !== (Pe = null !== (Ne = null === Me ? null : (0, Xe.c)(Me)) && void 0 !== Ne ? Ne : (0, Xe.g)("hands", Ue)) && void 0 !== Pe ? Pe : (0, Ze.h)(ne)
- ... (20 more removed lines; see GitHub link above)
+       return cm.has(EE)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L255-L267` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L414-L420) · [Before (L255-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L255-L267)

```diff
-     function Ge(ee, Pe) {
-       const {
-         topPack: Ne,
-         restPack: Me
-       } = ee, qe = we(ee);
-       return (0, ye.useMemo)((() => ({
-         cosmetics: oe({
-           topPack: Ne,
-           restPack: Me,
-           hyperPack: qe
-         }, Pe),
-         emote: null
-       })), [Ne, Me, qe, Pe])
+     function ym(EE, mE, XE) {
+       if ("android_qualcomm" === EE && mE === Cm && "mobileAndroid" === XE) return "adreno6_webgl2";
+       if (!Um.has(EE)) return null;
+       if ("android_arm" === EE && mE === qm) return "bifrost_webgl2";
+       if ("chromeos_intel" === EE) return "cros_intel_webgl2";
+       const uE = "windows_intel_low" === EE ? Im.get(mE) : void 0;
+       return void 0 !== uE ? uE : "android_arm" === EE && mE === Dm && "mobileAndroid" !== XE ? "webgpu_default" : "webgl_default"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L271-L293` → after: `L424-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L424-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L424-L430) · [Before (L271-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L271-L293)

```diff
-       let {
-         prizes: Pe,
-         piece: Ne,
-         name: Me
-       } = ee;
-       const qe = Ge(Pe, Ne);
-       return (0, We.jsx)("div", {
-         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
-         role: "img",
-         "aria-label": Me,
-         children: (0, We.jsx)(Se.c, {
-           outfit: qe,
-           fallback: (0, We.jsx)(ge, {
-             prizes: Pe,
-             piece: Ne,
-             className: "TeamRaceHeroWornFallback"
- ... (7 more removed lines; see GitHub link above)
+       return im((() => {
+         var mE, XE, uE, OE;
+         const UE = null !== (mE = null === (XE = EE.info) || void 0 === XE ? void 0 : XE.vendor) && void 0 !== mE ? mE : "";
+         return "windows" === (0, LE.getOperatingSystem)() && "" !== UE && "intel" !== (0, LE.normaliseGpuVendor)(UE) ? null : ((0, LE.seedGpuVendor)(UE), (0, bE.k)() ? "webgl_default" : ym((0, pE.j)(), function(EE, mE, XE) {
+           return XE !== qm || "" !== EE && !(0, lE.s)(EE, qm) ? (0, lE.h)(EE, mE) : qm
+         }(UE, null !== (uE = null === (OE = EE.info) || void 0 === OE ? void 0 : OE.architecture) && void 0 !== uE ? uE : "", (0, lE.u)()), eE.siteUsed))
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L297-L329` → after: `L434-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L434-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L434-L451) · [Before (L297-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L297-L329)

```diff
-       let {
-         prizes: Pe,
-         piece: Ne,
-         reveal: Me = !1,
-         onOpen: te,
-         name: le = "",
-         children: se
-       } = ee;
-       const {
-         t: Qe
-       } = (0, Ye.D)(), xe = (0, ye.useRef)(null);
-       return (0, Ke.e)(xe), (0, We.jsxs)("div", {
-         className: qe()("TeamRaceHero", {
-           TeamRaceHeroReveal: Me
-         }),
-         children: [(0, We.jsx)("div", {
- ... (17 more removed lines; see GitHub link above)
+       return im((() => {
+         var mE;
+         const XE = function(EE, mE, XE) {
+           const uE = mE.architecture.toLowerCase(),
+             OE = EE => "" === uE || EE.includes(uE);
+           if ("windows" !== EE || "amd" !== (0, LE.normaliseGpuVendor)(mE.vendor) || ![...Am.values()].some(OE)) return !1;
+           const lE = XE(),
+             UE = null === lE ? void 0 : (0, pE.o)(lE.renderer),
+             DE = void 0 === UE ? void 0 : Am.get(UE);
+           return void 0 !== DE && OE(DE)
+         }(null !== (mE = (0, LE.pageOperatingSystem)()) && void 0 !== mE ? mE : "other", EE, (() => {
+           var EE;
+           return null !== (EE = (0, zE.j)()) && void 0 !== EE ? EE : (0, zE.t)()
+         }));
+         if (!XE) return null;
+         const OE = ME.b.vega_igpu_webgpu_v1;
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L333-L340` → after: `L455-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L455-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L455-L464) · [Before (L333-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L333-L340)

```diff
-       return (0, We.jsx)("div", {
-         className: "TeamRaceBurst",
-         "aria-hidden": !0,
-         children: Array.from({
-           length: 8
-         }, ((ee, Pe) => (0, We.jsx)("span", {
-           style: {
-             transform: `rotate(${45*Pe}deg)`
+       var EE;
+       return {
+         gpu: null !== (EE = navigator.gpu) && void 0 !== EE ? EE : null,
+         webgl2: WE.i,
+         webgl1: () => function(EE) {
+           let mE, XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iE.c;
+           try {
+             mE = EE.getContext("webgl")
+           } catch {
+             mE = null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L342-L343` → after: `L466-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L466-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L466-L554) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L342-L343)

```diff
-         }, Pe)))
-       })
+           if (null === mE) return [Xm];
+           const uE = [];
+           try {
+             for (const OE of XE.extensions) null === mE.getExtension(OE) && uE.push(OE);
+             for (const [OE, pE] of Object.entries(XE.limits)) {
+               const EE = mE[OE],
+                 XE = "number" === typeof EE ? mE.getParameter(EE) : null;
+               ("number" !== typeof XE || XE < pE) && uE.push(`limit:${OE}`)
+             }
+             const EE = mE.getShaderPrecisionFormat(mE.VERTEX_SHADER, mE.HIGH_FLOAT);
+             (null === EE || EE.precision < XE.vertexHighFloatBits) && uE.push("precision:vertex_high_float")
+           } catch {
+             uE.push(um)
+           }
+           try {
+             var OE;
+ ... (73 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L346-L358` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L557-L559) · [Before (L346-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L346-L358)

```diff
-     function Ie(ee) {
-       let {
-         team: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Ye.D)();
-       return (0, We.jsxs)("span", {
-         className: qe()("TeamRaceBadge", De(Pe)),
-         children: [(0, We.jsx)(Qe.b, {
-           name: "award"
-         }), Ne("teamRace:profileBadge")]
-       })
+     function jm() {
+       var EE, mE;
+       return null !== (EE = null === (mE = Sm(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === mE ? void 0 : mE.asked) && void 0 !== EE ? EE : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L361-L362` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L563-L564) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L361-L362)

```diff
-     function ie(ee) {
-       return "rest" === ee ? "boots" : "skin"
+     function Qm() {
+       return zm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L365-L372` → after: `L567-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L567-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L567-L591) · [Before (L365-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L365-L372)

```diff
-     function Oe(ee, Pe, Ne) {
-       return "gloves" === Ne ? function(ee, Pe) {
-         return null === Pe ? ee("teamRace:skinGloves") : (0, Fe.j)(Pe)
-       }(ee, we(Pe)) : "boots" === Ne ? function(ee, Pe) {
-         return null === Pe ? ee("teamRace:skinBoots") : (0, Fe.j)(Pe)
-       }(ee, Pe.restPack) : function(ee, Pe) {
-         return null === Pe ? ee("teamRace:fullSkin") : (0, Fe.j)(Pe)
-       }(ee, Pe.topPack)
+     function Sm() {
+       let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, DE.k)("render") && "webgl1" === (0, DE.g)("renderer")) return {
+         asked: "webgl1",
+         from: "debug"
+       };
+       const mE = [
+         ["url", () => new URLSearchParams(window.location.search).get(IE.c)],
+         ["key", () => PE.f.getItem(IE.f)],
+         ["legacy", () => {
+           const mE = localStorage.getItem(mm);
+           return null !== mE && EE && localStorage.removeItem(mm), "1" === mE ? "webgl2" : null
+         }]
+       ];
+       for (const [XE, uE] of mE) {
+         let EE = null;
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L377-L392` → after: `L595-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L595-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L595-L599) · [Before (L377-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L377-L392)

```diff
-       let {
-         labelKey: Pe,
-         gems: Ne,
-         options: Me
-       } = ee;
-       const {
-         t: qe
-       } = (0, Ye.D)(), [ye, te = ""] = qe(Pe, {
-         ...Me,
-         gems: ce
-       }).split(ce).map((ee => ee.replace(/^ | $/g, "\xa0")));
-       return (0, We.jsxs)(We.Fragment, {
-         children: [ye, void 0 === Ne ? (0, We.jsx)(Ve.h, {}) : (0, We.jsx)(Ve.d, {
-           amount: Ne
-         }), te]
-       })
+       try {
+         return EE()
+       } catch {
+         return null
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L395-L396` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/280.js#L602-L607) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/280.js#L395-L396)

```diff
-     function be(ee, Pe) {
-       return null !== Pe && Pe <= ee.topPlaces ? "top" : null !== Pe && Pe <= ee.prizePlaces ? "skin" : "rest"
+     function sm(EE) {
+       try {
+         return EE()
+       } catch {
+         return !1
+       }
```
