# Changed — Bundle Modifications Report (Part 064 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `64 / 133` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 063](part-063.md) · [Part 065 →](part-065.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 17. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1785-L2055` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L212-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L212-L216) · [Before (L1785-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L1785-L2055)

```diff
-         const PP = vP.trim();
-         "" !== PP && "Enter" === zP && (pP("Loading"), gP(PP).then((PP => {
-           jP.current && ("error" in PP ? null === PP.error ? pP("Enter") : (LP(PP.error), pP("Error")) : pP("Success"))
-         })))
-       };
-       return (0, IP.jsxs)("div", {
-         className: "PlayerNameField",
-         onKeyDown: PP => {
-           PP.target === jP.current && "Escape" !== PP.key && PP.stopPropagation()
-         },
-         children: [(0, IP.jsxs)("div", {
-           className: sP()("AddFriendBodyOverlay", `AddFriendBodyOverlay${zP}`),
-           children: ["Loading" === zP && (0, IP.jsx)(lP.b, {}), "Success" === zP && (0, IP.jsx)(wP.b, {
-             name: "check"
-           }), "Error" === zP && xP]
-         }), (0, IP.jsxs)("div", {
- ... (255 more removed lines; see GitHub link above)
+         if (function(tt) {
+             return "loaded" === tt.state() && !tt.playing() && !tt._playLock
+           }(tt)) {
+           for (const pt of Rt) tt.off(pt, ht);
+           tt.unload(), null === pt || void 0 === pt || pt()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2151-L2340` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L219-L220) · [Before (L2151-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L2151-L2340)

```diff
-       return JP.response.then((PP => {
-         JP.answer = PP
-       })), JP
-     }
-     const GP = new Map;
- 
-     function lP(PP) {
-       GP.set(PP.lobbyName, PP)
-     }
- 
-     function wP(PP) {
-       const [JP] = (0, AP.useState)((() => function(PP) {
-         var JP;
-         const RP = null !== (JP = GP.get(PP)) && void 0 !== JP ? JP : null;
-         return null !== RP && void 0 !== RP && RP.answer && "error" in RP.answer ? null : RP
-       }(PP))), [RP, SP] = (0, AP.useState)((() => null !== JP && void 0 !== JP && JP.answer && "settings" in JP.answer ? JP.answer.settings : null)), [lP, wP] = (0, AP.useState)(!0), [IP, gP] = (0, AP.useState)(null !== RP), jP = (0, AP.useRef)(RP);
- ... (174 more removed lines; see GitHub link above)
+       for (const Lt of Rt) tt.on(Lt, ht);
+       ht()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   44376: (PP, JP, RP) => {
+   40424: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L66` → after: `L6-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L17) · [Before (L6-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L66)

```diff
-       default: () => UP
-     });
-     RP(8514);
-     var AP = RP(71),
-       fP = RP(44379),
-       sP = RP(44638),
-       SP = RP(44754),
-       GP = RP(44799),
-       lP = RP(44819),
-       wP = RP(41084),
-       IP = RP(40965),
-       gP = RP(44952),
-       jP = RP(45005),
-       vP = (RP(45029), RP(433)),
-       yP = RP(898),
-       zP = RP(1442),
- ... (45 more removed lines; see GitHub link above)
+       PartyStripFigures: () => Kt
+     });
+     var Lt = ht(64),
+       Rt = ht(6633),
+       At = ht(37499),
+       bt = ht(40430),
+       Ut = ht(40461),
+       Gt = ht(6619),
+       et = ht(1026),
+       kt = ht(39749),
+       mt = ht(39763),
+       Tt = ht(6631);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L70-L80` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/290.js#L87-L89) · [Before (L70-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/290.js#L70-L80)

```diff
-         heatmap: JP,
-         scale: RP,
-         fullyOpaqueFrom: XP,
-         bounds: kP,
-         fitBounds: qP,
-         schematic: eP,
-         controls: dP,
-         onStepTime: KP,
-         onShowAllTime: BP,
-         onTogglePlaying: QP,
-         getReadout: MP = null
+         people: pt,
+         onShown: ht,
+         onStills: et
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L82-L101` → after: `L91-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L91-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/290.js#L91-L111) · [Before (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/290.js#L82-L101)

```diff
-       const {
-         t: UP
-       } = (0, zP.A)(), {
-         clientEscMenuOptions: sJ
-       } = (0, pP.q)(["clientEscMenuOptions"]), lJ = (0, AP.useRef)(null), wJ = (0, AP.useRef)(null), IJ = (0, AP.useRef)(null), gJ = (0, xP.b)(lJ), [jJ, vJ] = (0, AP.useState)(!1), [yJ, zJ] = (0, AP.useState)(!1), [pJ, xJ] = (0, AP.useState)(!0), LJ = (0, AP.useRef)(!1), [HJ, ZJ] … [truncated]
-       mJ[0] === WJ[0] && mJ[1] === WJ[1] && mJ[2] === WJ[2] || (OJ(WJ), null !== YJ && iJ({
-         ...YJ,
-         position: SJ(YJ.position, SJ(mJ, GJ(WJ, -1)))
-       }));
-       const rJ = (0, AP.useMemo)((() => function(PP) {
-           return [PP.max[0] - PP.min[0] + 1, PP.max[1] - PP.min[1] + 1, PP.max[2] - PP.min[2] + 1]
-         }(kP)), [kP]),
-         XJ = (0, AP.useMemo)((() => function(PP, JP) {
-           const RP = [],
-             AP = [];
-           for (const [fP, sP] of Object.entries(PP.frequencies)) {
- ... (4 more removed lines; see GitHub link above)
+       const kt = (0, Lt.useRef)(null),
+         mt = (0, Lt.useRef)(ht);
+       mt.current = ht;
+       const Tt = (0, Lt.useRef)(!1),
+         Ot = (0, Lt.useRef)(null),
+         Kt = pt.map((tt => Object.entries((0, Rt.j)(tt.cosmetics)))),
+         it = JSON.stringify(Kt),
+         qt = (0, Lt.useMemo)((() => {
+           const tt = Kt.map(((tt, pt) => ({
+             cosmetics: tt,
+             size: 0 === pt ? Gt.d : Gt.e,
+             bC: null,
+             animation: bt.j,
+             lift: Gt.b
+           })));
+           return {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L104-L107` → after: `L114-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L114-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/290.js#L114-L204) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/290.js#L104-L107)

```diff
-           return {
-             positions: Int32Array.from(RP),
-             values: Float64Array.from(AP),
-             count: AP.length
+         }), [it]);
+       (0, Ut.d)(kt, At.g, qt), (0, Lt.useEffect)((() => {
+         var tt;
+         Tt.current = !1, null === (tt = mt.current) || void 0 === tt || tt.call(mt, !1)
+       }), [qt]);
+       const ot = void 0 !== et;
+       return (0, Lt.useEffect)((() => {
+         if (!ot) return;
+         const tt = new rt(kt.current, pt, et);
+         return Tt.current && tt.drawn(), Ot.current = tt, () => {
+           tt.stop(), Ot.current = null
+         }
+       }), [ot, it]), (0, ft.jsx)("div", {
+         className: "PartyStripFigures",
+         ref: kt
+       })
+ ... (75 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L109-L697` → after: `L206-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L206-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/290.js#L206-L214) · [Before (L109-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/290.js#L109-L697)

```diff
-         }(JP, WJ)), [JP, WJ]),
-         oJ = aP * sJ.cameraFOV / 100,
-         NJ = gJ.height > 0 ? gJ.width / gJ.height : 1,
-         cJ = (0, AP.useMemo)((() => function(PP, JP) {
-           return {
-             min: [PP.min[0] - JP[0], PP.min[1] - JP[1], PP.min[2] - JP[2]],
-             max: [PP.max[0] - JP[0] + 1, PP.max[1] - JP[1] + 1, PP.max[2] - JP[2] + 1]
-           }
-         }(qP, WJ)), [qP, WJ]),
-         FJ = RJ(cJ, NJ, oJ),
-         kJ = null !== YJ && void 0 !== YJ ? YJ : FJ,
-         qJ = (0, AP.useRef)({
-           fittedView: FJ,
-           fieldOfView: oJ,
-           mouseSensitivity: sJ.mouseSensitivity,
-           canLock: pJ
- ... (573 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     const Ut = bt([0, 0, 0], [0, 0, 0], .07),
+       Gt = (0, Rt.c)((0, Lt.e)(Ut), "mobIdle"),
+       et = bt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       kt = bt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       mt = (0, Rt.c)((0, Lt.e)(et), "gunReady"),
+       Tt = (0, Rt.c)((0, Lt.e)(kt), "gunAimed")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L699` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/290.js#L216) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/290.js#L699)

```diff
-   40548: (PP, JP, RP) => {
+   40437: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L702-L717` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/290.js#L219-L221) · [Before (L702-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/290.js#L702-L717)

```diff
-       d: () => fP,
-       f: () => yP,
-       j: () => vP,
-       k: () => GP,
-       l: () => pP,
-       m: () => jP,
-       o: () => wP,
-       r: () => xP,
-       t: () => IP,
-       u: () => lP,
-       y: () => gP
-     });
-     const AP = Math.PI / 2 - .001,
-       fP = .0066 * Math.PI / 180,
-       sP = 2 * Math.PI,
-       SP = 1e-9;
+       d: () => At
+     });
+     const Lt = new WeakMap;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L720-L729` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/290.js#L224) · [Before (L720-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/290.js#L720-L729)

```diff
-       JP.heading = PP.heading, JP.pitch = PP.pitch
-     }
- 
-     function lP(PP, JP) {
-       const RP = JP - PP;
-       return RP - sP * Math.floor((RP + Math.PI) / sP)
-     }
- 
-     function wP(PP, JP, RP) {
-       return PP + lP(PP, JP) * RP
+       return Lt.set(tt, pt), tt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L733-L765` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/290.js#L228-L229) · [Before (L733-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/290.js#L733-L765)

```diff
-       if (!Number.isFinite(PP)) return PP;
-       const JP = PP - sP * Math.floor(PP / sP);
-       return JP < sP ? JP : 0
-     }
- 
-     function gP(PP, JP) {
-       return PP + lP(PP, JP)
-     }
- 
-     function jP(PP) {
-       return PP < .5 ? 4 * PP * PP * PP : 1 - (-2 * PP + 2) ** 3 / 2
-     }
- 
-     function vP(PP) {
-       return Math.max(-AP, Math.min(AP, PP))
-     }
- ... (17 more removed lines; see GitHub link above)
+       var pt;
+       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L94) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/291.js#L4)

```diff
-   45504: (PP, JP, RP) => {
+   57305: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       PostMatchWinners: () => Ot
+     });
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(37499),
+       Ut = ht(40430),
+       Gt = ht(40461),
+       et = ht(2444),
+       kt = ht(40787),
+       mt = ht(40791),
+       Tt = ht(1504);
+     const Ot = (0, Lt.memo)((function(tt) {
+       var pt, ht;
+ ... (75 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L7` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/291.js#L97-L98) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/291.js#L7)

```diff
-       e: () => GP
+       h: () => mt,
+       j: () => Gt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L9-L12` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/291.js#L100-L101) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/291.js#L9-L12)

```diff
-     var AP = RP(4067),
-       fP = RP(1442),
-       sP = RP(39930),
-       SP = RP(1536);
+     var Lt = ht(40442),
+       Rt = ht(40437);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L14-L15` → after: `L103-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L103-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/291.js#L103-L161) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/291.js#L14-L15)

```diff
-     function GP(PP) {
-       return `AchievementDifficulty-${PP}`
+     function At(tt, pt) {
+       let [ht, Lt, Rt] = tt;
+       return [0, .5, 1].map((tt => ({
+         timeFraction: tt,
+         rotation: {
+           LL: "catmull-rom-spline",
+           point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
+         }
+       })))
+     }
+ 
+     function bt(tt, pt, ht) {
+       return {
+         Sh: 3200,
+         loop: !0,
+         tL: {
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L19-L38` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/291.js#L165-L166) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/291.js#L19-L38)

```diff
-       let {
-         difficulty: JP,
-         labelShown: RP = !0
-       } = PP;
-       const {
-         t: lP
-       } = (0, fP.A)(), wP = AP.i.indexOf(JP) + 1;
-       return (0, SP.jsxs)("span", {
-         className: `AchievementDifficultyPips ${GP(JP)}`,
-         children: [(0, SP.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: AP.i.map(((PP, JP) => (0, SP.jsx)("span", {
-             className: JP < wP ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, PP)))
-         }), (0, SP.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       var pt;
+       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L40-L699` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/291.js#L168) · [Before (L40-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/291.js#L40-L699)

```diff
-   },
-   45524: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => GP
-     });
-     var AP = RP(1337),
-       fP = RP.n(AP),
-       sP = RP(1442),
-       SP = RP(1536);
- 
-     function GP(PP) {
-       let {
-         value: JP,
-         target: RP,
-         compact: AP = !1
-       } = PP;
- ... (644 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L4)

```diff
-   40804: (PP, JP, RP) => {
+   40451: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L6-L7)

```diff
-       d: () => nP,
-       f: () => ZP
+       e: () => Ut,
+       i: () => bt,
+       l: () => Rt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L9-L35` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L10-L15) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L9-L35)

```diff
-     var AP = RP(3626),
-       fP = RP(1781),
-       sP = RP(71),
-       SP = RP(8524),
-       GP = RP(3592),
-       lP = RP(1548),
-       wP = RP(2404),
-       IP = RP(2359),
-       gP = RP(1784),
-       jP = RP(1442),
-       vP = RP(40810),
-       yP = RP(1337),
-       zP = RP.n(yP),
-       pP = RP(1630),
-       xP = RP(1706),
-       LP = RP(1521),
- ... (11 more removed lines; see GitHub link above)
+     const Lt = 1024,
+       Rt = 16,
+       At = 36e4;
+     class bt {
+       constructor(tt) {
+         this.boneCount = tt, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * tt), this.position = new Float64Array(3 * tt), this.scale = new Float64Array(3 * tt).fill(1), this.touched = new Uint8Arra … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L37-L39` → after: `L17-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L17-L25) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L37-L39)

```diff
- 
-       function cP() {
-         return !aP && (NP(), !0)
+       clampToLimits() {
+         for (let tt = 0; tt < this.boneCount; tt++)
+           if (0 !== this.touched[tt])
+             for (let pt = 3 * tt; pt < 3 * tt + 3; pt++) {
+               const tt = this.rotation[pt],
+                 ht = this.position[pt],
+                 bt = this.scale[pt];
+               tt >= -36e4 && tt <= At || (this.rotation[pt] = Gt(tt, At)), ht >= -1024 && ht <= Lt || (this.position[pt] = Gt(ht, Lt)), bt >= -Rt && bt <= Rt || (this.scale[pt] = Gt(bt, Rt, 1))
+             }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L41-L46` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L27-L31) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L41-L46)

```diff
-       return (0, fP.h)("PlayerPhysicsTypeUpdate", (PP => {
-         PP !== oP.current && (oP.current = PP, PP === SP.s.SLEEPING ? (rP.current || (mP.current = wP.gameBridge.lookup("cameraZoom", null), rP.current = !0), OP.current = !0, wP.gameBridge.send("setCameraZoom", 3), RP(!0), hP(function() {
-           for (const PP of wP.gameBridge.lookup("blocksStandingOn", null)) {
-             if (vP.c.leafBeds.includes(PP)) return console.log(`Found leaf bed: ${PP}`), 1;
-             if (vP.c.woolBeds.includes(PP)) return console.log(`Found woold bed: ${PP}`), 2;
-             if (vP.c.strongBeds.includes(PP)) return console.log(`Found strong bed ${PP}`), 3
+       reset() {
+         for (let tt = 0; tt < this.boneCount; tt++)
+           if (0 !== this.touched[tt]) {
+             this.touched[tt] = 0;
+             for (let pt = 3 * tt; pt < 3 * tt + 3; pt++) this.rotation[pt] = 0, this.position[pt] = 0, this.scale[pt] = 1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L48-L139` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L33) · [Before (L48-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L48-L139)

```diff
-           return 1
-         }())) : (rP.current = !1, RP(!1), nP(null), hP(1)))
-       })), (0, sP.useEffect)((() => () => {
-         (0, lP.p)(ZP)
-       }), []), (0, sP.useEffect)((() => {
-         JP ? (0, lP.q)(ZP) : ((0, lP.p)(ZP), OP.current && (wP.gameBridge.send("setCameraZoom", mP.current), OP.current = !1))
-       }), [JP]), (0, LP.t)("overlay", XP, cP, JP), (0, HP.jsx)(AP.e, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
-         in: JP,
-         timeout: 300,
-         nodeRef: XP,
-         unmountOnExit: !0,
-         children: (0, HP.jsx)("div", {
-           ref: XP,
-           onClick: PP => {
- ... (76 more removed lines; see GitHub link above)
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L189-L190` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L36-L37) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L189-L190)

```diff
-       constructor() {
-         this.lostAtMs = null
+       constructor(tt) {
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * tt), this.position = new Float64Arra … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L192-L193` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L39-L40) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L192-L193)

```diff
-       update(PP, JP) {
-         return PP ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= JP, JP - this.lostAtMs >= 250)
+       touch(tt, pt, ht) {
+         0 === this.touched[tt] && (this.touched[tt] = 1, this.touchedBones[this.touchedCount++] = tt), this.boneWeight[tt] += pt, ht && (this.overrides[tt] = 1)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L195-L196` → after: `L42-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L42-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L42-L63) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L195-L196)

```diff
-       reset() {
-         this.lostAtMs = null
+       applyTo(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         for (let Rt = 0; Rt < this.touchedCount; Rt++) {
+           const At = this.touchedBones[Rt],
+             bt = this.boneWeight[At];
+           if (ht || 1 === this.overrides[At]) {
+             const ht = pt * Math.min(1, bt);
+             for (let pt = 3 * At; pt < 3 * At + 3; pt++) tt.rotation[pt] += (this.rotation[pt] / bt - tt.rotation[pt]) * ht, tt.position[pt] += (this.position[pt] / bt - tt.position[pt]) * ht, tt.scale[pt] += (1 + this.scaleDelta[pt] / bt - tt.scale[pt]) * ht
+           } else {
+             const ht = Lt && bt > 1 ? pt / bt : pt;
+             for (let pt = 3 * At; pt < 3 * At + 3; pt++) tt.rotation[pt] += this.rotation[pt] * ht, tt.position[pt] += this.position[pt] * ht, tt.scale[pt] *= 1 + this.scaleDelta[pt] * ht
+           }
+           tt.touched[At] = 1
+         }
+       }
+       clear() {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L200-L205` → after: `L92-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L92-L102) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L200-L205)

```diff
-       constructor(PP, JP) {
-         this.press = PP, this.release = JP, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(PP, JP, RP, AP) {
-         if (PP && null === this.downAtMs) return this.downAtMs = RP, this.latched = AP, void(this.token = this.press(AP));
-         null !== this.downAtMs && (this.latched ? PP && this.end() : !JP && RP - this.downAtMs >= 40 && this.end())
+       createAnimationScript(tt) {
+         const {
+           Sh: pt,
+           loop: ht,
+           tL: Lt
+         } = tt;
+         return {
+           Sh: Math.round(pt),
+           Jh: this.createLoopMode(null !== ht && void 0 !== ht && ht),
+           tL: this.createNodeSkeletonAnimationScript(null !== Lt && void 0 !== Lt ? Lt : null)
+         }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L207-L208` → after: `L104-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L104-L113) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L207-L208)

```diff
-       isLatched() {
-         return null !== this.downAtMs && this.latched
+       createLoopMode(tt) {
+         switch (tt) {
+           case !1:
+             return Lt.j.NoLoop;
+           case !0:
+             return Lt.j.LoopOnLastFrame;
+           case "hold-on-last-frame":
+             return Lt.j.HoldOnLastFrame
+         }
+         throw new Error(`Invalid loop mode schema: ${tt}`)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L210-L211` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L115-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L115-L122) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L210-L211)

```diff
-       unlatch() {
-         this.latched = !1
+       createNodeSkeletonAnimationScript(tt) {
+         if (null === tt) return null;
+         const pt = {};
+         for (const ht in tt) {
+           const Lt = tt[ht];
+           pt[ht] = this.createNodeAnimationScript(Lt)
+         }
+         return pt
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L213-L214` → after: `L124-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L124-L132) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L213-L214)

```diff
-       cancel() {
-         null !== this.downAtMs && this.end()
+       createNodeAnimationScript(tt) {
+         const {
+           timeline: pt
+         } = tt, ht = pt.filter((tt => Number.isFinite(tt.timeFraction)));
+         return ht.sort(((tt, pt) => tt.timeFraction - pt.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(ht, "rotation", Ot),
+           position: this.createTimelineFromKeyframes(ht, "position", ft),
+           scale: this.createTimelineFromKeyframes(ht, "scale", ft, it)
+         }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L216-L218` → after: `L134-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L134-L156) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L216-L218)

```diff
-       end() {
-         const PP = this.token;
-         this.downAtMs = null, this.token = null, this.latched = !1, this.release(PP)
+       createTimelineFromKeyframes(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt => tt;
+         const Rt = [];
+         for (const et of tt) {
+           const tt = et[pt];
+           if (tt) {
+             const pt = this.createAnimationFrameWithoutPrecomputes(et.timeFraction, tt, Lt);
+             mt(pt) && Rt.push(pt)
+           }
+         }
+         const At = [];
+         for (let et = 0; et < Rt.length; et++) {
+           var bt, Ut, Gt;
+           const tt = Rt[et],
+             pt = null !== (bt = Rt[et - 1]) && void 0 !== bt ? bt : tt,
+             Lt = null !== (Ut = Rt[et + 1]) && void 0 !== Ut ? Ut : tt,
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L220-L266` → after: `L158-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L158-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L158-L165) · [Before (L220-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L220-L266)

```diff
-     }
-     const WP = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       mP = PP => {
-         let JP = null;
-         const RP = new aP.b,
-           AP = () => {
-             JP && (((PP, JP, RP) => {
-               switch (RP.kind) {
-                 case "reload":
-                   return void JP.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void JP.specialActionUp(RP.action);
-                 case "customButton":
- ... (31 more removed lines; see GitHub link above)
+       createAnimationFrameWithoutPrecomputes(tt, pt, ht) {
+         let Lt, Rt, At = null;
+         var bt;
+         if ("object" === typeof pt && "point" in pt) At = null !== (bt = pt.LL) && void 0 !== bt ? bt : null, Lt = pt.point, Rt = pt.point;
+         else if ("object" === typeof pt && "pre" in pt) {
+           var Ut;
+           At = null !== (Ut = pt.LL) && void 0 !== Ut ? Ut : null, Lt = pt.pre, Rt = pt.post
+         } else Lt = pt, Rt = pt;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L268-L287` → after: `L167-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L167-L170) · [Before (L268-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L268-L287)

```diff
-           update: (SP, GP, wP, IP) => {
-             var jP;
-             const vP = (0, TP.j)(PP.contextActionInputs()),
-               yP = null !== (jP = vP[0]) && void 0 !== jP ? jP : WP;
-             (0, hP.b)((0, TP.e)(yP) ? yP : null);
-             const zP = (0, TP.b)(vP);
-             (0, hP.c)(zP);
-             const pP = (0, lP.j)("actionButton");
-             if (zP) {
-               const PP = RP.update(GP.wasPressed(pP), GP.isHeld(pP), wP, IP);
-               "tap" === PP ? sP(SP, yP, [pP], wP) : "hold" === PP && (gP.d.consumeButton(pP), fP.m.lg(ZP.i, vP))
-             } else RP.release(), GP.wasPressed(pP) && sP(SP, yP, [pP], wP);
-             JP && wP - JP.atMs >= 40 && !JP.heldBy.some((PP => (0, DP.F)(GP.frame.values, PP))) && AP()
-           },
-           pressPicked: (PP, JP) => {
-             sP(PP, JP, [(0, lP.j)("menuConfirm"), (0, lP.j)("actionButton")], performance.now())
- ... (4 more removed lines; see GitHub link above)
+           timeFraction: tt,
+           LL: this.createLerpMode(At),
+           pre: ht(Lt),
+           post: ht(Rt)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L289-L302` → after: `L172-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L172-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L172-L180) · [Before (L289-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L289-L302)

```diff
-       };
-     var OP = RP(10498);
-     var rP = RP(45106),
-       XP = RP(11091),
-       oP = RP(3902),
-       NP = RP(10556),
-       cP = RP(11198);
-     var FP = RP(45103),
-       kP = RP(11203),
-       qP = RP(45117),
-       eP = RP(11181),
-       dP = RP(11093),
-       KP = RP(11099),
-       BP = RP(11105);
+       }
+       createLerpMode(tt) {
+         return null === tt ? Lt.g.Linear : et.LERP_MODE_SCHEMA_MAPPING[tt]
+       }
+     }
+     et.LERP_MODE_SCHEMA_MAPPING = {
+       linear: Lt.g.Linear,
+       "catmull-rom-spline": Lt.g.CatmullRomSpline
+     };
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L305` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L183) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L305)

```diff
-         this.bodies = PP, this.gesture = new aP.b, this.zoomBodies = null
+         this.animationSchema = tt
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L307-L311` → after: `L185-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L185-L195) · [Before (L307-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L307-L311)

```diff
-       update(PP, JP, RP, AP, fP) {
-         if (!fP) return this.release(), PP.wasPressed(JP);
-         if (null !== this.zoomBodies) return PP.isHeld(JP) || this.endZoom(), !1;
-         const sP = this.gesture.update(PP.wasPressed(JP), PP.isHeld(JP), RP, AP);
-         return "hold" === sP && PP.isHeld(JP) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === sP
+       createAnimationScript() {
+         const {
+           animation_length: tt,
+           loop: pt,
+           bones: ht
+         } = this.animationSchema;
+         return {
+           Sh: Math.round(1e3 * tt),
+           Jh: this.createLoopMode(null !== pt && void 0 !== pt && pt),
+           tL: this.createNodeSkeletonAnimationScript(null !== ht && void 0 !== ht ? ht : null)
+         }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L313-L314` → after: `L197-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L197-L206) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L313-L314)

```diff
-       release() {
-         this.gesture.release(), this.endZoom()
+       createLoopMode(tt) {
+         switch (tt) {
+           case !1:
+             return Lt.j.NoLoop;
+           case !0:
+             return Lt.j.LoopOnLastFrame;
+           case "hold_on_last_frame":
+             return Lt.j.HoldOnLastFrame
+         }
+         throw new Error(`Invalid Blockbench loop mode schema: ${tt}`)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L316-L318` → after: `L208-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L208-L215) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L316-L318)

```diff
-       endZoom() {
-         var PP;
-         null === (PP = this.zoomBodies) || void 0 === PP || PP.zoom(!1), this.zoomBodies = null
+       createNodeSkeletonAnimationScript(tt) {
+         if (null === tt) return null;
+         const pt = {};
+         for (const ht in tt) {
+           const Lt = tt[ht];
+           pt[ht] = this.createNodeAnimationScript(Lt)
+         }
+         return pt
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L320-L326` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L217-L222) · [Before (L320-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L320-L326)

```diff
-     }
-     var CP = RP(11002),
-       MP = RP(11056);
-     const UP = () => CP.c[(0, jP.k)().tapHoldTime].wheelMs,
-       tP = () => ((0, IP.b)(), (0, MP.c)("controllerMenuKey")),
-       bP = (PP, JP, RP) => new iP((RP => {
-         const AP = PP.bodies();
+       createNodeAnimationScript(tt) {
+         const {
+           rotation: pt,
+           position: ht,
+           scale: Lt
+         } = tt;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L328-L329` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L224-L226) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L328-L329)

```diff
-           bodies: AP,
-           press: JP(AP, RP)
+           rotation: this.createAnimationTimeline(null !== pt && void 0 !== pt ? pt : null, ot, Ot, !0),
+           position: this.createAnimationTimeline(null !== ht && void 0 !== ht ? ht : null, Qt, ft, !1),
+           scale: this.createAnimationTimeline(null !== Lt && void 0 !== Lt ? Lt : null, Kt, ft, !1)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L331-L425` → after: `L228-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L228-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L228-L246) · [Before (L331-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L331-L425)

```diff
-       }), (PP => {
-         let {
-           bodies: JP,
-           press: AP
-         } = PP;
-         RP(JP, AP)
-       })),
-       VP = {
-         running: !1,
-         latchedAtMs: -1 / 0
-       },
-       EP = PP => {
-         const JP = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
- ... (79 more removed lines; see GitHub link above)
+       }
+       createAnimationTimeline(tt, pt, ht, Lt) {
+         if (null === tt) return [];
+         (Array.isArray(tt) || "number" === typeof tt) && (tt = {
+           "0.0": tt
+         });
+         const Rt = Object.entries(tt).map((tt => {
+           let [ht, Lt] = tt;
+           const Rt = Number(ht) / this.animationSchema.animation_length;
+           return this.createAnimationFrameWithoutPrecomputes(Rt, Lt, pt)
+         })).filter(mt);
+         Rt.sort(((tt, pt) => tt.timeFraction - pt.timeFraction)), Lt && function(tt) {
+           for (let pt = 1; pt < tt.length; pt++) {
+             const ht = tt[pt - 1].post,
+               Lt = tt[pt],
+               Rt = Yt(Lt.pre),
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L427` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L248-L249) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L427)

```diff
-               mode: wP.sneakMode
+               pre: Rt,
+               post: At
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L429-L512` → after: `L251-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L251-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L251-L263) · [Before (L429-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L429-L512)

```diff
-           },
-           LJ = (PP, JP) => {
-             const RP = (0, lP.j)("chat");
-             if ("off" === (0, jP.k)().quickChat) return void(PP.wasPressed(RP) && (gP.d.consumeButton(RP), fP.m.lg(XP.c)));
-             const AP = uP.update(PP.wasPressed(RP), PP.isHeld(RP), JP, UP());
-             "tap" === AP || "hold" === AP && null === (0, zP.b)() ? fP.m.lg(XP.c) : "hold" === AP && (gP.d.consumeButton(RP), fP.m.lg(HP.q))
-           },
-           HJ = (JP, RP) => {
-             ((PP, JP) => {
-               const RP = (0, LP.d)(),
-                 AP = (0, lP.j)("emoteWheel");
-               if ("wheel" === (0, jP.k)().emoteButton) return PP.wasPressed(AP) && (gP.d.consumeButton(AP), fP.m.lg("requestEmoteWheelPadOpen", !0)), (0, LP.d)() !== RP;
-               const sP = PJ.update(PP.wasPressed(AP), PP.isHeld(AP), JP, UP());
-               return "tap" === sP ? fP.m.lg("requestEmoteRepeatLast") : "hold" === sP && (gP.d.consumeButton(AP), fP.m.lg("requestEmoteWheelPadOpen", !1)), (0, LP.d)() !== RP
-             })(JP, RP) || LJ(JP, RP), JP.wasPressed((0, lP.j)("inventory")) && (gP.d.consumeButton((0, lP.j)("inventory")), (0, GP.G)(tP(), "inventory", PP.hasFullInventory())), JP.wasPressed((0, lP.j)("pause")) && (gP.d.consumeButton((0, lP.j)("pause")), (0, wP.c)() === SP.r.SOC … [truncated]
-               if ("shop" === (0, NP.d)()) return fP.m.lg(cP.m), void(0, GP.E)(PP, SP.r.SHOP, !0);
- ... (68 more removed lines; see GitHub link above)
+           }
+         }(Rt);
+         const At = [];
+         for (let et = 0; et < Rt.length; et++) {
+           var bt, Ut, Gt;
+           const tt = Rt[et],
+             pt = null !== (bt = Rt[et - 1]) && void 0 !== bt ? bt : tt,
+             Lt = null !== (Ut = Rt[et + 1]) && void 0 !== Ut ? Ut : tt,
+             kt = null !== (Gt = Rt[et + 2]) && void 0 !== Gt ? Gt : Lt;
+           At.push({
+             ...tt,
+             ...ht(pt.post, pt.timeFraction, tt.post, tt.timeFraction, Lt.pre, Lt.timeFraction, kt.pre, kt.timeFraction)
+           })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L515-L545` → after: `L267-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L267-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L267-L280) · [Before (L515-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L515-L545)

```diff
-   },
-   45106: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => yP,
-       e: () => pP,
-       h: () => vP
-     });
-     var AP = RP(1548),
-       fP = RP(5797),
-       sP = RP(11134),
-       SP = RP(40804),
-       GP = RP(2133),
-       lP = RP(1434),
-       wP = RP(10573),
-       IP = RP(11046),
-       gP = RP(11164);
- ... (15 more removed lines; see GitHub link above)
+       createAnimationFrameWithoutPrecomputes(tt, pt, ht) {
+         let Lt, Rt, At = null;
+         if ("object" === typeof pt && "post" in pt) {
+           var bt;
+           At = null !== (bt = pt.lerp_mode) && void 0 !== bt ? bt : null, Rt = ht(pt.post), Lt = void 0 !== pt.pre ? ht(pt.pre) : Rt
+         } else {
+           const tt = ht(pt);
+           Rt = tt, Lt = tt
+         }
+         return {
+           timeFraction: tt,
+           LL: this.createLerpMode(At),
+           pre: Lt,
+           post: Rt
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L548-L563` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L283-L284) · [Before (L548-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L548-L563)

```diff
-   },
-   45103: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => fP,
-       e: () => lP,
-       g: () => GP,
-       i: () => IP,
-       k: () => SP,
-       m: () => sP,
-       q: () => wP,
-       s: () => gP
-     });
-     var AP = RP(10502);
-     class fP {
-       constructor() {
-         this.fullTiltSinceMs = null
+       createLerpMode(tt) {
+         return null === tt ? Lt.g.Linear : kt.LERP_MODE_SCHEMA_MAPPING[tt]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L565-L571` → after: `L286-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L286-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L286-L304) · [Before (L565-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L565-L571)

```diff
-       update(PP, JP, RP) {
-         const fP = (0, AP.i)(PP, JP.lookDeadzone);
-         if (Math.hypot(fP.x, fP.y) < .9 || Math.abs(fP.x) < Math.abs(fP.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = RP);
-         const sP = (SP = JP.lookSensitivityX, Math.min(1, 100 / SP));
-         var SP;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (RP - this.fullTiltSinceMs - 250 * sP) / (200 * sP)))
+     }
+ 
+     function mt(tt) {
+       return Number.isFinite(tt.timeFraction) && Tt(tt.pre) && Tt(tt.post)
+     }
+ 
+     function Tt(tt) {
+       return Number.isFinite(tt[0]) && Number.isFinite(tt[1]) && Number.isFinite(tt[2])
+     }
+ 
+     function Ot(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+       const Gt = At - pt,
+         et = At - Lt,
+         kt = Ut - Lt,
+         mt = [null, null, null];
+       for (let Tt = 0; Tt < mt.length; Tt++) mt[Tt] = rt(tt[Tt], ht[Tt], Rt[Tt], bt[Tt], Gt, kt);
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L573-L574` → after: `L306-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L306-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L306-L312) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L573-L574)

```diff
-       reset() {
-         this.fullTiltSinceMs = null
+     }
+ 
+     function rt(tt, pt, ht, Lt, At, bt) {
+       return {
+         UL: Rt.d.computeShortestRotation(tt, ht) / At,
+         GL: Rt.d.computeShortestRotation(pt, Lt) / bt,
+         delta: Rt.d.computeShortestRotation(pt, ht)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L577-L686` → after: `L315-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L315-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L315-L328) · [Before (L577-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L577-L686)

```diff
-     const sP = (PP, JP, RP, fP, sP) => {
-         let SP = 1;
-         return "boost" === RP.lookCurve ? SP = PP.update(JP, RP, sP) : PP.reset(),
-           function(PP, JP) {
-             let {
-               yawBoost: RP = 1,
-               aiming: fP = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const sP = (0, AP.h)((0, AP.i)(PP, JP.lookDeadzone), JP.lookCurve),
-               SP = 220 * Math.PI / 180,
-               GP = fP ? JP.aimLookSensitivity / 100 : 1,
-               lP = JP.lookSensitivityX / 100 * GP,
-               wP = JP.lookSensitivityY / 100 * GP;
-             return {
-               yawRadPerSec: sP.x * SP * lP * RP * (JP.invertLookX ? -1 : 1),
-               pitchRadPerSec: sP.y * SP * .7 * wP * (JP.invertLookY ? -1 : 1)
- ... (94 more removed lines; see GitHub link above)
+ 
+     function ft(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+       const Gt = At - pt,
+         et = At - Lt,
+         kt = Ut - Lt,
+         mt = [null, null, null];
+       for (let Tt = 0; Tt < mt.length; Tt++) mt[Tt] = {
+         UL: (Rt[Tt] - tt[Tt]) / Gt,
+         GL: (bt[Tt] - ht[Tt]) / kt,
+         delta: Rt[Tt] - ht[Tt]
+       };
+       return {
+         RL: et,
+         AL: mt
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L689-L704` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L352-L355) · [Before (L689-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L689-L704)

```diff
-     class fP {
-       constructor() {
-         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
-       }
-       lostToPadScreen() {
-         this.regainPending = !0
-       }
-       filter(PP, JP) {
-         this.regainPending && (this.regainPending = !1, this.regainedAtMs = JP, this.graceEndsMs = JP + 500);
-         const RP = JP < this.graceEndsMs;
-         return RP && (PP.sneakPressed || PP.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, JP + 300))), PP.sneakHeld ? RP && PP.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
-           sneakHeld: PP.sneakHeld && !this.ignoringHeld,
-           sneakPressed: PP.sneakPressed && !this.ignoringHeld,
-           sneakTogglePressed: PP.sneakTogglePressed && !RP
-         }
-       }
+     const It = 1 / 16;
+ 
+     function Qt(tt) {
+       return [-tt[0] * It, tt[1] * It, tt[2] * It]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L707-L710` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L372) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L707-L710)

```diff
-   45090: (PP, JP, RP) => {
-     RP(11203)
-   },
-   45095: (PP, JP, RP) => {
+   40455: (tt, pt, ht) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L712` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L374-L377) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L712)

```diff
-       d: () => HP
+       b: () => bt,
+       c: () => At,
+       g: () => Lt,
+       j: () => Rt
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L714-L801` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/292.js#L379-L390) · [Before (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/292.js#L714-L801)

```diff
-     var AP = RP(23),
-       fP = RP(11134),
-       sP = RP(11139),
-       SP = RP(10529),
-       GP = RP(10562),
-       lP = RP(10541),
-       wP = RP(45103),
-       IP = RP(45106),
-       gP = RP(10573),
-       jP = RP(10502),
-       vP = RP(11046),
-       yP = RP(11164);
-     const zP = [{
-         isOpen: fP.k,
-         openButton: () => (0, SP.j)("emoteWheel"),
-         aim: PP => {
- ... (72 more removed lines; see GitHub link above)
+     let Lt = function(tt) {
+         return tt[tt.Linear = 0] = "Linear", tt[tt.CatmullRomSpline = 1] = "CatmullRomSpline", tt
+       }({}),
+       Rt = function(tt) {
+         return tt[tt.NoLoop = 0] = "NoLoop", tt[tt.LoopOnLastFrame = 1] = "LoopOnLastFrame", tt[tt.HoldOnLastFrame = 2] = "HoldOnLastFrame", tt
+       }({}),
+       At = function(tt) {
+         return tt[tt.Movement = 0] = "Movement", tt[tt.Action = 1] = "Action", tt[tt.Emote = 2] = "Emote", tt[tt.Custom = 3] = "Custom", tt
+       }({}),
+       bt = function(tt) {
+         return tt[tt.Start = 0] = "Start", tt[tt.Stop = 1] = "Stop", tt
+       }({})
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L10)

```diff
-   44357: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       getBlockFaces: () => jP,
-       getIngameIconUrl: () => zP,
-       getItemIconUrl: () => yP,
-       getItemTextureUrl: () => vP,
-       getParticleTextureUrl: () => pP
+   40476: (tt, pt, ht) => {
+     ht.d(pt, {
+       settleGuestBackupConflict: () => Ot
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L12-L23` → after: `L8-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L8-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/293.js#L8-L57) · [Before (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/293.js#L12-L23)

```diff
-     var AP = RP(6095),
-       fP = RP(40906),
-       sP = RP(11643),
-       SP = RP(5324);
-     const GP = new Set,
-       lP = new Set;
-     let wP = null;
- 
-     function IP(PP) {
-       GP.has(PP) || (GP.add(PP), lP.add(PP), wP ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${lP.size} names`, [...lP]), lP.clear(), wP = null
-       }), 1e3))
+     var Lt = ht(1410),
+       Rt = ht(2311),
+       At = ht(1532),
+       bt = ht(2266),
+       Ut = ht(22),
+       Gt = ht(2646),
+       et = ht(1429),
+       kt = ht(1159),
+       mt = ht(1348),
+       Tt = ht(2667);
+     async function Ot() {
+       try {
+         await bt.d;
+         const pt = await mt.userContextManager.getCurrentUserContext(),
+           ht = kt.e.heldConflict();
+         if (null === ht) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L27-L31` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/293.js#L61-L65) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/293.js#L27-L31)

```diff
-       try {
-         return (0, sP.getDefaultTexture)(PP, JP).url
-       } catch {
-         return IP(PP), null
-       }
+       let {
+         whamm: ht,
+         type: At
+       } = tt;
+       return ht === pt.pageAccountId && null !== At && (At === Lt.d.ANONYMOUS || (0, Rt.d)(At)) && !(0, Ut.d)(Ut.b.get("gameState"))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L34-L236` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/293.js#L68-L79) · [Before (L34-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/293.js#L34-L236)

```diff
-     function jP(PP) {
-       var JP, RP;
-       const sP = fP.p[PP];
-       if (!sP || sP.itemTexture || !sP.textureInfo) return null;
-       const {
-         textureInfo: GP,
-         texturePerSide: lP
-       } = sP, wP = PP => {
-         return "string" === typeof(JP = lP && Array.isArray(GP) ? GP[lP[PP]] : GP) ? gP(JP, SP.k.BLOCK) : JP && "object" === typeof JP && "animTextures" in JP ? gP((0, AP.m)(JP), SP.k.BLOCK) : null;
-         var JP
-       }, IP = wP(2);
-       return IP ? {
-         top: IP,
-         left: null !== (JP = wP(4)) && void 0 !== JP ? JP : IP,
-         right: null !== (RP = wP(0)) && void 0 !== RP ? RP : IP
-       } : null
- ... (187 more removed lines; see GitHub link above)
+     function ft(tt, pt) {
+       let {
+         unread: ht,
+         pageAccountId: Lt,
+         backup: Rt
+       } = pt;
+       (0, At.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: tt,
+         unread: ht ? "1" : "0",
+         page: Lt,
+         backup: Rt.accountId
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L8` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L8) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L8)

```diff
-   40976: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => sP,
-       h: () => AP,
-       j: () => fP
+   43588: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       reportShaderPackCouldntRun: () => mt,
+       reportShaderPackFailedInGame: () => Tt,
+       reportShaderPackSession: () => Ot
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L10-L15` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/294.js#L10-L18) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/294.js#L10-L15)

```diff
-     const AP = 1 / 2.2,
-       fP = 2.2;
-     Math.sqrt(5);
-     let sP = .001
-   },
-   41003: (PP, JP, RP) => {
+     var Lt = ht(707),
+       Rt = ht(856),
+       At = ht(1809),
+       bt = ht(2215),
+       Ut = ht(1823),
+       Gt = ht(40510),
+       et = ht(1036),
+       kt = ht(5186);
+ 
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L17` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/294.js#L20) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/294.js#L17)

```diff
-       return parseInt(PP.toString().replace(/\W/g, ""))
+       (0, bt.reportClientError)("matchmake_failed", tt, Lt.k[Lt.k.SHADER_PACK])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L20-L22` → after: `L23-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L23-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/294.js#L23-L69) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/294.js#L20-L22)

```diff
-     function fP(PP, JP) {
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(PP - JP) <= RP
+     function Tt() {
+       mt("shaderPack:failedToCompile"), kt.shaderPackPage.loadActive().then((async tt => {
+         if (null !== tt && void 0 !== tt && tt.presetCopy) {
+           const {
+             turnOffFailedPreset: pt
+           } = await ht.e(162).then((() => ht(9023)));
+           await pt(tt.presetCopy)
+         }
+       })).catch((tt => {
+         console.error("Failed to turn off the shader pack preset", tt)
+       }))
+     }
+     async function Ot(tt, pt) {
+       var ht;
+       const Lt = null === (ht = await kt.shaderPackPage.preload()) || void 0 === ht ? void 0 : ht.listing,
+         bt = (0, Gt.b)();
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L25-L27` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/294.js#L72-L73) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/294.js#L25-L27)

```diff
-     function sP(PP, JP, RP) {
-       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return PP < JP - AP || PP > RP + AP
+     function mt() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).setItem(et, !0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L30-L56` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/294.js#L76-L78) · [Before (L30-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/294.js#L30-L56)

```diff
-     function SP(PP, JP) {
-       return PP === JP ? PP : Math.random() * (JP - PP) + PP
-     }
- 
-     function GP(PP, JP, RP) {
-       return PP + (JP - PP) * RP
-     }
- 
-     function lP(PP, JP, RP) {
-       let AP = pP(JP - PP, 360);
-       return AP > 180 && (AP -= 360), PP + AP * jP(RP)
-     }
- 
-     function wP(PP, JP, RP) {
-       let AP;
-       return AP = PP != JP ? jP((RP - PP) / (JP - PP)) : 0, AP
- ... (11 more removed lines; see GitHub link above)
+     function Tt() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
+       return (0, At.e)(tt, Ut)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L60-L114` → after: `L82-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/294.js#L82-L90) · [Before (L60-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/294.js#L60-L114)

```diff
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return Math.min(RP, Math.max(JP, PP))
-     }
- 
-     function vP(PP) {
-       return PP -= 2 * Math.PI * Math.floor((PP + Math.PI) / (2 * Math.PI))
-     }
- 
-     function yP(PP) {
-       const JP = PP.toString(16);
-       return PP <= 15 ? ("0" + JP).toUpperCase() : JP.toUpperCase()
-     }
- 
-     function zP(PP) {
-       if (Math.log2) return Math.floor(Math.log2(PP));
- ... (39 more removed lines; see GitHub link above)
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.h;
+       const ht = (0, At.e)(pt, Ut),
+         kt = function(tt) {
+           const pt = tt.getItem(Gt);
+           return "string" !== typeof pt ? null : pt
+         }(pt),
+         mt = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).getItem(et)
+         }(pt);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L116-L227` → after: `L92-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L92-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/294.js#L92-L101) · [Before (L116-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/294.js#L116-L227)

```diff
-       return AP = Math.abs(JP - PP) <= RP ? JP : PP + Math.sign(JP - PP) * RP, AP
-     }
- 
-     function TP(PP, JP, RP) {
-       const AP = HP(PP, JP);
-       let fP;
-       return fP = -RP < AP && AP < RP ? JP : DP(PP, JP = PP + AP, RP), fP
-     }
- 
-     function hP(PP, JP, RP) {
-       return (PP - JP) / (RP - JP)
-     }
- 
-     function aP(PP, JP, RP) {
-       return (RP - JP) * PP + JP
-     }
- ... (96 more removed lines; see GitHub link above)
+       return Tt = null !== ht && null !== kt && (0, At.h)(pt, Ut) && function(tt, pt, ht) {
+           const Rt = (0, Lt.gc)(tt),
+             At = (0, Lt.gc)(pt),
+             bt = (0, Lt._b)(tt),
+             Ut = (0, Lt._b)(pt);
+           return !(Rt !== At || !ht) || Rt === At && bt === Ut
+         }(kt, tt, mt) ? ht : (0, Rt.c)(), (0, At.p)(pt, Ut, Tt), pt.setItem(Gt, tt),
+         function() {
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).removeItem(et)
+         }(pt), Tt
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L3)

```diff
- export const ids = [295, 302];
+ export const ids = [295];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L5-L25` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L6) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L5-L25)

```diff
-   42228: PP => {
-     PP.exports = function(PP) {
-       return null != PP && null != PP.constructor && "function" === typeof PP.constructor.isBuffer && PP.constructor.isBuffer(PP)
-     }
-   },
-   42213: (PP, JP, RP) => {
-     var AP = RP(42216),
-       fP = RP(42224),
-       sP = RP(42228);
-     RP.g.__TYPEDARRAY_POOL || (RP.g.__TYPEDARRAY_POOL = {
-       UINT8: fP([32, 0]),
-       UINT16: fP([32, 0]),
-       UINT32: fP([32, 0]),
-       INT8: fP([32, 0]),
-       INT16: fP([32, 0]),
-       INT32: fP([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   45867: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       LobbyManageView: () => Ip
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L27-L31` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L8-L14) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L27-L31)

```diff
-     var SP = "undefined" !== typeof Uint8ClampedArray,
-       GP = RP.g.__TYPEDARRAY_POOL;
-     GP.UINT8C || (GP.UINT8C = fP([32, 0])), GP.BUFFER || (GP.BUFFER = fP([32, 0]));
-     var lP = GP.DATA,
-       wP = GP.BUFFER;
+     var Lt = ht(64),
+       Rt = ht(1797),
+       At = ht(41138),
+       bt = ht(3964),
+       Ut = ht(3973),
+       Gt = ht(3941),
+       et = ht(40610);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L33-L39` → after: `L16-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L16-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L16-L45) · [Before (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L33-L39)

```diff
-     function IP(PP) {
-       if (PP) {
-         var JP = PP.length || PP.byteLength,
-           RP = AP.log2(JP);
-         lP[RP].push(PP)
-       }
-     }
+     function kt() {
+       const [tt, pt] = (0, Lt.useState)(new Map);
+       return {
+         get: pt => tt.get(pt),
+         hold: (0, Lt.useCallback)(((tt, ht, Lt) => {
+           pt((pt => new Map(pt).set(tt, ht))), Lt.then((() => {
+             pt((pt => {
+               const ht = new Map(pt);
+               return ht.delete(tt), ht
+             }))
+           }))
+         }), [])
+       }
+     }
+     var mt = ht(1330),
+       Tt = ht.n(mt),
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L41-L45` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L47-L52) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L41-L45)

```diff
-     function gP(PP) {
-       PP = AP.nextPow2(PP);
-       var JP = AP.log2(PP),
-         RP = lP[JP];
-       return RP.length > 0 ? RP.pop() : new ArrayBuffer(PP)
+     function jt(tt, pt, ht) {
+       return pt.map((pt => {
+         if ("string" === typeof pt) return pt;
+         const Lt = "str" in pt ? pt.str : pt;
+         return "string" === typeof Lt ? Lt : "entityName" in Lt ? Lt.entityName : "translationKey" in Lt ? tt(Lt.translationKey, (0, Ot.q)(Lt.params, ht)) : ""
+       })).join("")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L48-L49` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L55-L58) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L48-L49)

```diff
-     function jP(PP) {
-       return new Uint8Array(gP(PP), 0, PP)
+     function lt(tt, pt, ht, Lt, Rt) {
+       return Rt - Lt < 6e4 ? tt(`${ht}JustNow`) : tt(ht, {
+         time: (0, Ct.ib)((0, Ot.p)(pt, ht), Lt, Rt)
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L53` → after: `L65-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L65-L75) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L53)

```diff
-       return new Uint16Array(gP(2 * PP), 0, PP)
+       let {
+         status: pt
+       } = tt;
+       return (0, dt.jsx)("span", {
+         className: Tt()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !pt.ok
+         }),
+         children: (0, dt.jsx)(Xt.c, {
+           text: pt.text
+         })
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L57` → after: `L79-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L79-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L79-L115) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L57)

```diff
-       return new Uint32Array(gP(4 * PP), 0, PP)
+       let {
+         names: pt,
+         cap: ht,
+         filterFrom: Rt,
+         moreLabel: At,
+         reveal: bt = null,
+         renderRow: Ut
+       } = tt;
+       const {
+         t: Gt
+       } = (0, Ot.A)(), [et, kt] = (0, Lt.useState)(!1), [mt, Tt] = (0, Lt.useState)(""), ft = et || null !== bt && pt.indexOf(bt) >= ht, it = (ft || pt.length <= ht) && null !== Rt && pt.length > Rt, qt = mt.trim().toLowerCase();
+       let ot = ft ? pt : pt.slice(0, ht);
+       return it && "" !== qt && (ot = ot.filter((tt => tt.toLowerCase().includes(qt)))), (0, dt.jsxs)(dt.Fragment, {
+         children: [it && (0, dt.jsx)(st.b, {
+           className: "LobbyManageFilter",
+           placeholderText: Gt("lobbyManage:findName"),
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L61-L62` → after: `L119-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L119-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L119-L173) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L61-L62)

```diff
-       return new Int8Array(gP(PP), 0, PP)
-     }
+       let {
+         value: pt,
+         placeholder: ht,
+         ariaLabel: Rt,
+         maxLength: At,
+         wide: bt = !1,
+         onSave: Ut
+       } = tt;
+       const Gt = (0, Lt.useRef)(null),
+         [et, kt] = (0, Lt.useState)(0),
+         mt = (0, Lt.useRef)(!0),
+         Ot = (0, Lt.useRef)(null),
+         rt = (0, Lt.useRef)({
+           value: pt,
+           onSave: Ut
+         });
+ ... (39 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L65` → after: `L176-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L176-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L176-L383) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L65)

```diff
-       return new Int16Array(gP(2 * PP), 0, PP)
+       var pt, ht, At;
+       let {
+         name: bt,
+         place: Ut,
+         openedIn: Gt,
+         isYou: et,
+         manage: mt,
+         hiddenNames: Tt,
+         zIndex: ft
+       } = tt;
+       const {
+         t: Kt,
+         selectedLanguage: it
+       } = (0, Ot.A)(), [qt, ot] = (0, Lt.useState)(null), {
+         state: Ct
+       } = mt, Xt = `player:${bt}`, st = (0, Qt.l)(Ut, null !== Ct.gamemodes), ut = mt.statusOf(Xt), Pt = mt.isPending(Xt), nt = kt(), vt = Date.now(), Zt = tt => {
+ ... (192 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L69-L70` → after: `L387-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L387-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L387-L519) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L69-L70)

```diff
-       return new Int32Array(gP(4 * PP), 0, PP)
-     }
+       var pt, ht, Rt, At;
+       let {
+         manage: bt,
+         focusRequest: Ut,
+         onFocused: Gt
+       } = tt;
+       const {
+         t: et
+       } = (0, Ot.A)(), kt = (0, ot.i)("players"), mt = (0, ot.i)("hiddenPlayerNames"), Tt = (0, Lt.useRef)(null), {
+         state: ft
+       } = bt, it = null === kt.localId ? null : null !== (pt = null === (ht = kt.byId[kt.localId]) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : null, [qt] = (0, Lt.useState)((() => (0, Qt.x)(ft, it))), Yt = (0, Qt.r)(qt, ft, it), [Bt, Dt] = (0, Lt.useState)(!1), M … [truncated]
+       (0, Lt.useEffect)((() => {
+         var tt, pt;
+         if (null === Ut) return;
+         const ht = null === (tt = Tt.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-lobby-manage-row="${CSS.escape(Ut.name)}"]`);
+         null === ht || void 0 === ht || ht.scrollIntoView({
+ ... (117 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L73` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L522-L524) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L73)

```diff
-       return new Float32Array(gP(4 * PP), 0, PP)
+       const pt = new Set;
+       for (const ht of tt) pt.add(ht.toLowerCase());
+       return pt
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L77` → after: `L528-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L528-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L528-L638) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L77)

```diff
-       return new Float64Array(gP(8 * PP), 0, PP)
+       var pt, ht;
+       let {
+         state: Rt,
+         lobbyName: At,
+         listed: bt,
+         isListed: Ut,
+         ZY: Gt,
+         rC: et,
+         statusOf: kt
+       } = tt;
+       const {
+         t: mt,
+         selectedLanguage: Tt
+       } = (0, Ot.A)(), rt = (0, yt.k)(), ft = (0, ot.i)("players"), it = null === ft.localId ? null : null !== (pt = null === (ht = ft.byId[ft.localId]) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : null, qt = (0, Lt.useMemo)((() => (0, Ht.f)(rt.friends, At, Rt.her … [truncated]
+         let {
+           refused: pt,
+ ... (95 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L81` → after: `L642-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L642-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L642-L702) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L81)

```diff
-       return SP ? new Uint8ClampedArray(gP(PP), 0, PP) : jP(PP)
+       let {
+         manage: pt,
+         listing: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, Ot.A)(), At = (tt, ht) => ((0, Rt.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: tt
+       }), pt.send({
+         type: "setListing",
+         field: tt,
+         value: ht
+       }, `listing:${tt}`)), bt = tt => {
+         const ht = pt.statusOf(`listing:${tt}`);
+         return ht && !ht.ok && (0, dt.jsx)("div", {
+ ... (45 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L85-L220` → after: `L706-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L706-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L706-L733) · [Before (L85-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L85-L220)

```diff
-       return new DataView(gP(PP), 0, PP)
-     }
-     JP.free = function(PP) {
-       if (sP(PP)) wP[AP.log2(PP.length)].push(PP);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(PP) && (PP = PP.buffer), !PP) return;
-         var JP = PP.length || PP.byteLength,
-           RP = 0 | AP.log2(JP);
-         lP[RP].push(PP)
-       }
-     }, JP.freeUint8 = JP.freeUint16 = JP.freeUint32 = JP.freeInt8 = JP.freeInt16 = JP.freeInt32 = JP.freeFloat32 = JP.freeFloat = JP.freeFloat64 = JP.freeDouble = JP.freeUint8Clamped = JP.freeDataView = function(PP) {
-       IP(PP.buffer)
-     }, JP.freeArrayBuffer = IP, JP.freeBuffer = function(PP) {
-       wP[AP.log2(PP.length)].push(PP)
-     }, JP.malloc = function(PP, JP) {
-       if (void 0 === JP || "arraybuffer" === JP) return gP(PP);
- ... (120 more removed lines; see GitHub link above)
+       let {
+         value: pt,
+         ariaLabel: ht,
+         onSave: Rt
+       } = tt;
+       const At = (0, Lt.useRef)(null),
+         bt = (0, Lt.useRef)({
+           value: pt,
+           onSave: Rt
+         });
+       bt.current = {
+         value: pt,
+         onSave: Rt
+       };
+       const Ut = (0, Lt.useRef)(null),
+         Gt = (0, Lt.useRef)(!1),
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L222-L243` → after: `L735-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L735-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L735-L745) · [Before (L222-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L222-L243)

```diff
-       }
-       return sP
-     }
- 
-     function wP(PP, JP, RP, AP) {
-       var GP = PP.length,
-         wP = JP.length;
-       if (!(GP <= 0 || wP <= 0)) {
-         var IP = PP[0].length >>> 1;
-         if (!(IP <= 0)) {
-           var gP, jP = fP.mallocDouble(2 * IP * GP),
-             vP = fP.mallocInt32(GP);
-           if ((GP = lP(PP, IP, jP, vP)) > 0) {
-             if (1 === IP && AP) sP.init(GP), gP = sP.sweepComplete(IP, RP, 0, GP, jP, vP, 0, GP, jP, vP);
-             else {
-               var yP = fP.mallocDouble(2 * IP * wP),
- ... (6 more removed lines; see GitHub link above)
+       }), []), (0, dt.jsx)("input", {
+         ref: At,
+         type: "color",
+         className: "LobbyManageColour",
+         defaultValue: pt,
+         "aria-label": ht,
+         onInput: () => {
+           Gt.current = !0
+         },
+         onBlur: tt => {
+           et(tt.currentTarget)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L245` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L747) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L245)

```diff
-       }
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L248-L249` → after: `L750-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L750-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L750-L765) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L248-L249)

```diff
-     function IP(PP, JP) {
-       AP.push([PP, JP])
+     function pp(tt) {
+       let {
+         manage: pt
+       } = tt;
+       const {
+         lobbyName: ht,
+         shownLobbyName: Lt
+       } = (0, ot.i)("connectedGame");
+       return pt.state.you.canSetVisibility && null !== ht ? (0, dt.jsx)(Lp, {
+         manage: pt,
+         lobbyName: ht,
+         worldCode: null !== Lt && void 0 !== Lt ? Lt : ht
+       }, ht) : (0, dt.jsx)(Rp, {
+         manage: pt,
+         lobbyName: null !== ht && void 0 !== ht ? ht : ""
+       })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L266-L270` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L769-L770) · [Before (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L266-L270)

```diff
-       var JP = "bruteForce" + (PP ? "Full" : "Partial"),
-         AP = [],
-         SP = jP.slice();
-       PP || SP.splice(3, 0, fP);
-       var GP = ["function " + JP + "(" + SP.join() + "){"];
+       return tt.map((tt => tt.toLowerCase())).sort().join(",")
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L272-L280` → after: `L772-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L772-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L772-L802) · [Before (L272-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L272-L280)

```diff
-       function lP(JP, fP) {
-         var SP = function(PP, JP, AP) {
-           var fP = "bruteForce" + (PP ? "Red" : "Blue") + (JP ? "Flip" : "") + (AP ? "Full" : ""),
-             SP = ["function ", fP, "(", jP.join(), "){", "var ", sP, "=2*", RP, ";"],
-             GP = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
-             lP = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (AP ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
-           return PP ? SP.push(GP, "Q", ":", lP) : SP.push(lP, "Q", ":", GP), AP ? SP.push("if(y1<x0||x1<y0)continue;") : JP ? SP.push("if(y0<=x0||x1<y0)continue;") : SP.push("if(y0<x0||x1<y0)continue;"), SP.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
-             name: fP,
-             code: SP.join("")
+     function Lp(tt) {
+       var pt;
+       let {
+         manage: ht,
+         lobbyName: At,
+         worldCode: bt
+       } = tt;
+       const {
+         t: Ut
+       } = (0, Ot.A)(), {
+         settings: Gt,
+         loading: et,
+         change: kt,
+         retry: mt,
+         refresh: Tt
+       } = (0, Nt.f)(At), rt = (0, yt.k)(), {
+ ... (15 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L282-L326` → after: `L804-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L804-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L804-L852) · [Before (L282-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L282-L326)

```diff
-         }(JP, fP, PP);
-         AP.push(SP.code), GP.push("return " + SP.name + "(" + jP.join() + ");")
-       }
-       GP.push("if(re-rs>be-bs){"), PP ? (lP(!0, !1), GP.push("}else{"), lP(!1, !1)) : (GP.push("if(fp){"), lP(!0, !0), GP.push("}else{"), lP(!0, !1), GP.push("}}else{if(fp){"), lP(!1, !0), GP.push("}else{"), lP(!1, !1), GP.push("}")), GP.push("}}return " + JP);
-       var wP = AP.join("") + GP.join("");
-       return new Function(wP)()
-     }
-     JP.partial = vP(!1), JP.full = vP(!0)
-   },
-   42242: (PP, JP, RP) => {
-     PP.exports = function(PP, JP, RP, sP, IP, iP, WP, mP, OP) {
-       ! function(PP, JP) {
-         var RP = 8 * fP.log2(JP + 1) * (PP + 1) | 0,
-           sP = fP.nextPow2(ZP * RP);
-         DP.length < sP && (AP.free(DP), DP = AP.mallocInt32(sP));
-         var SP = fP.nextPow2(nP * RP);
- ... (29 more removed lines; see GitHub link above)
+         }), ht
+       }, Bt = (tt, pt) => {
+         null !== pt && "error" in pt && ht.showStatus(tt, {
+           ok: !1,
+           text: [Ut(pt.error)]
+         })
+       }, Dt = async tt => {
+         if (null === Gt || tt === Gt.visibility) return;
+         (0, Rt.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: tt
+         });
+         const pt = "whitelist" === tt ? (0, Ht.e)((0, Ht.f)(rt.friends, At, it.here.map((tt => tt.name))), Vt.d.getRecentlyInvited(At), Gt.whitelist) : [],
+           ht = await Yt({
+             setVisibility: tt
+           }, (pt => ({
+ ... (33 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L328-L331` → after: `L854-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L854-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L854-L903) · [Before (L328-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L328-L331)

```diff
-           } else {
-             if (PP * Math.min(EP, uP) < gP) {
-               if (void 0 !== (rP = SP(PP, cP, JP, CP, FP, kP, UP, tP, qP, eP, bP, VP))) return rP;
-               continue
+           }), Ct && (0, dt.jsx)("div", {
+             className: "LobbyManageFieldError",
+             children: (0, dt.jsx)(Wt, {
+               status: Ct
+             })
+           }), null !== Gt && "private" !== Gt.visibility && (0, dt.jsx)(xt.c, {
+             worldCode: bt,
+             message: null,
+             discordInvite: !1
+           })]
+         }), "whitelist" === (null === Gt || void 0 === Gt ? void 0 : Gt.visibility) && (0, dt.jsx)(St, {
+           state: it,
+           lobbyName: At,
+           listed: Mt,
+           isListed: tt => (0, Ht.j)(Gt.whitelist, tt),
+           ZY: (tt, pt) => {
+ ... (34 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L333-L335` → after: `L905-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L905-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L905-L974) · [Before (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L333-L335)

```diff
-             if (PP * EP * uP < jP) {
-               if (void 0 !== (rP = lP.scanBipartite(PP, cP, JP, CP, FP, kP, UP, tP, qP, eP, bP, VP))) return rP;
-               continue
+           },
+           statusOf: tt => ht.statusOf(`whitelist:${tt.toLowerCase()}`)
+         }), "public" === (null === Gt || void 0 === Gt ? void 0 : Gt.visibility) && null !== it.listing && (0, dt.jsx)(Jt, {
+           manage: ht,
+           listing: it.listing
+         })]
+       })
+     }
+ 
+     function Rp(tt) {
+       var pt;
+       let {
+         manage: ht,
+         lobbyName: Lt
+       } = tt;
+       const {
+ ... (54 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L337-L361` → after: `L976-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L976-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L976-L1050) · [Before (L337-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L337-L361)

```diff
-           }
-           var PJ = yP(PP, cP, FP, kP, UP, tP, BP, QP);
-           if (FP < PJ)
-             if (PP * (PJ - FP) < gP) {
-               if (void 0 !== (rP = GP(PP, cP + 1, JP, FP, PJ, UP, tP, qP, eP, bP, VP))) return rP
-             } else if (cP === PP - 2) {
-             if (void 0 !== (rP = CP ? lP.sweepBipartite(PP, JP, qP, eP, bP, VP, FP, PJ, UP, tP) : lP.sweepBipartite(PP, JP, FP, PJ, UP, tP, qP, eP, bP, VP))) return rP
-           } else hP(XP++, cP + 1, FP, PJ, qP, eP, CP, -1 / 0, 1 / 0), hP(XP++, cP + 1, qP, eP, FP, PJ, 1 ^ CP, -1 / 0, 1 / 0);
-           if (PJ < kP) {
-             var JJ = wP(PP, cP, qP, eP, bP, VP),
-               RJ = bP[oP * JJ + cP],
-               AJ = zP(PP, cP, JJ, eP, bP, VP, RJ);
-             if (AJ < eP && hP(XP++, cP, PJ, kP, AJ, eP, (4 | CP) + (MP ? 16 : 0), RJ, QP), qP < JJ && hP(XP++, cP, PJ, kP, qP, JJ, (2 | CP) + (MP ? 16 : 0), BP, RJ), JJ + 1 === AJ) {
-               if (void 0 !== (rP = MP ? YP(PP, cP, JP, PJ, kP, UP, tP, JJ, bP, VP[JJ]) : aP(PP, cP, JP, CP, PJ, kP, UP, tP, JJ, bP, VP[JJ]))) return rP
-             } else if (JJ < AJ) {
-               var fJ;
- ... (9 more removed lines; see GitHub link above)
+           },
+           statusOf: tt => ht.statusOf(`whitelist:${tt.toLowerCase()}`)
+         }), "public" === bt.visibility && null !== bt.listing && (0, dt.jsx)(Jt, {
+           manage: ht,
+           listing: bt.listing
+         })]
+       })
+     }
+     var Ap = ht(7327),
+       bp = ht(1646);
+     const Up = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const Gp = (0, Lt.memo)((function(tt) {
+       var pt;
+       let {
+         rule: ht,
+         value: Lt,
+ ... (59 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L364-L387` → after: `L1062-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1062-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1062-L1096) · [Before (L364-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L364-L387)

```diff
-         }
-       }
-     };
-     var AP = RP(42213),
-       fP = RP(42216),
-       sP = RP(42245),
-       SP = sP.partial,
-       GP = sP.full,
-       lP = RP(42230),
-       wP = RP(42253),
-       IP = RP(42260),
-       gP = 128,
-       jP = 1 << 22,
-       vP = 1 << 22,
-       yP = IP("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
-       zP = IP("lo===p0", ["p0"]),
- ... (8 more removed lines; see GitHub link above)
+         }), "action" === ht.kind && (0, dt.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [Kt.length > 3 && (0, dt.jsx)(Mt.c, {
+             options: Kt,
+             value: {
+               value: "",
+               label: null !== ft && void 0 !== ft ? ft : Tt
+             },
+             disabled: At,
+             revealOnOpen: !0,
+             onChange: tt => {
+               mt(tt.value)
+             }
+           }), Kt.length > 0 && Kt.length <= 3 && Kt.map((tt => (0, dt.jsx)(It.h, {
+             className: "SmallTextLight",
+             disabled: At,
+ ... (19 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L389-L394` → after: `L1098-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1098-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1098-L1156) · [Before (L389-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L389-L394)

```diff
-     function hP(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
-       var wP = ZP * PP;
-       DP[wP] = JP, DP[wP + 1] = RP, DP[wP + 2] = AP, DP[wP + 3] = fP, DP[wP + 4] = sP, DP[wP + 5] = SP;
-       var IP = nP * PP;
-       TP[IP] = GP, TP[IP + 1] = lP
-     }
+     function ep(tt) {
+       let {
+         names: pt,
+         pending: ht,
+         onAction: Rt
+       } = tt;
+       const {
+         t: At
+       } = (0, Ot.A)(), bt = (0, Lt.useRef)(null), [Ut, Gt] = (0, Lt.useState)(""), et = () => {
+         const tt = Ut.trim();
+         "" !== tt && (Rt(tt, "add"), bt.current && (bt.current.value = ""), Gt(""))
+       };
+       return (0, dt.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [pt.map((tt => (0, dt.jsxs)("div", {
+           className: "LobbyManageName",
+ ... (43 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L396-L408` → after: `L1158-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1158-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1158-L1168) · [Before (L396-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L396-L408)

```diff
-     function aP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
-       var gP = 2 * PP,
-         jP = lP * gP,
-         vP = wP[jP + JP];
-       PP: for (var yP = fP, zP = fP * gP; yP < sP; ++yP, zP += gP) {
-         var pP = SP[zP + JP],
-           xP = SP[zP + JP + PP];
-         if (!(vP < pP || xP < vP) && (!AP || vP !== pP)) {
-           for (var LP, HP = GP[yP], ZP = JP + 1; ZP < PP; ++ZP) {
-             pP = SP[zP + ZP], xP = SP[zP + ZP + PP];
-             var nP = wP[jP + ZP],
-               DP = wP[jP + ZP + PP];
-             if (xP < nP || DP < pP) continue PP
+     function mp(tt, pt) {
+       return kp.map((ht => {
+         let {
+           group: Lt,
+           title: Rt
+         } = ht;
+         const At = tt.filter((tt => tt.group === Lt && void 0 === tt.parent)).map((ht => {
+           const Lt = !0 === pt(ht) ? tt.filter((tt => tt.parent === ht.key)) : [];
+           return {
+             rule: ht,
+             children: Lt
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L410` → after: `L1170-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1170-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1170-L1174) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L410)

```diff
-           if (void 0 !== (LP = AP ? RP(IP, HP) : RP(HP, IP))) return LP
+         }));
+         return {
+           group: Lt,
+           title: Rt,
+           items: At
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L412` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1176) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L412)

```diff
-       }
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L415-L435` → after: `L1179-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1179-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1179-L1191) · [Before (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L415-L435)

```diff
-     function YP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
-       var IP = 2 * PP,
-         gP = GP * IP,
-         jP = lP[gP + JP];
-       PP: for (var vP = AP, yP = AP * IP; vP < fP; ++vP, yP += IP) {
-         var zP = SP[vP];
-         if (zP !== wP) {
-           var pP = sP[yP + JP],
-             xP = sP[yP + JP + PP];
-           if (!(jP < pP || xP < jP)) {
-             for (var LP = JP + 1; LP < PP; ++LP) {
-               pP = sP[yP + LP], xP = sP[yP + LP + PP];
-               var HP = lP[gP + LP],
-                 ZP = lP[gP + LP + PP];
-               if (xP < HP || ZP < pP) continue PP
-             }
- ... (5 more removed lines; see GitHub link above)
+     function Tp(tt) {
+       return tt.flatMap((tt => {
+         let {
+           items: pt
+         } = tt;
+         return pt.flatMap((tt => {
+           let {
+             rule: pt,
+             children: ht
+           } = tt;
+           return [pt, ...ht]
+         }))
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L484-L489` → after: `L1194-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1194-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1194-L1230) · [Before (L484-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L484-L489)

```diff
-     function sP(PP, JP, RP, AP, fP, sP) {
-       for (var SP = 2 * PP, GP = SP * (RP + 1) + JP, lP = RP + 1; lP < AP; ++lP, GP += SP)
-         for (var wP = fP[GP], IP = lP, gP = SP * (lP - 1); IP > RP && fP[gP + JP] > wP; --IP, gP -= SP) {
-           for (var jP = gP, vP = gP + SP, yP = 0; yP < SP; ++yP, ++jP, ++vP) {
-             var zP = fP[jP];
-             fP[jP] = fP[vP], fP[vP] = zP
+     function Op(tt) {
+       let {
+         manage: pt,
+         rowsShown: ht
+       } = tt;
+       const {
+         t: At
+       } = (0, Ot.A)(), bt = (0, ot.i)("hiddenPlayerNames"), {
+         rules: Ut
+       } = pt.state, Gt = kt(), et = tt => {
+         const pt = Gt.get(tt.key);
+         return void 0 === pt ? tt.value : pt
+       }, mt = mp(Ut, et), [Tt] = (0, Lt.useState)((() => Tp(mt).map((tt => tt.key)))), rt = ht === 1 / 0 ? null : new Set(Tt.slice(0, ht)), ft = tt => null === rt || rt.has(tt.key), {
+         hold: it
+       } = Gt, qt = (0, Lt.useCallback)(((tt, ht) => {
+         (0, Rt.reportAnalyticsClick)({
+ ... (21 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L491-L519` → after: `L1232-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1232-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1232-L1291) · [Before (L491-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L491-L519)

```diff
-           var pP = sP[IP];
-           sP[IP] = sP[IP - 1], sP[IP - 1] = pP
-         }
-     }
-   },
-   42260: PP => {
-     PP.exports = function(PP, RP) {
-       var AP = "abcdef".split("").concat(RP),
-         fP = [];
-       PP.indexOf("lo") >= 0 && fP.push("lo=e[k+n]");
-       PP.indexOf("hi") >= 0 && fP.push("hi=e[k+o]");
-       return AP.push(JP.replace("_", fP.join()).replace("$", PP)), Function.apply(void 0, AP)
-     };
-     var JP = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
-   },
-   42237: PP => {
- ... (13 more removed lines; see GitHub link above)
+         }, `rule:${tt.key}`, void 0 === Lt ? At("lobbyManage:setJustNow") : void 0)
+       }), [pt, At]), Qt = tt => {
+         const ht = `rule:${tt.key}`;
+         return (0, dt.jsx)(Gp, {
+           rule: tt,
+           value: et(tt),
+           status: pt.statusOf(ht),
+           pending: pt.isPending(ht),
+           hiddenNames: bt,
+           Wy: qt,
+           onAction: It
+         }, tt.key)
+       };
+       return (0, dt.jsx)("div", {
+         className: "LobbyManagePage LobbyManageRules",
+         children: mt.map((tt => {
+ ... (44 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L521-L552` → after: `L1293-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1293-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1293-L1320) · [Before (L521-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L521-L552)

```diff
-         RP[lP] = sP, RP[lP + 1] = SP
-       }
-     }
- 
-     function AP(PP, JP, RP) {
-       JP *= 2;
-       var AP = RP[PP *= 2],
-         fP = RP[PP + 1];
-       RP[PP] = RP[JP], RP[PP + 1] = RP[JP + 1], RP[JP] = AP, RP[JP + 1] = fP
-     }
- 
-     function fP(PP, JP, RP) {
-       JP *= 2, RP[PP *= 2] = RP[JP], RP[PP + 1] = RP[JP + 1]
-     }
- 
-     function sP(PP, JP, RP, AP) {
- ... (16 more removed lines; see GitHub link above)
+       },
+       fp = 5,
+       Kp = (0, Lt.memo)((function(tt) {
+         let {
+           page: pt,
+           manage: ht,
+           leaderboard: Rt,
+           focusRequest: At,
+           onFocused: bt,
+           ruleRowsShown: Ut
+         } = tt;
+         return "leaderboard" === pt ? (0, dt.jsx)(Lt.Suspense, {
+           fallback: (0, dt.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, dt.jsx)(ft.b, {})
+           }),
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L554-L556` → after: `L1322-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1322-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1322-L1336) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L554-L556)

```diff
-     function lP(PP, JP, RP, AP) {
-       var fP = AP[PP *= 2];
-       return fP < JP || fP === JP && AP[PP + 1] < RP
+     function ip(tt) {
+       let {
+         page: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, Ot.A)(), Lt = rp[pt];
+       return (0, dt.jsxs)(dt.Fragment, {
+         children: [(0, dt.jsx)(rt.e, {
+           name: Lt.icon
+         }), " ", (0, dt.jsx)("span", {
+           className: "LobbyManagePageTitle",
+           children: ht(Lt.title)
+         })]
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L559-L588` → after: `L1339-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1339-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1339-L1357) · [Before (L559-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L559-L588)

```diff
-     function wP(PP, IP, gP) {
-       var jP = (IP - PP + 1) / 6 | 0,
-         vP = PP + jP,
-         yP = IP - jP,
-         zP = PP + IP >> 1,
-         pP = zP - jP,
-         xP = zP + jP,
-         LP = vP,
-         HP = pP,
-         ZP = zP,
-         nP = xP,
-         DP = yP,
-         TP = PP + 1,
-         hP = IP - 1,
-         aP = 0;
-       GP(LP, HP, gP) && (aP = LP, LP = HP, HP = aP), GP(nP, DP, gP) && (aP = nP, nP = DP, DP = aP), GP(LP, ZP, gP) && (aP = LP, LP = ZP, ZP = aP), GP(HP, ZP, gP) && (aP = HP, HP = ZP, ZP = aP), GP(LP, nP, gP) && (aP = LP, LP = nP, nP = aP), GP(ZP, nP, gP) && (aP = ZP, ZP = nP, nP … [truncated]
- ... (14 more removed lines; see GitHub link above)
+     function qp(tt) {
+       var pt;
+       const {
+         t: ht
+       } = (0, Ot.A)(), {
+         pages: At,
+         landing: bt
+       } = tt, Gt = (0, Lt.useRef)(null), et = (0, Lt.useRef)(null), kt = (0, Lt.useRef)(null), mt = (0, Lt.useRef)(new Map), [rt, ft] = (0, Lt.useState)(null), ot = (0, Lt.useRef)(rt), It = (0, Lt.useRef)(0), [Qt, Yt] = (0, Lt.useState)(At[0]), Bt = null !== rt && void 0 !== rt ? … [truncated]
+         const pt = Tp(mp(tt.manage.state.rules, (tt => tt.value)));
+         return Math.max(1, Math.ceil(pt.length / fp))
+       })), jt = Mt.flatMap((tt => "rules" === tt ? Array(Ct).fill(tt) : [tt])), lt = function(tt, pt) {
+         const [ht, Rt] = (0, Lt.useState)(tt), At = ht >= pt;
+         return At && ht !== 1 / 0 && Rt(1 / 0), (0, Lt.useLayoutEffect)((() => {
+           if (At) return;
+           let tt = !0;
+           return (0, qt.g)().then((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L590` → after: `L1359-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1359-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1359-L1420) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L590)

```diff
-           if (--hP < dP) break
+         }), [ht, At]), At ? 1 / 0 : ht
+       }(1, jt.length), Xt = jt.slice(0, lt), st = new Set(Xt), Wt = lt < jt.length, ut = Wt ? Xt.filter((tt => "rules" === tt)).length * fp : 1 / 0, Pt = (0, Lt.useRef)(tt.focusRequest);
+       Pt.current = tt.focusRequest;
+       const gt = tt => {
+           ot.current = tt, ft(tt)
+         },
+         Ft = () => {
+           var tt, pt;
+           Gt.current.style.scrollPaddingTop = `${null!==(tt=null===(pt=kt.current)||void 0===pt?void 0:pt.offsetHeight)&&void 0!==tt?tt:0}px`
+         },
+         nt = tt => {
+           const pt = Gt.current,
+             ht = mt.current.get(tt);
+           if (void 0 === ht) return;
+           const Lt = document.activeElement,
+             Rt = Pt.current,
+ ... (46 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L592` → after: `L1422-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1422-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1422-L1492) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L592)

```diff
-       SP(PP, TP - 1, YP, iP, gP), SP(IP, hP + 1, WP, mP, gP), TP - 2 - PP <= JP ? RP(PP, TP - 2, gP) : wP(PP, TP - 2, gP), IP - (hP + 2) <= JP ? RP(hP + 2, IP, gP) : wP(hP + 2, IP, gP), hP - TP <= JP ? RP(TP, hP, gP) : wP(TP, hP, gP)
+       }), []), (0, Lt.useLayoutEffect)((() => {
+         const tt = kt.current,
+           pt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".SegmentedToggleOptionSelected");
+         pt && (tt.scrollLeft = Math.min(pt.offsetLeft, Math.max(tt.scrollLeft, pt.offsetLeft + pt.offsetWidth - tt.clientWidth)))
+       }), [Bt]);
+       return (0, dt.jsxs)("div", {
+         ref: Gt,
+         className: "MenuBody LobbyManageBody",
+         onScroll: () => {
+           null === ot.current ? Zt() : Math.abs(Gt.current.scrollTop - It.current) > 1 && yt()
+         },
+         onClick: tt => {
+           var pt;
+           null !== (pt = kt.current) && void 0 !== pt && pt.contains(tt.target) || yt()
+         },
+         onFocus: tt => {
+ ... (55 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L786-L789` → after: `L1495-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1495-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1495-L1499) · [Before (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L786-L789)

```diff
-     function zP(PP, JP, RP, AP) {
-       var fP = JP[AP],
-         sP = PP[RP - 1];
-       PP[fP] = sP, JP[sP] = fP
+     function op(tt) {
+       return void 0 === (null === tt || void 0 === tt ? void 0 : tt.page) ? null : {
+         page: tt.page,
+         seq: tt.seq
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L792-L819` → after: `L1502-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1502-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1502-L1556) · [Before (L792-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L792-L819)

```diff
-     function pP(PP, JP, RP, AP) {
-       PP[RP] = AP, JP[AP] = RP
-     }
-   },
-   42224: PP => {
-     function JP(PP, RP, AP) {
-       var fP = 0 | PP[AP];
-       if (fP <= 0) return [];
-       var sP, SP = new Array(fP);
-       if (AP === PP.length - 1)
-         for (sP = 0; sP < fP; ++sP) SP[sP] = RP;
-       else
-         for (sP = 0; sP < fP; ++sP) SP[sP] = JP(PP, RP, AP + 1);
-       return SP
-     }
-     PP.exports = function(PP, RP) {
- ... (12 more removed lines; see GitHub link above)
+     function Ip(tt) {
+       let {
+         leaderboard: pt
+       } = tt;
+       const ht = function() {
+           const tt = (0, Gt.j)("lobbyManage"),
+             [pt, ht] = (0, Lt.useReducer)((tt => tt + 1), 0),
+             [Rt] = (0, Lt.useState)((() => new et.e(ht)));
+           return (0, Lt.useEffect)((() => {
+             const tt = Rt.nextDeadline();
+             if (null === tt) return;
+             const pt = setTimeout((() => {
+               Rt.expire(Date.now()), ht()
+             }), Math.max(0, tt - Date.now()));
+             return () => {
+               clearTimeout(pt)
+ ... (39 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L822-L852` → after: `L1559-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1559-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1559-L1568) · [Before (L822-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L822-L852)

```diff
-   42175: (PP, JP, RP) => {
-     PP.exports = function() {
-       var PP = this;
-       this.components = {}, this.comps = this.components;
-       var JP = this.components,
-         RP = 1,
-         fP = {},
-         sP = [],
-         SP = [],
-         GP = {
-           timeout: !1,
-           removals: [],
-           multiComps: []
-         };
- 
-       function lP(PP, RP) {
- ... (15 more removed lines; see GitHub link above)
+   40610: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => kt,
+       h: () => Gt
+     });
+     var Lt = ht(1797),
+       Rt = ht(2419),
+       At = ht(2391);
+     const bt = 1e4;
+     let Ut = 0;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L854-L971` → after: `L1570-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1570-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1570-L1635) · [Before (L854-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L854-L971)

```diff
-       function gP() {
-         GP.multiComps.length && function(PP) {
-           for (var JP = 0; JP < PP.length; JP++) {
-             var {
-               entID: RP,
-               data: AP
-             } = PP[JP], fP = AP.hash[RP];
-             if (fP) {
-               for (var sP = 0; sP < fP.length; sP++) fP[sP] || (fP.splice(sP, 1), sP--);
-               0 === fP.length && (AP.remove(RP), GP.removals.push(AP))
-             }
-           }
-           PP.length = 0
-         }(GP.multiComps), GP.removals.length && function(PP) {
-           for (var JP = 0; JP < PP.length; JP++) {
-             PP[JP].flush()
- ... (102 more removed lines; see GitHub link above)
+     function Gt(tt) {
+       const pt = ++Ut;
+       return new Promise((ht => {
+         const Ut = pt => {
+             Gt(), clearTimeout(et), !1 === (null === pt || void 0 === pt ? void 0 : pt.ok) && (0, Lt.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: tt.type
+             }), ht(pt)
+           },
+           Gt = Rt.d.subscribe("lobbyManage", (tt => {
+             const ht = function(tt, pt) {
+               var ht;
+               return null !== (ht = null === tt || void 0 === tt ? void 0 : tt.results.find((tt => tt.requestId === pt))) && void 0 !== ht ? ht : null
+             }(tt, pt);
+             null !== ht && Ut(ht)
+           })),
+ ... (50 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1018-L1024` → after: `L1639-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1639-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1639-L1643) · [Before (L1018-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1018-L1024)

```diff
-       dispose() {
-         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
-       }
-       flush() {
-         for (var PP = 0; PP < this._pendingRemovals.length; PP++) {
-           var RP = this._pendingRemovals[PP];
-           null === this.hash[RP] && JP(this, RP)
+       statusOf(tt, pt) {
+         const ht = this.statuses.get(tt);
+         return !ht || ht.until <= pt ? null : {
+           ok: ht.ok,
+           text: ht.text
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1026` → after: `L1645-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1645-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1645-L1647) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1026)

```diff
-         this._pendingRemovals.length = 0
+       }
+       isPending(tt) {
+         return this.pending.has(tt)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1030-L1069` → after: `L1651-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1651-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1651-L1661) · [Before (L1030-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1030-L1069)

```diff
-   41989: (PP, JP, RP) => {
-     PP = RP.nmd(PP);
-     var AP = "__lodash_hash_undefined__",
-       fP = 9007199254740991,
-       sP = "[object Arguments]",
-       SP = "[object Boolean]",
-       GP = "[object Date]",
-       lP = "[object Function]",
-       wP = "[object GeneratorFunction]",
-       IP = "[object Map]",
-       gP = "[object Number]",
-       jP = "[object Object]",
-       vP = "[object Promise]",
-       yP = "[object RegExp]",
-       zP = "[object Set]",
-       pP = "[object String]",
- ... (24 more removed lines; see GitHub link above)
+   40616: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Ut,
+       h: () => mt,
+       l: () => kt,
+       p: () => et,
+       r: () => bt,
+       u: () => Lt,
+       x: () => At
+     });
+     const Lt = 2;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1071-L1072` → after: `L1663-L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1663-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1663-L1667) · [Before (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1071-L1072)

```diff
-     function dP(PP, JP) {
-       return PP.set(JP[0], JP[1]), PP
+     function Rt(tt, pt, ht) {
+       const Lt = tt.filter((tt => tt.name !== pt)),
+         Rt = Lt.filter((tt => "none" === tt.role)).sort(((tt, pt) => pt.at - tt.at)),
+         At = Lt.filter((tt => "none" !== tt.role)).sort(((tt, pt) => ht.indexOf(tt.role) - ht.indexOf(pt.role) || pt.at - tt.at));
+       return [...tt.some((tt => tt.name === pt)) && null !== pt ? [pt] : [], ...[...Rt, ...At].map((tt => tt.name))]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1076` → after: `L1671-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1671-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1671-L1677) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1076)

```diff
-       return PP.add(JP), PP
+       const ht = tt.banned.map((tt => tt.name)),
+         Lt = new Set(ht);
+       return {
+         here: Rt(tt.here, pt, tt.roles.map((tt => tt.role))),
+         away: tt.away.filter((tt => !Lt.has(tt.name))).map((tt => tt.name)),
+         banned: ht
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1079-L1083` → after: `L1680-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1680-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1680-L1692) · [Before (L1079-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1079-L1083)

```diff
-     function BP(PP, JP, RP, AP) {
-       var fP = -1,
-         sP = PP ? PP.length : 0;
-       for (AP && sP && (RP = PP[++fP]); ++fP < sP;) RP = JP(RP, PP[fP], fP, PP);
-       return RP
+     function bt(tt, pt, ht) {
+       const Lt = new Set([...tt.here, ...tt.away, ...tt.banned]),
+         Rt = At(pt, ht),
+         bt = pt => {
+           const ht = Rt[pt].filter((tt => !Lt.has(tt)));
+           for (const tt of ht) Lt.add(tt);
+           return [...tt[pt], ...ht]
+         };
+       return {
+         here: bt("here"),
+         away: bt("away"),
+         banned: bt("banned")
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1086-L1092` → after: `L1695-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1695-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1695-L1721) · [Before (L1086-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1086-L1092)

```diff
-     function QP(PP) {
-       var JP = !1;
-       if (null != PP && "function" != typeof PP.toString) try {
-         JP = !!(PP + "")
-       } catch (RP) {}
-       return JP
-     }
+     function Ut(tt, pt) {
+       const ht = tt.here.find((tt => tt.name === pt));
+       if (ht) return {
+         section: "here",
+         player: ht
+       };
+       const Lt = tt.banned.find((tt => tt.name === pt));
+       if (Lt) return {
+         section: "banned",
+         bannedAt: Lt.at
+       };
+       const Rt = tt.away.find((tt => tt.name === pt));
+       return Rt ? {
+         section: "away",
+         player: Rt
+       } : {
+ ... (11 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1095-L1099` → after: `L1724-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1724-L1725) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1095-L1099)

```diff
-       var JP = -1,
-         RP = Array(PP.size);
-       return PP.forEach((function(PP, AP) {
-         RP[++JP] = [AP, PP]
-       })), RP
+       const pt = tt.can.roles.filter((pt => "none" !== pt || "none" !== tt.role));
+       return pt.some((pt => pt !== tt.role)) ? pt : []
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1103-L1104` → after: `L1729-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1729-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1729-L1743) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1103-L1104)

```diff
-       return function(RP) {
-         return PP(JP(RP))
+       if ("banned" === tt.section) return {
+         ...Gt,
+         unban: !0
+       };
+       if ("gone" === tt.section) return Gt;
+       const {
+         player: ht
+       } = tt, Lt = "here" === tt.section, Rt = et(ht), At = Lt && pt && null !== ht.gamemode && ht.can.gamemode;
+       return {
+         gamemode: At,
+         roles: Rt,
+         fixedRole: 0 !== Rt.length || "none" === ht.role && !At ? null : ht.role,
+         kick: Lt && ht.can.kick,
+         ban: ht.can.ban,
+         unban: !1
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1108-L1113` → after: `L1747-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1747-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1747-L1748) · [Before (L1108-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1108-L1113)

```diff
-     function UP(PP) {
-       var JP = -1,
-         RP = Array(PP.size);
-       return PP.forEach((function(PP) {
-         RP[++JP] = PP
-       })), RP
+     function mt(tt, pt) {
+       return tt.here.filter((tt => tt.name !== pt && "none" === tt.role && tt.can.kick)).length
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1115-L1149` → after: `L1750-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1750-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1750-L1762) · [Before (L1115-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1115-L1149)

```diff
-     var tP = Array.prototype,
-       bP = Function.prototype,
-       VP = Object.prototype,
-       EP = FP["__core-js_shared__"],
-       uP = function() {
-         var PP = /[^.]+$/.exec(EP && EP.keys && EP.keys.IE_PROTO || "");
-         return PP ? "Symbol(src)_1." + PP : ""
-       }(),
-       PJ = bP.toString,
-       JJ = VP.hasOwnProperty,
-       RJ = VP.toString,
-       AJ = RegExp("^" + PJ.call(JJ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
-       fJ = eP ? FP.Ig : void 0,
-       sJ = FP.Symbol,
-       SJ = FP.Uint8Array,
-       GJ = MP(Object.getPrototypeOf, Object),
- ... (19 more removed lines; see GitHub link above)
+   },
+   40896: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => mt
+     });
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(2084),
+       Ut = ht(1762),
+       Gt = ht(1771),
+       et = ht(1679),
+       kt = ht(1504);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1152-L1157` → after: `L1765-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1765-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1765-L1822) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1152-L1157)

```diff
-       var JP = -1,
-         RP = PP ? PP.length : 0;
-       for (this.clear(); ++JP < RP;) {
-         var AP = PP[JP];
-         this.set(AP[0], AP[1])
-       }
+       let {
+         label: pt,
+         icon: ht,
+         placeholder: Rt,
+         onSubmit: mt
+       } = tt;
+       const Tt = (0, Lt.useRef)(null),
+         [Ot, rt] = (0, Lt.useState)(""),
+         [ft, Kt] = (0, Lt.useState)("Enter"),
+         [it, qt] = (0, Lt.useState)(null);
+       (0, Lt.useEffect)((() => {
+         if ("Success" !== ft && "Error" !== ft) return;
+         const tt = setTimeout((() => {
+           "Success" === ft && Tt.current && (Tt.current.value = "", rt("")), Kt("Enter")
+         }), "Success" === ft ? 1e3 : 4e3);
+         return () => {
+ ... (42 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1161-L1166` → after: `L1844-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1844-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1844-L1894) · [Before (L1161-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1161-L1166)

```diff
-       var JP = -1,
-         RP = PP ? PP.length : 0;
-       for (this.clear(); ++JP < RP;) {
-         var AP = PP[JP];
-         this.set(AP[0], AP[1])
-       }
+       let {
+         visibility: pt,
+         onPick: ht
+       } = tt;
+       const {
+         t: Rt
+       } = (0, bt.A)(), mt = (0, Lt.useRef)([]);
+       return (0, Gt.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": Rt("worldSocial:whoCanJoin"),
+         children: kt.map(((tt, Lt) => {
+           const bt = tt === pt;
+           return (0, Gt.jsxs)("button", {
+             ref: tt => {
+               mt.current[Lt] = tt
+ ... (35 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1170-L1175` → after: `L1907-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1907-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1907-L1943) · [Before (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1170-L1175)

```diff
-       var JP = -1,
-         RP = PP ? PP.length : 0;
-       for (this.clear(); ++JP < RP;) {
-         var AP = PP[JP];
-         this.set(AP[0], AP[1])
-       }
+       let {
+         Pm: pt,
+         children: ht,
+         ...Ut
+       } = tt;
+       const {
+         t: Gt
+       } = (0, Lt.A)();
+       return (0, bt.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           pt.onChange(!pt.on)
+         },
+         children: (0, bt.jsx)(Rt.g, {
+           ...Ut,
+           opensProfileCard: !1,
+ ... (21 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1179-L1201` → after: `L1964-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1964-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L1964-L2028) · [Before (L1179-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1179-L1201)

```diff
-       this.__data__ = new WJ(PP)
-     }
- 
-     function rJ(PP, JP) {
-       var RP = UJ(PP) || function(PP) {
-           return function(PP) {
-             return function(PP) {
-               return !!PP && "object" == typeof PP
-             }(PP) && tJ(PP)
-           }(PP) && JJ.call(PP, "callee") && (!wJ.call(PP, "callee") || RJ.call(PP) == sP)
-         }(PP) ? function(PP, JP) {
-           for (var RP = -1, AP = Array(PP); ++RP < PP;) AP[RP] = JP(RP);
-           return AP
-         }(PP.length, String) : [],
-         AP = RP.length,
-         fP = !!AP;
- ... (7 more removed lines; see GitHub link above)
+       let {
+         worldCode: pt,
+         message: ht,
+         discordInvite: ft
+       } = tt;
+       const {
+         t: Kt
+       } = (0, Rt.A)(), {
+         isTouchScreen: it
+       } = (0, Ut.l)(["isTouchScreen"]), qt = bt.featureFlags.canUseInviteLinks, ot = (0, mt.h)(qt && null === ht), [It, Qt] = (0, et.h)(), Yt = (0, Lt.useRef)(null);
+       if (null !== ht) return (0, rt.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, rt.jsx)(Ot.e, {
+           name: "lock"
+         }), (0, rt.jsx)("span", {
+           children: ht
+ ... (49 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1212-L1296` → after: `L2048-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2048-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2048-L2055) · [Before (L1212-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1212-L1296)

```diff
-       if (AP && (rP = vP ? AP(PP, fP, vP, LP) : AP(PP)), void 0 !== rP) return rP;
-       if (!EJ(PP)) return PP;
-       var XP = UJ(PP);
-       if (XP) {
-         if (rP = function(PP) {
-             var JP = PP.length,
-               RP = PP.constructor(JP);
-             JP && "string" == typeof PP[0] && JJ.call(PP, "index") && (RP.index = PP.index, RP.input = PP.input);
-             return RP
-           }(PP), !JP) return function(PP, JP) {
-           var RP = -1,
-             AP = PP.length;
-           JP || (JP = Array(AP));
-           for (; ++RP < AP;) JP[RP] = PP[RP];
-           return JP
-         }(PP, rP)
- ... (69 more removed lines; see GitHub link above)
+       return {
+         isError: !1,
+         name: tt,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== pt && void 0 !== pt ? pt : {},
+         nameColour: null !== (ht = null === pt || void 0 === pt ? void 0 : pt.nameColour) && void 0 !== ht ? ht : Lt.e,
+         location: {
+           status: "offline"
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1319-L1320` → after: `L2061-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2061-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2061-L2103) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1319-L1320)

```diff
-       return !(!EJ(PP) || (JP = PP, uP && uP in JP)) && (VJ(PP) || QP(PP) ? AJ : rP).test(CJ(PP));
-       var JP
+       let {
+         player: pt,
+         isFriend: ht = !1,
+         status: Lt,
+         showLocation: Gt = void 0 === Lt,
+         Pm: mt,
+         onSendFriendRequest: Tt,
+         actions: Ot,
+         zIndex: rt
+       } = tt;
+       const {
+         t: ft
+       } = (0, Rt.A)();
+       let Kt = Lt;
+       null !== mt && void 0 !== mt && mt.on && (Kt = (0, kt.jsxs)(kt.Fragment, {
+         children: [null !== Lt && void 0 !== Lt ? Lt : (0, kt.jsx)(Ut.b, {
+ ... (27 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1324-L1343` → after: `L2107-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2107-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2107-L2132) · [Before (L1324-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1324-L1343)

```diff
-       var JP = new PP.constructor(PP.byteLength);
-       return new SJ(JP).set(new SJ(PP)), JP
-     }
- 
-     function kJ(PP, JP, RP, AP) {
-       RP || (RP = {});
-       for (var fP = -1, sP = JP.length; ++fP < sP;) {
-         var SP = JP[fP],
-           GP = AP ? AP(RP[SP], PP[SP], SP, RP, PP) : void 0;
-         XJ(RP, SP, void 0 === GP ? PP[SP] : GP)
-       }
-       return RP
-     }
- 
-     function qJ(PP, JP) {
-       var RP = PP.__data__;
- ... (4 more removed lines; see GitHub link above)
+       let {
+         row: pt,
+         Pm: ht,
+         canInvite: Lt,
+         invited: At,
+         onInvite: bt,
+         zIndex: Ut
+       } = tt;
+       const {
+         t: et
+       } = (0, Rt.A)(), mt = "online" === pt.place ? Gt.e : Gt.h;
+       return (0, kt.jsx)(Tt, {
+         player: pt.friend,
+         isFriend: !0,
+         status: "here" === pt.place ? et("worldSocial:inThisWorld") : void 0,
+         showLocation: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1346-L1419` → after: `L2145-L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2145-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2145-L2149) · [Before (L1346-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1346-L1419)

```diff
-     function eJ(PP, JP) {
-       var RP = function(PP, JP) {
-         return null == PP ? void 0 : PP[JP]
-       }(PP, JP);
-       return cJ(RP) ? RP : void 0
-     }
-     iJ.prototype.clear = function() {
-       this.__data__ = HJ ? HJ(null) : {}
-     }, iJ.prototype.delete = function(PP) {
-       return this.has(PP) && delete this.__data__[PP]
-     }, iJ.prototype.get = function(PP) {
-       var JP = this.__data__;
-       if (HJ) {
-         var RP = JP[PP];
-         return RP === AP ? void 0 : RP
-       }
- ... (58 more removed lines; see GitHub link above)
+     function bt(tt) {
+       const pt = {
+         lobbyName: tt,
+         answer: null,
+         response: Rt.c.getSocialSettings(tt)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1421-L1423` → after: `L2151-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2151-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2151-L2153) · [Before (L1421-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1421-L1423)

```diff
- 
-     function BJ(PP, JP) {
-       return !!(JP = null == JP ? fP : JP) && ("number" == typeof PP || XP.test(PP)) && PP > -1 && PP % 1 == 0 && PP < JP
+       return pt.response.then((tt => {
+         pt.answer = tt
+       })), pt
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1427-L1428` → after: `L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2158) · [Before (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1427-L1428)

```diff
-       var JP = PP && PP.constructor;
-       return PP === ("function" == typeof JP && JP.prototype || VP)
+       Ut.set(tt.lobbyName, tt)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1432-L1438` → after: `L2162-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2162-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2162-L2221) · [Before (L1432-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1432-L1438)

```diff
-       if (null != PP) {
-         try {
-           return PJ.call(PP)
-         } catch (JP) {}
-         try {
-           return PP + ""
-         } catch (JP) {}
+       const [pt] = (0, Lt.useState)((() => function(tt) {
+         var pt;
+         const ht = null !== (pt = Ut.get(tt)) && void 0 !== pt ? pt : null;
+         return null !== ht && void 0 !== ht && ht.answer && "error" in ht.answer ? null : ht
+       }(tt))), [ht, bt] = (0, Lt.useState)((() => null !== pt && void 0 !== pt && pt.answer && "settings" in pt.answer ? pt.answer.settings : null)), [Gt, et] = (0, Lt.useState)(!0), [kt, mt] = (0, Lt.useState)(null !== ht), Tt = (0, Lt.useRef)(ht);
+       Tt.current = ht;
+       const Ot = (0, Lt.useRef)(0),
+         rt = (0, Lt.useRef)(0),
+         ft = (0, Lt.useRef)(!1),
+         Kt = (0, Lt.useRef)(!0),
+         it = (0, Lt.useCallback)((async pt => {
+           const ht = ++Ot.current,
+             Lt = await (null !== pt && void 0 !== pt ? pt : Rt.c.getSocialSettings(tt));
+           Kt.current && ht === Ot.current && (mt(!0), et(!1), "error" in Lt || bt(Lt.settings))
+         }), [tt]),
+         qt = (0, Lt.useCallback)((() => {
+ ... (44 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1442` → after: `L2224-L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2224-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2224-L2225) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1442)

```diff
- 
+   },
+   40870: (tt, pt, ht) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1444-L1463` → after: `L2227-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2227-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2227-L2231) · [Before (L1444-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1444-L1463)

```diff
-       return PP === JP || PP !== PP && JP !== JP
-     }(yJ && KJ(new yJ(new ArrayBuffer(1))) != ZP || zJ && KJ(new zJ) != IP || pJ && KJ(pJ.resolve()) != vP || xJ && KJ(new xJ) != zP || LJ && KJ(new LJ) != LP) && (KJ = function(PP) {
-       var JP = RJ.call(PP),
-         RP = JP == jP ? PP.constructor : void 0,
-         AP = RP ? CJ(RP) : void 0;
-       if (AP) switch (AP) {
-         case ZJ:
-           return ZP;
-         case nJ:
-           return IP;
-         case DJ:
-           return vP;
-         case TJ:
-           return zP;
-         case hJ:
-           return LP
- ... (4 more removed lines; see GitHub link above)
+       const ht = pt.toLowerCase();
+       for (const Lt of tt)
+         if (Lt.toLowerCase() === ht) return !0;
+       return !1
+     }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1465-L1468` → after: `L2233-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2233-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2233-L2247) · [Before (L1465-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1465-L1468)

```diff
-     function tJ(PP) {
-       return null != PP && function(PP) {
-         return "number" == typeof PP && PP > -1 && PP % 1 == 0 && PP <= fP
-       }(PP.length) && !VJ(PP)
+     function Rt(tt, pt, ht) {
+       const Rt = [],
+         At = [],
+         bt = [];
+       for (const Ut of tt) !Ut.isError && Ut.name && ("inGame" === Ut.location.status && Ut.location.inLobbyName === pt || Lt(ht, Ut.name) ? At.push({
+         friend: Ut,
+         place: "here"
+       }) : "offline" === Ut.location.status ? bt.push({
+         friend: Ut,
+         place: "offline"
+       }) : Rt.push({
+         friend: Ut,
+         place: "online"
+       }));
+       return [...Rt, ...At, ...bt]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1474-L1476` → after: `L2250-L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2250-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2250-L2254) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1474-L1476)

```diff
-     function VJ(PP) {
-       var JP = EJ(PP) ? RJ.call(PP) : "";
-       return JP == lP || JP == wP
+     function At(tt, pt, ht) {
+       const Rt = [],
+         At = tt.flatMap((tt => "here" === tt.place ? [tt.friend.name] : []));
+       for (const bt of [...At, ...pt]) Lt(Rt, bt) || Lt(ht, bt) || Rt.push(bt);
+       return Rt
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1479-L1481` → after: `L2257-L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2257-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2257-L2258) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1479-L1481)

```diff
-     function EJ(PP) {
-       var JP = typeof PP;
-       return !!PP && ("object" == JP || "function" == JP)
+     function bt(tt, pt) {
+       return null === tt || void 0 === tt || !tt.canManage || Lt(tt.whitelist, pt) ? "none" : "whitelist" === tt.visibility ? "required" : "quiet"
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1485-L1490` → after: `L2262-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2262-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2262-L2266) · [Before (L1485-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1485-L1490)

```diff
-       return tJ(PP) ? rJ(PP) : function(PP) {
-         if (!QJ(PP)) return vJ(PP);
-         var JP = [];
-         for (var RP in Object(PP)) JJ.call(PP, RP) && "constructor" != RP && JP.push(RP);
-         return JP
-       }(PP)
+       if (null === tt) return !0;
+       const {
+         visibility: pt
+       } = tt;
+       return "public" === pt || "unlisted" === pt || "whitelist" === pt && tt.canManage
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1492-L1496` → after: `L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2268) · [Before (L1492-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1492-L1496)

```diff
-     PP.exports = function(PP) {
-       return NJ(PP, !0, !0)
-     }
-   },
-   42380: PP => {
+ 
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1498-L1503` → after: `L2270-L2274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2270-L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2270-L2274) · [Before (L1498-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1498-L1503)

```diff
-       for (var AP = PP.length, fP = -1 / 0, sP = 1 / 0, SP = 0; SP < AP; SP++) {
-         var GP = (RP[0][SP] - PP[SP]) / JP[SP],
-           lP = (RP[1][SP] - PP[SP]) / JP[SP];
-         if (GP > lP) {
-           var wP = GP;
-           GP = lP, lP = wP
+       if (ht) {
+         const ht = pt.filter((pt => !Lt(tt.whitelist, pt)));
+         return {
+           ...tt,
+           whitelist: [...tt.whitelist, ...ht]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1508-L1515` → after: `L2277-L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2277-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2277-L2279) · [Before (L1508-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1508-L1515)

```diff
-       return fP > sP ? 1 / 0 : fP
-     }
-     PP.exports = function(PP, RP, AP, fP) {
-       var sP = JP(RP, AP, fP);
-       if (sP === 1 / 0) PP = null;
-       else {
-         PP = PP || [];
-         for (var SP = 0; SP < RP.length; SP++) PP[SP] = RP[SP] + AP[SP] * sP
+       return {
+         ...tt,
+         whitelist: tt.whitelist.filter((tt => !Lt(pt, tt)))
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1530-L1549` → after: `L2282-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2282-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2282-L2285) · [Before (L1530-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1530-L1549)

```diff
-     JP.size = fP, JP.encode = function(PP, JP) {
-       JP || (JP = new Uint8Array(fP(PP)));
-       for (var RP, AP, sP = 0, SP = JP.length, GP = 0; GP < PP.length;) {
-         for (RP = PP[GP], AP = 0; GP < PP.length && PP[GP] === RP;) ++GP, ++AP;
-         for (; sP < SP && AP >= 128;) JP[sP++] = 128 + (127 & AP), AP >>>= 7;
-         if (sP >= SP) throw new Error("RLE buffer overflow");
-         for (JP[sP++] = AP, RP >>>= 0; sP < SP && RP >= 128;) JP[sP++] = 128 + (127 & RP), RP >>>= 7;
-         if (sP >= SP) throw new Error("RLE buffer overflow");
-         JP[sP++] = RP
-       }
-       return JP
-     }, JP.decode = function(PP, JP) {
-       for (var RP, AP, fP, sP, SP = JP.length, GP = PP.length, lP = 0, wP = 0; wP < GP;) {
-         for (RP = 0, AP = 0; wP < GP && PP[wP] >= 128;) RP += (127 & PP[wP++]) << AP, AP += 7;
-         if (RP += PP[wP++] << AP, wP >= GP) throw new Error("RLE buffer underrun");
-         if (lP + RP > SP) throw new Error("Chunk buffer overflow");
- ... (4 more removed lines; see GitHub link above)
+ 
+     function et(tt, pt) {
+       const ht = [];
+       for (let Lt = 0; Lt < tt.length; Lt += pt) ht.push(tt.slice(Lt, Lt + pt));
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1617-L1756` → after: `L2289-L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2289-L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2289-L2296) · [Before (L1617-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1617-L1756)

```diff
-       d: () => fP
-     });
-     var AP = RP(41688);
-     class fP {
-       static GetPlanes(PP) {
-         const JP = [];
-         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
-         return fP.GetPlanesToRef(PP, JP), JP
-       }
-       static GetNearPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
-       }
-       static GetFarPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
- ... (124 more removed lines; see GitHub link above)
+       c: () => Ut,
+       e: () => At,
+       f: () => Rt,
+       j: () => Lt,
+       l: () => et,
+       n: () => bt,
+       o: () => Gt
+     })
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1758` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2298) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1758)

```diff
-   42036: (PP, JP, RP) => {
+   41138: (tt, pt, ht) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1760` → after: `L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2300) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1760)

```diff
-       b: () => AP
+       e: () => At
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1762-L1777` → after: `L2302-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2302-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2302-L2304) · [Before (L1762-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1762-L1777)

```diff
-     class AP {
-       constructor(PP, JP, RP, AP) {
-         this.x = PP, this.y = JP, this.width = RP, this.height = AP
-       }
-       toGlobal(PP, JP) {
-         return new AP(this.x * PP, this.y * JP, this.width * PP, this.height * JP)
-       }
-       toGlobalToRef(PP, JP, RP) {
-         return RP.x = this.x * PP, RP.y = this.y * JP, RP.width = this.width * PP, RP.height = this.height * JP, this
-       }
-       clone() {
-         return new AP(this.x, this.y, this.width, this.height)
-       }
-     }
-   },
-   41835: (PP, JP, RP) => {
+     var Lt = ht(64),
+       Rt = ht(3941);
+ 
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1779-L1782` → after: `L2306-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2306-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/295.js#L2306-L2318) · [Before (L1779-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/295.js#L1779-L1782)

```diff
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
-         const JP = 16 * Math.random() | 0;
-         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
-       }))
+       const tt = (0, Rt.j)("lobbyLeaderboardInfo");
+       return (0, Lt.useMemo)((() => function(tt) {
+         if (null === tt) return null;
+         const pt = Object.entries(tt),
+           ht = pt.filter((tt => {
+             let [, pt] = tt;
+             return void 0 !== pt
+           }));
+         if (ht.length === pt.length) return tt;
+         const Lt = Object.fromEntries(ht),
+           Rt = Object.keys(tt).filter((tt => !Object.hasOwn(Lt, tt)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Rt.join(", ")}`), Lt
+       }(tt)), [tt])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296, 302, 306];
+ export const ids = [296];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L7)

```diff
-   44792: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP,
-       e: () => GP
+   44663: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => ct
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L9-L82` → after: `L8-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L8-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L8-L101) · [Before (L9-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L9-L82)

```diff
-     var AP = RP(42702),
-       fP = RP(44574),
-       sP = RP(44764),
-       SP = {};
-     class GP {
-       constructor(PP) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = PP, this.checkInputs = () => {}
-       }
-       add(PP) {
-         const JP = PP.getSimpleName();
-         this.attached[JP] ? AP.e.Warn("camera input of type " + JP + " already exists on camera") : (this.attached[JP] = PP, PP.camera = this.camera, PP.checkInputs && (this.checkInputs = this._addCheckInputs(PP.checkInputs.bind(PP))), this.attachedToElement && PP.attachControl(t … [truncated]
-       }
-       remove(PP) {
-         for (const JP in this.attached) {
-           const RP = this.attached[JP];
-           if (RP === PP) return RP.detachControl(), RP.camera = null, delete this.attached[JP], void this.rebuildInputCheck()
- ... (58 more removed lines; see GitHub link above)
+     ht(8822);
+     var Lt = ht(64),
+       Rt = ht(44670),
+       At = ht(44918),
+       bt = ht(45033),
+       Ut = ht(45076),
+       Gt = ht(45088),
+       et = ht(41327),
+       kt = ht(41223),
+       mt = ht(45238),
+       Tt = ht(45300),
+       Ot = (ht(45324), ht(417)),
+       rt = ht(864),
+       ft = ht(1418),
+       Kt = ht(22),
+       it = ht(5143),
+ ... (78 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L85-L91` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L104-L107) · [Before (L85-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L85-L91)

```diff
-         } else
-           for (const RP in this.attached) {
-             const JP = SP[this.attached[RP].getClassName()];
-             if (JP) {
-               const AP = fP.d.Parse((() => new JP), PP, null);
-               this.remove(this.attached[RP]), this.add(AP)
-             }
+           return {
+             positions: Int32Array.from(ht),
+             values: Float64Array.from(Lt),
+             count: Lt.length
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L93-L130` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L109-L115) · [Before (L93-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L93-L130)

```diff
-       }
-     }
-   },
-   44799: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => AP.c
-     });
-     var AP = RP(44805);
-     (0, AP.f)()
-   },
-   44805: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => IP,
-       f: () => jP
-     });
-     var AP = RP(44547),
- ... (22 more removed lines; see GitHub link above)
+         }(pt, Xp)), [pt, Xp]),
+         gp = Mt * bp.cameraFOV / 100,
+         Fp = Tp.height > 0 ? Tp.width / Tp.height : 1,
+         np = (0, Lt.useMemo)((() => function(tt, pt) {
+           return {
+             min: [tt.min[0] - pt[0], tt.min[1] - pt[1], tt.min[2] - pt[2]],
+             max: [tt.max[0] - pt[0] + 1, tt.max[1] - pt[1] + 1, tt.max[2] - pt[2] + 1]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L132-L140` → after: `L117-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L117-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L117-L172) · [Before (L132-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L132-L140)

```diff
-           setDirectionToTarget(PP) {
-             return this.direction = sP.s.Normalize(PP.subtract(sP.s.Zero())), this.direction
-           }
-           getShadowGenerator() {
-             return null
-           }
-           transferToEffect(PP, JP) {
-             const RP = sP.s.Normalize(this.direction);
-             return this._uniformBuffer.updateFloat4("vLightData", RP.x, RP.y, RP.z, 0, JP), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), JP), this
+         }(vt, Xp)), [vt, Xp]),
+         vp = Lp(np, Fp, gp),
+         Zp = null !== jp && void 0 !== jp ? jp : vp,
+         yp = (0, Lt.useRef)({
+           fittedView: vp,
+           fieldOfView: gp,
+           mouseSensitivity: bp.mouseSensitivity,
+           canLock: ip
+         });
+       yp.current = {
+         fittedView: vp,
+         fieldOfView: gp,
+         mouseSensitivity: bp.mouseSensitivity,
+         canLock: ip
+       };
+       const Np = (0, Lt.useMemo)((() => {
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L142-L144` → after: `L174-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L174-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L174-L300) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L142-L144)

```diff
-           transferToNodeMaterialEffect(PP, JP) {
-             const RP = sP.s.Normalize(this.direction);
-             return PP.setFloat3(JP, RP.x, RP.y, RP.z), this
+         }), [Yp, pt, Xp, Zp, Wp, ht, Wt]),
+         {
+           keyHandlers: wp
+         } = (0, Qt.e)({
+           isEnabled: Yp,
+           claimedKeyCodes: st,
+           xT: tt => {
+             lp((pt => function(tt, pt) {
+               const ht = [Math.sin(tt.heading), 0, Math.cos(tt.heading)],
+                 Lt = Up(Up(Gp(ht, pt.forward), Gp(hp(tt.heading), pt.right)), [0, pt.up, 0]);
+               return {
+                 ...tt,
+                 position: Up(tt.position, Lt)
+               }
+             }(null !== pt && void 0 !== pt ? pt : yp.current.fittedView, tt)))
+           },
+ ... (111 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L146-L147` → after: `L302-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L302-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L302-L327) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L146-L147)

```diff
-           computeWorldMatrix() {
-             return this._worldMatrix || (this._worldMatrix = sP.d.Identity()), this._worldMatrix
+           St(tt.cells, Float32Array.from(Rt), Float32Array.from(At), At.length / 4), tt.translucent = {
+             IK: Float32Array.from(bt),
+             colours: Float32Array.from(Ut),
+             count: Ut.length / 4
+           }, tt.translucentSortedFrom = null, Jt(tt), tt.needsRender = !0
+         }(tt, Pp, ht, Wt)
+       }), [Pp, ht, Wt]), (0, Lt.useEffect)((() => {
+         const tt = mp.current;
+         null !== tt && function(tt, pt) {
+           tt.chunkGridOrigin = pt, tt.chunkGridCentre = null, Et(tt)
+         }(tt, nt.min)
+       }), [nt]), (0, Lt.useEffect)((() => {
+         const tt = mp.current;
+         null !== tt && function(tt, pt, ht) {
+           const Lt = [],
+             Rt = [];
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L149-L150` → after: `L329-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L329-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L329-L387) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L149-L150)

```diff
-           getTypeID() {
-             return GP.d.LIGHTTYPEID_HEMISPHERICLIGHT
+           St(tt.schematicBlocks, Float32Array.from(Lt), Float32Array.from(Rt), Rt.length / 4), tt.needsRender = !0
+         }(tt, Zt, nt)
+       }), [Zt, nt]), (0, Lt.useEffect)((() => {
+         const tt = mp.current;
+         null !== tt && null !== tt.chunkGrid && (tt.chunkGrid.isVisible = Mp, tt.needsRender = !0)
+       }), [Mp, nt]), (0, Lt.useEffect)((() => {
+         const tt = mp.current;
+         null !== tt && function(tt, pt, ht) {
+           const {
+             camera: Lt
+           } = tt;
+           Lt.position.set(pt.position[0], pt.position[1], pt.position[2]), Lt.rotation.set(pt.pitch, pt.heading, 0);
+           const Rt = (ut + 1) * rt.e.Bm * Math.sqrt(3);
+           Lt.maxZ = Math.max(Rt, Math.hypot(...Up(pt.position, Gp(Ap({
+             min: [0, 0, 0],
+             max: ht
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L152-L153` → after: `L389-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L389-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L389-L425) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L152-L153)

```diff
-           prepareLightSpecificDefines(PP, JP) {
-             PP["HEMILIGHT" + JP] = !0
+         }), Op && (0, Dt.jsx)("div", {
+           className: "StudioHeatmap3DUnavailable SmallTextLight",
+           children: ct("3D view isn't available in this browser.")
+         }), Yp && (0, Dt.jsx)("div", {
+           className: "StudioHeatmap3DCrosshair"
+         }), (0, Dt.jsx)("div", {
+           className: "StudioHeatmap3DCoordinates SmallTextLight",
+           children: Zp.position.map(((tt, pt) => (tt + Xp[pt]).toFixed(2))).join(" ")
+         }), Mp && (0, Dt.jsx)(zt, {
+           heading: Zp.heading,
+           pitch: Zp.pitch,
+           onViewFrom: tt => {
+             const pt = Gp(tt, -1),
+               ht = 0 === pt[1] ? {
+                 heading: Math.atan2(pt[0], pt[2]),
+                 pitch: 0
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L155-L167` → after: `L427-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L427-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L427-L440) · [Before (L155-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L155-L167)

```diff
-         }, (() => {
-           const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(lP[Symbol.metadata] ?? null) : void 0;
-           JP = [(0, fP.k)()], RP = [(0, fP.D)()], (0, AP.j)(null, null, JP, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: PP => "groundColor" in PP,
-               get: PP => PP.groundColor,
-               set: (PP, JP) => {
-                 PP.groundColor = JP
-               }
+         }), null !== Np && (0, Dt.jsx)("div", {
+           className: "StudioHeatmapMapReadout SmallTextLight",
+           children: null === Vt ? ct("studio:heatmapBlockReadout", {
+             x: Np.x,
+             y: Np.y,
+             z: Np.z,
+             count: (0, Ot.N)(Np.value)
+           }) : Vt(Np.x, Np.y, Np.z, Np.value)
+         }), (0, Dt.jsxs)("div", {
+           className: "StudioHeatmapMapControls",
+           children: [yt, (0, Dt.jsx)(qt.S, {
+             active: null === jp,
+             onClick: () => {
+               lp(null)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L169-L191` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L442-L448) · [Before (L169-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L169-L191)

```diff
-             metadata: sP
-           }, wP, IP), (0, AP.j)(null, null, RP, {
-             kind: "field",
-             name: "direction",
-             static: !1,
-             private: !1,
-             access: {
-               has: PP => "direction" in PP,
-               get: PP => PP.direction,
-               set: (PP, JP) => {
-                 PP.direction = JP
-               }
-             },
-             metadata: sP
-           }, gP, jP), sP && Object.defineProperty(PP, Symbol.metadata, {
-             enumerable: !0,
- ... (7 more removed lines; see GitHub link above)
+             children: (0, Dt.jsx)(ot.e, {
+               name: "eye"
+             })
+           })]
+         })]
+       })
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L193-L194` → after: `L450-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L450-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L450-L556) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L193-L194)

```diff
-     function jP() {
-       gP || (gP = !0, lP.e.AddNodeConstructor("Light_Type_3", ((PP, JP) => () => new IP(PP, sP.s.Zero(), JP))), (0, wP.f)("BABYLON.HemisphericLight", IP))
+     function zt(tt) {
+       let {
+         heading: pt,
+         pitch: ht,
+         onViewFrom: Rt,
+         onTurn: At,
+         onFlip: bt
+       } = tt;
+       const {
+         t: Ut
+       } = (0, ft.A)(), Gt = (0, Lt.useRef)(null), et = pp({
+         heading: pt,
+         pitch: ht
+       }), kt = hp(pt), mt = kp(et, kt), Tt = Nt + wt + 2, Ot = yt.flatMap((tt => [1, -1].map((pt => {
+         const ht = Gp(tt.direction, pt);
+         return {
+ ... (91 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L196-L211` → after: `L558-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L558-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L558-L572) · [Before (L196-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L196-L211)

```diff
-   },
-   41084: (PP, JP, RP) => {
-     RP.d(JP, {
-       Color3: () => AP.c,
-       c: () => AP.g
-     });
-     var AP = RP(41088);
-     (0, AP.h)()
-   },
-   41681: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => fP
-     });
-     var AP = RP(41688);
-     class fP {
-       static GetPlanes(PP) {
+ 
+     function Et(tt) {
+       var pt, ht, Lt;
+       const {
+         chunkGridOrigin: Rt,
+         camera: At
+       } = tt;
+       if (null === Rt) return;
+       const bt = [At.position.x, At.position.y, At.position.z],
+         Ut = [0, 2].map((tt => Math.floor((bt[tt] + Rt[tt]) / rt.e.Bm))),
+         Gt = tt.chunkGridCentre;
+       if (null !== Gt && Gt.every(((tt, pt) => tt === Ut[pt]))) return;
+       const mt = null === (pt = null === (ht = tt.chunkGrid) || void 0 === ht ? void 0 : ht.isVisible) || void 0 === pt || pt;
+       null === (Lt = tt.chunkGrid) || void 0 === Lt || Lt.dispose();
+       const [Ot, ft] = [0, 2].map(((tt, pt) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L213-L331` → after: `L574-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L574-L582) · [Before (L213-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L213-L331)

```diff
-         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
-         return fP.GetPlanesToRef(PP, JP), JP
-       }
-       static GetNearPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
-       }
-       static GetFarPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
-       }
-       static GetLeftPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] + RP[0], JP.normal.y = RP[7] + RP[4], JP.normal.z = RP[11] + RP[8], JP.d = RP[15] + RP[12], JP.normalize()
-       }
-       static GetRightPlaneToRef(PP, JP) {
- ... (103 more removed lines; see GitHub link above)
+         for (let Lt = Ut[pt] - ut; Lt <= Ut[pt] + ut + 1; Lt++) ht.push(Lt * rt.e.Bm - Rt[tt]);
+         return ht
+       })), Kt = -Rt[1], it = [];
+       for (const et of ft) it.push([new kt.ar(Ot[0], Kt, et), new kt.ar(Ot[Ot.length - 1], Kt, et)]);
+       for (const et of Ot) it.push([new kt.ar(et, Kt, ft[0]), new kt.ar(et, Kt, ft[ft.length - 1])]);
+       const qt = (0, Tt.b)("Heatmap3DChunkGrid", {
+         lines: it
+       }, tt.bK);
+       qt.color = new et.Color3(.45, .6, .78), qt.GK = !1, qt.isVisible = mt, tt.chunkGrid = qt, tt.chunkGridCentre = Ut, tt.needsRender = !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L333-L364` → after: `L584-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L584-L593) · [Before (L333-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L333-L364)

```diff
-     fP._TmpMatrix = AP.d.Identity()
-   },
-   40965: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       Matrix: () => AP.d,
-       Quaternion: () => AP.g,
-       RegisterMathVector: () => AP.j,
-       TmpVectors: () => AP.m,
-       Vector2: () => AP.o,
-       Cy: () => AP.s,
-       Vector4: () => AP.v
-     });
-     var AP = RP(40968);
-     (0, AP.j)()
-   },
-   42036: (PP, JP, RP) => {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function St(tt, pt, ht, Lt) {
+       tt.qLt("matrix", function(tt, pt) {
+         const ht = new Float32Array(16 * pt);
+         for (let Lt = 0; Lt < pt; Lt++) {
+           const pt = 16 * Lt;
+           ht[pt] = 1, ht[pt + 5] = 1, ht[pt + 10] = 1, ht[pt + 12] = tt[3 * Lt], ht[pt + 13] = tt[3 * Lt + 1], ht[pt + 14] = tt[3 * Lt + 2], ht[pt + 15] = 1
+         }
+         return ht
+       }(pt, Lt), 16, !0), tt.qLt("color", ht, 4, !0), tt.isVisible = Lt > 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L378-L415` → after: `L597-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L597-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L597-L620) · [Before (L378-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L378-L415)

```diff
-       let JP = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const RP = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         sP = [],
-         lP = PP.width || PP.size || 1,
-         wP = PP.height || PP.size || 1,
-         IP = PP.depth || PP.size || 1,
-         gP = PP.wrap || !1;
-       let jP = void 0 === PP.topBaseAt ? 1 : PP.topBaseAt,
-         vP = void 0 === PP.bottomBaseAt ? 0 : PP.bottomBaseAt;
-       jP = (jP + 4) % 4, vP = (vP + 4) % 4;
-       let yP = [2, 0, 3, 1][jP],
-         zP = [2, 0, 1, 3][vP],
-         pP = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (gP) {
-         JP = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], pP = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let PP = [
- ... (22 more removed lines; see GitHub link above)
+       const {
+         camera: pt,
+         translucent: ht
+       } = tt, Lt = [pt.position.x, pt.position.y, pt.position.z], Rt = tt.translucentSortedFrom;
+       if (null !== Rt && Math.hypot(Lt[0] - Rt[0], Lt[1] - Rt[1], Lt[2] - Rt[2]) < Wt) return;
+       tt.translucentSortedFrom = Lt;
+       const At = new Float64Array(ht.count),
+         bt = new Uint32Array(ht.count);
+       for (let et = 0; et < ht.count; et++) {
+         const tt = ht.IK[3 * et] - Lt[0],
+           pt = ht.IK[3 * et + 1] - Lt[1],
+           Rt = ht.IK[3 * et + 2] - Lt[2];
+         At[et] = tt * tt + pt * pt + Rt * Rt, bt[et] = et
+       }
+       bt.sort(((tt, pt) => At[pt] - At[tt]));
+       const Ut = new Float32Array(3 * ht.count),
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L417-L426` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L622-L623) · [Before (L417-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L417-L426)

```diff
-       for (let SP = 0; SP < 6; SP++) void 0 === ZP[SP] && (ZP[SP] = new AP.v(0, 0, 1, 1)), nP && void 0 === nP[SP] && (nP[SP] = new fP.g(1, 1, 1, 1));
-       for (let AP = 0; AP < 6; AP++)
-         if (sP.push(ZP[AP].z, GP.d ? 1 - ZP[AP].w : ZP[AP].w), sP.push(ZP[AP].x, GP.d ? 1 - ZP[AP].w : ZP[AP].w), sP.push(ZP[AP].x, GP.d ? 1 - ZP[AP].y : ZP[AP].y), sP.push(ZP[AP].z, GP.d ? 1 - ZP[AP].y : ZP[AP].y), nP)
-           for (let PP = 0; PP < 4; PP++) DP.push(nP[AP].r, nP[AP].g, nP[AP].b, nP[AP].a);
-       SP.b._ComputeSides(HP, LP, JP, RP, sP, PP.frontUVs, PP.backUVs);
-       const TP = new SP.b;
-       if (TP.indices = JP, TP.positions = LP, TP.normals = RP, TP.uvs = sP, nP) {
-         const PP = HP === SP.b.DOUBLESIDE ? DP.concat(DP) : DP;
-         TP.colors = PP
-       }
+       for (const Rt of [0, 1])
+         for (const tt of [0, 1]) Lt.push([ht(0, Rt, tt), ht(1, Rt, tt)], [ht(Rt, 0, tt), ht(Rt, 1, tt)], [ht(Rt, tt, 0), ht(Rt, tt, 1)]);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L431-L435` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L628) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L431-L435)

```diff
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const AP = new sP.c(PP, RP);
-       JP.sideOrientation = sP.c._GetDefaultSideOrientation(JP.sideOrientation), AP._originalBuilderSideOrientation = JP.sideOrientation;
-       return lP(JP).applyToMesh(AP, JP.updatable), AP
+       return [Math.sin(tt.heading) * Math.cos(tt.pitch), -Math.sin(tt.pitch), Math.cos(tt.heading) * Math.cos(tt.pitch)]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L458-L480` → after: `L632-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L632-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L632-L652) · [Before (L458-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L458-L480)

```diff
-       const JP = [],
-         RP = [],
-         AP = PP.lines,
-         fP = PP.colors,
-         SP = [];
-       let GP = 0;
-       for (let sP = 0; sP < AP.length; sP++) {
-         const PP = AP[sP];
-         for (let AP = 0; AP < PP.length; AP++) {
-           const {
-             x: lP,
-             y: wP,
-             z: IP
-           } = PP[AP];
-           if (RP.push(lP, wP, IP), fP) {
-             const PP = fP[sP],
- ... (7 more removed lines; see GitHub link above)
+       return [Math.cos(tt), 0, -Math.sin(tt)]
+     }
+ 
+     function Lp(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: nt,
+         pitch: vt
+       };
+       const Rt = [tt.max[0] - tt.min[0], tt.max[1] - tt.min[1], tt.max[2] - tt.min[2]],
+         At = pp(Lt),
+         bt = hp(Lt.heading),
+         Ut = kp(At, bt),
+         Gt = Math.tan(ht / 2),
+         et = Gt * pt;
+       let kt = 1;
+       for (const mt of [-Rt[0] / 2, Rt[0] / 2])
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L482-L483` → after: `L654-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L654-L657) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L482-L483)

```diff
-           AP > 0 && (JP.push(GP - 1), JP.push(GP)), GP++
-         }
+       return {
+         position: Up([tt.min[0] + Rt[0] / 2, tt.min[1] + Rt[1] / 2, tt.min[2] + Rt[2] / 2], Gp(At, -kt * Zt)),
+         heading: Lt.heading,
+         pitch: Lt.pitch
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L489-L504` → after: `L661-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L661-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L661-L669) · [Before (L489-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L489-L504)

```diff
-     function IP(PP) {
-       const JP = PP.dashSize || 3,
-         RP = PP.gapSize || 1,
-         fP = PP.dashNb || 200,
-         SP = PP.points,
-         GP = [],
-         lP = [],
-         wP = AP.s.Zero();
-       let IP, gP, jP, vP = 0,
-         yP = 0;
-       for (jP = 0; jP < SP.length - 1; jP++) SP[jP + 1].subtractToRef(SP[jP], wP), vP += wP.length();
-       const zP = vP / fP,
-         pP = JP * zP / (JP + RP);
-       for (jP = 0; jP < SP.length - 1; jP++) {
-         SP[jP + 1].subtractToRef(SP[jP], wP), IP = Math.floor(wP.length() / zP), wP.normalize();
-         for (let PP = 0; PP < IP; PP++) gP = zP * PP, GP.push(SP[jP].x + gP * wP.x, SP[jP].y + gP * wP.y, SP[jP].z + gP * wP.z), GP.push(SP[jP].x + (gP + pP) * wP.x, SP[jP].y + (gP + pP) * wP.y, SP[jP].z + (gP + pP) * wP.z), lP.push(yP, yP + 1), yP += 2
+     function Rp(tt, pt, ht) {
+       const Lt = bp(tt),
+         Rt = bp(ht),
+         At = Up(tt.position, Gp(pt, -1)),
+         bt = [0, 1, 2].reduce(((tt, pt) => Up(tt, Gp(Rt[pt], ep(At, Lt[pt])))), [0, 0, 0]);
+       return {
+         position: Up(pt, bt),
+         heading: ht.heading,
+         pitch: ht.pitch
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L506-L507` → after: `L671-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L671-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L671-L680) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L506-L507)

```diff
-       const xP = new sP.b;
-       return xP.positions = GP, xP.indices = lP, xP
+     }
+ 
+     function Ap(tt) {
+       return Gp(Up(tt.min, tt.max), .5)
+     }
+ 
+     function bp(tt) {
+       const pt = pp(tt),
+         ht = hp(tt.heading);
+       return [pt, ht, kp(pt, ht)]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L511-L529` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L684) · [Before (L511-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L511-L529)

```diff
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const AP = JP.instance,
-         fP = JP.lines,
-         sP = JP.colors;
-       if (AP) {
-         const PP = AP.getVerticesData(GP.k.PositionKind);
-         let JP, RP;
-         sP && (JP = AP.getVerticesData(GP.k.ColorKind));
-         let SP = 0,
-           lP = 0;
-         for (let AP = 0; AP < fP.length; AP++) {
-           const GP = fP[AP];
-           for (let fP = 0; fP < GP.length; fP++) PP[SP] = GP[fP].x, PP[SP + 1] = GP[fP].y, PP[SP + 2] = GP[fP].z, sP && JP && (RP = sP[AP], JP[lP] = RP[fP].r, JP[lP + 1] = RP[fP].g, JP[lP + 2] = RP[fP].b, JP[lP + 3] = RP[fP].a, lP += 4), SP += 3
-         }
-         return AP.updateVerticesData(GP.k.PositionKind, PP, !1, !1), sP && JP && AP.updateVerticesData(GP.k.ColorKind, JP, !1, !1), AP.refreshBoundingInfo(), AP
-       }
- ... (3 more removed lines; see GitHub link above)
+       return [tt[0] + pt[0], tt[1] + pt[1], tt[2] + pt[2]]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L533-L542` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L688) · [Before (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L533-L542)

```diff
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const AP = JP.colors ? [JP.colors] : null;
-       return gP(PP, {
-         lines: [JP.points],
-         updatable: JP.updatable,
-         instance: JP.instance,
-         colors: AP,
-         useVertexAlpha: JP.useVertexAlpha,
-         material: JP.material
-       }, RP)
+       return [tt[0] * pt, tt[1] * pt, tt[2] * pt]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L546-L568` → after: `L692-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L692-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L692-L696) · [Before (L546-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L546-L568)

```diff
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const sP = JP.points,
-         GP = JP.instance,
-         wP = JP.gapSize || 1,
-         gP = JP.dashSize || 3;
-       if (GP) {
-         const PP = PP => {
-           const JP = AP.s.Zero(),
-             RP = PP.length / 6;
-           let fP, SP, lP, wP, IP = 0,
-             gP = 0;
-           for (lP = 0; lP < sP.length - 1; lP++) sP[lP + 1].subtractToRef(sP[lP], JP), IP += JP.length();
-           const jP = IP / RP,
-             vP = GP._creationDataStorage.dashSize,
-             yP = vP * jP / (vP + GP._creationDataStorage.gapSize);
-           for (lP = 0; lP < sP.length - 1; lP++)
- ... (7 more removed lines; see GitHub link above)
+       return tt[0] * pt[0] + tt[1] * pt[1] + tt[2] * pt[2]
+     }
+ 
+     function kp(tt, pt) {
+       return [tt[1] * pt[2] - tt[2] * pt[1], tt[2] * pt[0] - tt[0] * pt[2], tt[0] * pt[1] - tt[1] * pt[0]]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L588` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L699) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L588)

```diff
-   45010: (PP, JP, RP) => {
+   40837: (tt, pt, ht) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L590-L591` → after: `L701-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L701-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L701-L712) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L590-L591)

```diff
-       b: () => jP,
-       c: () => zP
+       C: () => Gt,
+       D: () => mt,
+       c: () => Lt,
+       d: () => Rt,
+       h: () => rt,
+       j: () => Ot,
+       m: () => Ut,
+       p: () => Kt,
+       s: () => Tt,
+       t: () => et,
+       v: () => it,
+       y: () => kt
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L593-L691` → after: `L714-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L714-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L714-L720) · [Before (L593-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L593-L691)

```diff
-     var AP, fP, sP = RP(41088),
-       SP = RP(44680),
-       GP = RP(44955),
-       lP = RP(45013),
-       wP = RP(44842),
-       IP = RP(45017),
-       gP = RP(44430);
-     class jP extends GP.c {
-       _isShaderMaterial(PP) {
-         return !!PP && "ShaderMaterial" === PP.getClassName()
-       }
-       constructor(PP) {
-         let JP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           AP = arguments.length > 5 ? arguments[5] : void 0,
-           fP = arguments.length > 6 ? arguments[6] : void 0,
-           GP = arguments.length > 7 ? arguments[7] : void 0;
- ... (83 more removed lines; see GitHub link above)
+     const Lt = Math.PI / 2 - .001,
+       Rt = .0066 * Math.PI / 180,
+       At = 2 * Math.PI,
+       bt = 1e-9;
+ 
+     function Ut(tt, pt) {
+       pt.heading = tt.heading, pt.pitch = tt.pitch
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L693-L700` → after: `L722-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L722-L725) · [Before (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L693-L700)

```diff
-     jP.ForceGLSL = !1;
-     class vP extends lP.e {
-       constructor(PP, JP) {
-         super(PP, JP), this.intersectionThreshold = JP.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
-       }
+ 
+     function Gt(tt, pt) {
+       const ht = pt - tt;
+       return ht - At * Math.floor((ht + Math.PI) / At)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L704-L748` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L728-L729) · [Before (L704-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L704-L748)

```diff
-     function zP() {
-       yP || (yP = !0, GP.c._LinesMeshParser = (PP, JP) => jP.Parse(PP, JP))
-     }(AP = jP.prototype).enableEdgesRendering ?? (AP.enableEdgesRendering = (0, gP.j)("LinesMesh", "enableEdgesRendering")), (fP = vP.prototype).enableEdgesRendering ?? (fP.enableEdgesRendering = (0, gP.j)("InstancedLinesMesh", "enableEdgesRendering"))
-   },
-   42694: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => sP
-     });
-     var AP = RP(42702);
-     const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
-       ...PP
-     } : null : PP.clone(JP) : null;
-     class sP {
-       static DeepCopy(PP, JP, RP, sP) {
-         let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const GP = function(PP) {
- ... (29 more removed lines; see GitHub link above)
+     function et(tt, pt, ht) {
+       return tt + Gt(tt, pt) * ht
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L750-L756` → after: `L731-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L731-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L731-L735) · [Before (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L750-L756)

```diff
-   },
-   41835: (PP, JP, RP) => {
-     function AP() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
-         const JP = 16 * Math.random() | 0;
-         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
-       }))
+ 
+     function kt(tt) {
+       if (!Number.isFinite(tt)) return tt;
+       const pt = tt - At * Math.floor(tt / At);
+       return pt < At ? pt : 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L758-L817` → after: `L737-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L737-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/296.js#L737-L765) · [Before (L758-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/296.js#L758-L817)

```diff
-     RP.d(JP, {
-       e: () => AP
-     })
-   },
-   42702: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => AP
-     });
-     class AP {
-       static _CheckLimit(PP, JP) {
-         let RP = AP._LogLimitOutputs[PP];
-         return RP ? RP.current++ : (RP = {
-           limit: JP,
-           current: 1
-         }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
-       }
- ... (44 more removed lines; see GitHub link above)
+ 
+     function mt(tt, pt) {
+       return tt + Gt(tt, pt)
+     }
+ 
+     function Tt(tt) {
+       return tt < .5 ? 4 * tt * tt * tt : 1 - (-2 * tt + 2) ** 3 / 2
+     }
+ 
+     function Ot(tt) {
+       return Math.max(-Lt, Math.min(Lt, tt))
+     }
+ 
+     function rt(tt, pt, ht) {
+       const Lt = Math.cos(pt);
+       return ht[0] = Lt * Math.sin(tt), ht[1] = -Math.sin(pt), ht[2] = Lt * Math.cos(tt), ht
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [297, 302];
+ export const ids = [297];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L4)

```diff
-   57891: (PP, JP, RP) => {
+   45770: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L6-L13365` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L6-L12) · [Before (L6-L13365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L6-L13365)

```diff
-       d: () => SP
-     });
-     var AP = RP(57818),
-       fP = RP(44543);
-     let sP = !1;
- 
-     function SP() {
-       sP || (sP = !0, fP.e.prototype._sphericalPolynomialTargetSize = 0, fP.e.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(fP.e.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = AP.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = PP, this._texture._sphericalPolynomialComputed = !0
-             }))), null
- ... (13344 more removed lines; see GitHub link above)
+       b: () => Gt,
+       e: () => Ut
+     });
+     var Lt = ht(4137),
+       Rt = ht(1418),
+       At = ht(40239),
+       bt = ht(1504);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13367-L13386` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L14-L15) · [Before (L13367-L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13367-L13386)

```diff
-     function hs() {
-       Ts || (Ts = !0, oA.RegisterExtension(ns, (PP => new Ds(PP))))
-     }
-     hs();
-     var as = RP(44825);
-     const Ys = "KHR_materials_unlit";
-     class is {
-       constructor() {
-         this.name = Ys, this.enabled = !0, this.required = !1, this._wasUsed = !1
-       }
-       get wasUsed() {
-         return this._wasUsed
-       }
-       dispose() {}
-       postExportMaterialAsync(PP, JP, RP) {
-         return new Promise((PP => {
- ... (4 more removed lines; see GitHub link above)
+     function Ut(tt) {
+       return `AchievementDifficulty-${tt}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13390-L13475` → after: `L18-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L18-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L18-L38) · [Before (L13390-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13390-L13475)

```diff
-     function ms() {
-       Ws || (Ws = !0, oA.RegisterExtension(Ys, (() => new is)))
-     }
-     ms();
-     const Os = "KHR_materials_volume";
-     class rs {
-       constructor(PP) {
-         this.name = Os, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
-       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
-         const AP = [];
-         if (RP instanceof Ff) {
- ... (70 more removed lines; see GitHub link above)
+     function Gt(tt) {
+       let {
+         difficulty: pt,
+         labelShown: ht = !0
+       } = tt;
+       const {
+         t: Gt
+       } = (0, Rt.A)(), et = Lt.g.indexOf(pt) + 1;
+       return (0, bt.jsxs)("span", {
+         className: `AchievementDifficultyPips ${Ut(pt)}`,
+         children: [(0, bt.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: Lt.g.map(((tt, pt) => (0, bt.jsx)("span", {
+             className: pt < et ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, tt)))
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13477` → after: `L40-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L40-L48) · [Before (L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13477)

```diff
-     let Xs = !1;
+   },
+   45788: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut
+     });
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(1418),
+       bt = ht(1504);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13479-L13537` → after: `L50-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L50-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L50-L77) · [Before (L13479-L13537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13479-L13537)

```diff
-     function os() {
-       Xs || (Xs = !0, oA.RegisterExtension(Os, (PP => new rs(PP))))
-     }
-     os();
-     const Ns = "KHR_materials_volume_scatter";
-     class cs {
-       constructor(PP) {
-         this.name = Ns, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
-       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
-         const AP = [];
-         return RP instanceof EJ && (RP.transmissionWeight > 0 && RP.transmissionScatterTexture && AP.push(RP.transmissionScatterTexture), RP.subsurfaceWeight > 0 && RP.subsurfaceColorTexture && AP.push(RP.subsurfaceColorTexture)), AP
- ... (43 more removed lines; see GitHub link above)
+     function Ut(tt) {
+       let {
+         value: pt,
+         target: ht,
+         compact: Lt = !1
+       } = tt;
+       const {
+         t: Ut,
+         selectedLanguage: Gt
+       } = (0, At.A)(), et = Ut("achievements:progress", {
+         value: pt.toLocaleString(Gt.code),
+         target: ht.toLocaleString(Gt.code)
+       });
+       return (0, bt.jsxs)("div", {
+         className: Rt()("AchievementProgress", {
+           Compact: Lt
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13539-L13605` → after: `L79-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L79-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L79-L84) · [Before (L13539-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13539-L13605)

```diff
-             JP.extensions = JP.extensions || {}, JP.extensions[Ns] = gP
-           }
-           PP(JP)
-         }))
-       }
-     }
-     let Fs = !1;
- 
-     function ks() {
-       Fs || (Fs = !0, oA.RegisterExtension(Ns, (PP => new cs(PP)), 101))
-     }
-     ks();
-     const qs = "KHR_materials_diffuse_roughness";
-     class es {
-       constructor(PP) {
-         this.name = qs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
- ... (51 more removed lines; see GitHub link above)
+           })
+         }), (0, bt.jsx)("span", {
+           className: "AchievementProgressLabel",
+           children: et
+         })]
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13607-L13640` → after: `L86-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L86-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L86-L112) · [Before (L13607-L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13607-L13640)

```diff
-     Ms();
-     const Us = "KHR_texture_transform";
-     class ts {
-       constructor() {
-         this.name = Us, this.enabled = !0, this.required = !1, this._wasUsed = !1
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
-       postExportTexture(PP, JP, RP) {
-         if (RP.YM() || hJ.e.Warn(`${PP}: "scene" is not defined for Babylon texture ${RP.name}!`), (0 !== RP.uAng || 0 !== RP.vAng) && (hJ.e.Warn(`${PP}: Texture ${RP.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== RP.uRotationCenter || 0 !== RP.vRotatio … [truncated]
-         const AP = {};
-         let fP = !1;
-         if (0 === RP.uOffset && 0 === RP.vOffset || (AP.offset = [RP.uOffset, RP.vOffset], fP = !0), 1 === RP.uScale && 1 === RP.vScale || (AP.scale = [RP.uScale, RP.vScale], fP = !0), 0 !== RP.wAng) {
-           if (0 !== RP.uRotationCenter || 0 !== RP.vRotationCenter) {
- ... (18 more removed lines; see GitHub link above)
+   },
+   45796: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => et
+     });
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(1418),
+       bt = ht(1679),
+       Ut = ht(40239),
+       Gt = ht(1504);
+ 
+     function et(tt) {
+       let {
+         rarity: pt,
+         className: ht
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13642` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L114-L131) · [Before (L13642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13642)

```diff
-     let bs = !1;
+   },
+   45752: (tt, pt, ht) => {
+     ht.d(pt, {
+       C: () => kt,
+       d: () => Ot,
+       e: () => mt,
+       h: () => Kt,
+       j: () => Ut,
+       k: () => Tt,
+       o: () => it,
+       p: () => qt,
+       t: () => ft,
+       v: () => et,
+       z: () => rt
+     });
+     var Lt = ht(4137),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13644-L13665` → after: `L133-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L133-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L133-L144) · [Before (L13644-L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13644-L13665)

```diff
-     function Vs() {
-       bs || (bs = !0, oA.RegisterExtension(Us, (() => new ts)))
-     }
-     Vs();
-     var Es = RP(44591);
-     const us = "KHR_texture_basisu";
-     class PS {
-       get wasUsed() {
-         return this._wasUsed
-       }
-       constructor(PP) {
-         this.name = us, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
-       }
-       dispose() {}
-       postExportTexture(PP, JP) {
-         const RP = this._exporter._textures[JP.index],
- ... (6 more removed lines; see GitHub link above)
+     function bt(tt) {
+       var pt, ht;
+       const Lt = tt.filter((tt => null !== tt.unlockedAt)),
+         Rt = null !== (pt = Lt.at(-1)) && void 0 !== pt ? pt : tt[0],
+         At = null !== (ht = tt.slice(null === Rt.unlockedAt ? 0 : tt.indexOf(Rt) + 1).find((tt => null === tt.unlockedAt))) && void 0 !== ht ? ht : null,
+         bt = Lt.filter((tt => tt.toClaim));
+       return {
+         key: tt[0].key,
+         tiers: tt,
+         face: Rt,
+         next: At,
+         toClaim: bt
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13670-L13690` → after: `L148-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L148-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L148-L158) · [Before (L13670-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13670-L13690)

```diff
-     function RS() {
-       JS || (JS = !0, oA.RegisterExtension(us, (PP => new PS(PP))))
-     }
-     RS();
-     const AS = "EXT_texture_webp";
-     class fS {
-       get wasUsed() {
-         return this._wasUsed
-       }
-       constructor(PP) {
-         this.name = AS, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
-       }
-       dispose() {}
-       postExportTexture(PP, JP) {
-         const RP = this._exporter._textures[JP.index],
-           AP = RP.source;
- ... (5 more removed lines; see GitHub link above)
+     function Ut(tt) {
+       if (0 === tt.toClaim.length) return null;
+       const pt = tt.toClaim.filter((tt => tt.claimableHere)),
+         ht = pt.length > 0 ? pt : tt.toClaim;
+       let Lt = 0;
+       for (const Rt of ht) Lt += Rt.xp;
+       return {
+         keys: pt.map((tt => tt.key)),
+         xp: Lt,
+         rewards: (0, Rt.i)(ht.map((tt => tt.reward))),
+         here: pt.length > 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13695-L13716` → after: `L162-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L162-L165) · [Before (L13695-L13716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13695-L13716)

```diff
-     function SS() {
-       sS || (sS = !0, oA.RegisterExtension(AS, (PP => new fS(PP))))
-     }
-     SS();
-     const GS = "EXT_texture_avif";
-     class lS {
-       get wasUsed() {
-         return this._wasUsed
-       }
-       constructor(PP) {
-         this.name = GS, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
-       }
-       dispose() {}
-       postExportTexture(PP, JP) {
-         const RP = this._exporter._textures[JP.index],
-           AP = RP.source;
- ... (6 more removed lines; see GitHub link above)
+     function Gt(tt) {
+       let pt = null;
+       for (const ht of tt.toClaim) ht.claimableHere && (null === pt || ht.unlockedAt > pt) && (pt = ht.unlockedAt);
+       return pt
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13720-L13792` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L168-L170) · [Before (L13720-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13720-L13792)

```diff
-     function IS() {
-       wS || (wS = !0, oA.RegisterExtension(GS, (PP => new lS(PP))))
-     }
-     IS();
-     class gS {
-       static CreateSTL(PP) {
-         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
-           fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           sP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           lP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-         const wP = function(PP, JP, RP) {
-             const fP = [3 * PP[RP], 3 * PP[RP + 1], 3 * PP[RP + 2]],
-               sP = [new AP.Cy(JP[fP[0]], JP[fP[0] + 2], JP[fP[0] + 1]), new AP.Cy(JP[fP[1]], JP[fP[1] + 2], JP[fP[1] + 1]), new AP.Cy(JP[fP[2]], JP[fP[2] + 2], JP[fP[2] + 1])],
- ... (57 more removed lines; see GitHub link above)
+     function et(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return mt((0, At.n)(tt, pt, ht).filter((tt => !(0, Lt.gb)(tt.definition, ht))), (0, Lt.$)(pt))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13796-L13805` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L174) · [Before (L13796-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13796-L13805)

```diff
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-         AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const fP = [];
-       for (let sP = 0; sP < PP.length / RP; sP++) {
-         const SP = PP[sP * RP] * (AP ? -1 : 1),
-           GP = PP[sP * RP + 1],
-           lP = PP[sP * RP + 2];
-         fP.push(`(${SP.toPrecision(JP.precision)}, ${GP.toPrecision(JP.precision)}, ${lP.toPrecision(JP.precision)})`)
-       }
-       return fP.join(", ")
+       return (0, Lt.cb)(tt, pt).length > 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13810-L13813` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L188-L190) · [Before (L13810-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13810-L13813)

```diff
-       for (let AP = 0; AP < PP.length / 2; AP++) {
-         const fP = PP[2 * AP],
-           sP = PP[2 * AP + 1];
-         RP.push(`(${fP.toPrecision(JP.precision)}, ${(1-sP).toPrecision(JP.precision)})`)
+       for (const At of tt) {
+         const tt = Lt.get(At.id);
+         tt ? tt[0] === At && Rt.push(bt(tt)) : Rt.push(bt([At]))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13815-L13834` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L192) · [Before (L13815-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13815-L13834)

```diff
-       return RP.join(", ")
-     }
- 
-     function yS(PP, JP, RP, AP) {
-       const fP = PP.getVerticesData(IP.f.PositionKind),
-         sP = PP.getVerticesData(IP.f.NormalKind);
-       if (fP && sP) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${RP}"\n\t\tint[] faceVertexCounts = [${function(PP){const JP=PP.SGP()?.length?PP.getTotalIndices():PP.getTotalVertices();return Array(JP/3).fill(3).join(", ")}(PP)}]\n\t\tint[] faceVer … [truncated]
-       n\ tcolor3f[] primvars: displayColor = [$ {
-         jS(AP, JP, AP.length / PP.getTotalVertices())
-       }](\n\ t\ tinterpolation = "vertex"\
-         n\ t\ t)`),RP}(PP,JP)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
-     }
- 
-     function zS(PP, JP, RP, AP) {
-       return `\n        def "Geometry"\n        {\n        ${yS(PP,JP,RP,AP)}\n        }\n        `
-     }
- ... (4 more removed lines; see GitHub link above)
+       return Rt
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13838-L13839` → after: `L196-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L196-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L196-L203) · [Before (L13838-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13838-L13839)

```diff
-       const JP = PP.m;
-       return `( ${LS(JP,0)}, ${LS(JP,4)}, ${LS(JP,8)}, ${LS(JP,12)} )`
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const ht = tt.scopes.filter((tt => tt !== Lt.db)),
+         Rt = tt => {
+           if (tt.scope === Lt.db) return ht.length;
+           const pt = ht.indexOf(tt.scope);
+           return -1 === pt ? ht.length + 1 : pt
+         };
+       return tt.shown.sets.filter((tt => kt(tt, pt))).sort(((tt, pt) => Rt(tt) - Rt(pt)))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13843` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L207) · [Before (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13843)

```diff
-       return `(${PP[JP+0]}, ${PP[JP+1]}, ${PP[JP+2]}, ${PP[JP+3]})`
+       return tt.tiers.some((tt => tt.key === pt))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13847-L13861` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L211-L212) · [Before (L13847-L13861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13847-L13861)

```diff
-       const RP = "Object_" + PP.uniqueId,
-         AP = xS(JP);
-       return `def Xform "${RP}" (\n\tprepend references = @./geometries/Geometry_${PP.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${AP}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    re … [truncated]
-     }
- 
-     function ZS(PP) {
-       switch (PP) {
-         case TP.c.TEXTURE_CLAMP_ADDRESSMODE:
-           return "clamp";
-         case TP.c.TEXTURE_MIRROR_ADDRESSMODE:
-           return "mirror";
-         case TP.c.TEXTURE_WRAP_ADDRESSMODE:
-         default:
-           return "repeat"
-       }
+       var ht;
+       return null !== (ht = tt.tiers.find((tt => tt.key === pt))) && void 0 !== ht ? ht : tt.face
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13864-L13865` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L215-L216) · [Before (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13864-L13865)

```diff
-     function nS(PP) {
-       return `(${PP.x}, ${PP.y})`
+     function ft(tt, pt) {
+       return tt.tiers.filter((tt => tt !== pt))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13868-L13869` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L219-L221) · [Before (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13868-L13869)

```diff
-     function DS(PP) {
-       return `(${PP.r}, ${PP.g}, ${PP.b})`
+     function Kt(tt, pt) {
+       var ht;
+       return null !== (ht = tt.find((tt => Ot(tt, pt)))) && void 0 !== ht ? ht : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13873-L13982` → after: `L225-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L225-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L225-L236) · [Before (L13873-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13873-L13982)

```diff
-       return "image/jpeg" === PP || "image/png" === PP
-     }
- 
-     function hS(PP, JP, RP, fP, sP, SP) {
-       const GP = PP.getInternalTexture().uniqueId + "_" + PP.invertY,
-         wP = PP.mimeType || (0, lP.b)(PP.getInternalTexture()?.url ?? ""),
-         IP = TS(wP) ? wP : "image/png",
-         gP = "image/jpeg" === IP ? "jpg" : "png";
-       sP[GP] = {
-         texture: PP,
-         mimeType: IP,
-         ext: gP
-       };
-       const jP = PP.coordinatesIndex > 0 ? "st" + PP.coordinatesIndex : "st",
-         vP = new AP.Vector2(PP.uScale, PP.vScale),
-         yP = new AP.Vector2(PP.uOffset, PP.vOffset),
- ... (94 more removed lines; see GitHub link above)
+       var pt, ht;
+       let Lt = null;
+       for (const bt of tt) {
+         var Rt;
+         const {
+           next: tt
+         } = bt;
+         if (!tt || !(0, At.s)(tt)) continue;
+         const pt = null === (Rt = Lt) || void 0 === Rt ? void 0 : Rt.next;
+         (!pt || (0, At.f)(tt, pt) < 0) && (Lt = bt)
+       }
+       return null !== (pt = null === (ht = Lt) || void 0 === ht ? void 0 : ht.key) && void 0 !== pt ? pt : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13985-L14002` → after: `L239-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L239-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L239-L247) · [Before (L13985-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L13985-L14002)

```diff
-     function YS(PP) {
-       PP.computeWorldMatrix(!0);
-       const JP = PP.getWorldMatrix().clone(),
-         RP = PP.YM().useRightHandedSystem;
-       let AP = PP.material?._getEffectiveOrientation(PP) ?? PP.sideOrientation,
-         SP = !RP,
-         GP = PP.parent;
-       for (; GP;) {
-         if (NR(GP, RP) && null === GP.parent) {
-           RP || (JP.multiplyToRef(GP.getWorldMatrix().invert(), JP), AP = AP === sP.c.ClockWiseSideOrientation ? sP.c.CounterClockWiseSideOrientation : sP.c.ClockWiseSideOrientation), SP = !1;
-           break
-         }
-         GP = GP.parent
-       }
-       return JP.determinant() < 0 && fP.Tools.Warn(`Mesh ${PP.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
-         matrix: JP,
- ... (2 more removed lines; see GitHub link above)
+     function qt(tt, pt) {
+       var ht, Lt, Rt, bt, Ut;
+       let et = null;
+       for (const At of pt) {
+         const tt = Gt(At);
+         null !== tt && (null === et || tt > et.at) && (et = {
+           key: At.key,
+           at: tt
+         })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14005-L14096` → after: `L271-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L271-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L271-L304) · [Before (L14005-L14096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14005-L14096)

```diff
-     async function iS(PP, JP, RP) {
-       const sP = {
-         fflateUrl: "https://unpkg.com/fflate@0.8.2",
-         includeAnchoringProperties: !0,
-         anchoringType: "plane",
-         planeAnchoringAlignment: "horizontal",
-         modelFileName: "model.usda",
-         precision: 5,
-         exportCamera: !1,
-         cameraSensorWidth: 35,
-         ...JP
-       };
-       "undefined" === typeof fflate && await fP.Tools.LoadScriptAsync(sP.fflateUrl);
-       const SP = {};
-       SP[sP.modelFileName] = null;
-       let GP = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
- ... (76 more removed lines; see GitHub link above)
+   },
+   45745: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => mt,
+       h: () => et,
+       i: () => Ot
+     });
+     var Lt = ht(64),
+       Rt = ht(45720);
+ 
+     function At(tt) {
+       let {
+         achRarities: pt
+       } = tt;
+       return new Map(Object.entries(pt).map((tt => {
+         let [pt, {
+ ... (18 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14098-L14165` → after: `L306-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L306-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L306-L309) · [Before (L14098-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14098-L14165)

```diff
-     var WS = RP(45614);
-     class mS {
-       static Export(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
-           RP = arguments.length > 2 ? arguments[2] : void 0;
-         if (!PP || 0 === PP.bones.length) throw new Error("Invalid or empty skeleton provided");
-         let AP = JP;
-         JP && 0 !== JP.length || (AP = PP.animations.map((PP => PP.name)));
-         let fP = null;
-         for (const wP of AP) {
-           const JP = PP.getAnimationRange(wP);
-           JP && (fP = fP ? new WS.e("animation-range", Math.min(fP.from, JP.from), Math.max(fP.to, JP.to)) : JP)
-         }
-         if (!fP && (PP.animations.length > 0 && (fP = PP.getAnimationRange(PP.animations[0].name)), !fP)) throw new Error("No animation range found in skeleton");
-         const sP = RP || 1 / (PP.animations[0]?.framePerSecond || 30),
-           SP = this._BuildBoneHierarchy(PP, AP);
- ... (52 more removed lines; see GitHub link above)
+     const kt = new class {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = tt, this.now = pt, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14167-L14173` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L311-L312) · [Before (L14167-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14167-L14173)

```diff
-       static _GetBoneOffset(PP) {
-         try {
-           if (!PP.getParent()) return PP.getRestMatrix().getTranslation();
-           return PP.getLocalMatrix().getTranslation()
-         } catch (JP) {
-           return AP.Cy.Zero()
-         }
+       get() {
+         return this.rarities
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14175-L14179` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L314-L316) · [Before (L14175-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14175-L14179)

```diff
-       static _ExportMotionData(PP, JP, RP, AP) {
-         let fP = "";
-         for (let sP = 0; sP < JP; sP++) {
-           const JP = [];
-           this._CollectFrameValues(PP, sP + RP, JP, AP), fP += JP.map((PP => PP.toFixed(6))).join(" ") + "\n"
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14183-L14196` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L319-L327) · [Before (L14183-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14183-L14196)

```diff
-       static _CollectFrameValues(PP, JP, RP, AP) {
-         for (const fP of PP)
-           if (!this._IsEndSite(fP)) {
-             if (fP.hasPositionChannels) {
-               const PP = this._GetPositionAtFrameIndex(fP.positionKeys, JP);
-               RP.push(PP.x, PP.y, PP.z)
-             }
-             if (fP.hasRotationChannels) {
-               const PP = this._GetRotationAtFrameIndex(fP.rotationKeys, JP),
-                 AP = this._QuaternionToEuler(PP);
-               RP.push(AP.z, AP.x, AP.y)
-             }
-             fP.children.length > 0 && this._CollectFrameValues(fP.children, JP, RP, AP)
-           }
+       load() {
+         const tt = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && tt - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = tt, this.fetchRarities().then((tt => {
+           this.mocked || this.set(At(tt))
+         }), (tt => {
+           console.error("Failed to load achievement rarities", tt)
+         })).finally((() => {
+           this.fetching = !1
+         })))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14198-L14200` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L329-L330) · [Before (L14198-L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14198-L14200)

```diff
-       static _GetPositionAtFrameIndex(PP, JP) {
-         if (0 === PP.length) return AP.Cy.Zero();
-         return PP[Math.max(0, Math.min(JP, PP.length - 1))].value.clone()
+       setMock(tt) {
+         this.mocked = !0, this.set(At(tt))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14202-L14204` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L332-L334) · [Before (L14202-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14202-L14204)

```diff
-       static _GetRotationAtFrameIndex(PP, JP) {
-         if (0 === PP.length) return AP.Quaternion.Identity();
-         return PP[Math.max(0, Math.min(JP, PP.length - 1))].value.clone()
+       set(tt) {
+         this.rarities = tt;
+         for (const pt of this.listeners) pt()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14206-L14212` → after: `L336-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L336-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L336-L386) · [Before (L14206-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14206-L14212)

```diff
-       static _QuaternionToEuler(PP) {
-         const JP = new AP.Matrix;
-         PP.toRotationMatrix(JP);
-         const RP = JP.m;
-         let sP, SP, GP;
-         const lP = Math.sqrt(RP[0] * RP[0] + RP[1] * RP[1]);
-         return lP > XR.e ? (sP = Math.atan2(RP[6], RP[10]), SP = Math.atan2(-RP[2], lP), GP = Math.atan2(RP[1], RP[0])) : (sP = Math.atan2(-RP[9], RP[5]), SP = Math.atan2(-RP[2], lP), GP = 0), new AP.Cy(fP.Tools.ToDegrees(sP), fP.Tools.ToDegrees(SP), fP.Tools.ToDegrees(GP))
+     }((async () => bt.d.makeSocialApiRequest("/social/get-achievement-rarity", await Ut.userContextManager.getCurrentUserContext())));
+ 
+     function mt() {
+       const [tt, pt] = (0, Lt.useState)((() => kt.get()));
+       return (0, Lt.useEffect)((() => (kt.load(), pt(kt.get()), kt.subscribe((() => {
+         pt(kt.get())
+       })))), []), tt
+     }
+     const Tt = (0, Lt.createContext)(null);
+ 
+     function Ot() {
+       const tt = (0, Lt.useContext)(Tt),
+         {
+           gameState: pt
+         } = (0, Gt.l)(["gameState"]),
+         {
+ ... (35 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14217` → after: `L391-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L391-L398) · [Before (L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14217)

```diff
-       return "string" === typeof PP?.name
+       let {
+         retiresAt: pt
+       } = tt;
+       return void 0 === pt ? null : Date.parse(pt)
+     }
+ 
+     function Ot(tt) {
+       return tt.hidesCountdown ? null : Tt(tt)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14223` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L402) · [Before (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14223)

```diff
-       Object.prototype.hasOwnProperty.call(PP.metadata, rS) || (PP.metadata[rS] = []), PP.metadata[rS].push(JP)
+       return (0, Rt.gb)(tt, pt) ? null : Ot(tt)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14226-L14228` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L405-L409) · [Before (L14226-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14226-L14228)

```diff
-     function NS(PP) {
-       return (JP, RP) => {
-         JP[XS] = PP
+     function ft(tt, pt) {
+       let ht = null;
+       for (const Lt of tt.tiers) {
+         const tt = null === Lt.unlockedAt ? rt(Lt.definition, pt) : null;
+         null !== tt && (null === ht || tt < ht) && (ht = tt)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14232-L14237` → after: `L414-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L414-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L414-L419) · [Before (L14232-L14237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14232-L14237)

```diff
-     function cS() {
-       return (PP, JP) => oS(JP, {
-         kind: "none",
-         prop: String(JP.name),
-         ignore: !0
-       })
+     function Kt(tt) {
+       const pt = Object.values(tt.achievements).map((tt => {
+         var pt;
+         return null !== (pt = Ot(tt)) && void 0 !== pt ? pt : Number.NaN
+       }));
+       return pt.length > 0 && !Number.isNaN(pt[0]) && pt.every((tt => tt === pt[0])) ? pt[0] : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14241-L14245` → after: `L423-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L423-L425) · [Before (L14241-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14241-L14245)

```diff
-       return (JP, RP) => oS(RP, {
-         kind: "attr",
-         prop: String(RP.name),
-         ...PP
-       })
+       if (void 0 === tt.retiresAt) return null;
+       const pt = void 0 === tt.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(tt.addedAt);
+       return Math.max(pt, Date.parse(tt.retiresAt) - kt)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14248-L14252` → after: `L428-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L428-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L428-L439) · [Before (L14248-L14252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14248-L14252)

```diff
-     function kS(PP) {
-       return (JP, RP) => oS(RP, {
-         kind: "elem",
-         prop: String(RP.name),
-         ...PP
+     function qt(tt, pt, ht, Lt) {
+       let {
+         definition: At,
+         unlockedAt: Ut
+       } = ht;
+       const Gt = null === Ut ? rt(At, Lt) : null,
+         et = null === Gt ? null : mt(Gt, Lt);
+       if (null !== et) return (0, bt.m)(tt, pt, et);
+       if (!(0, Rt.gb)(At, Lt)) return null;
+       const kt = it(At);
+       return null === kt ? tt("achievements:limitedTime") : tt("achievements:limitedTimeOn", {
+         date: (0, bt.g)(pt, kt)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14256-L14263` → after: `L443-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L443-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L443-L449) · [Before (L14256-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14256-L14263)

```diff
-     function qS(PP) {
-       const JP = "function" === typeof PP ? PP : PP?.constructor,
-         RP = JP?.[Symbol.metadata];
-       if (!RP) return [];
-       const AP = [];
-       let fP = RP;
-       for (; fP;) Object.prototype.hasOwnProperty.call(fP, rS) && AP.push(...fP[rS]), fP = Object.getPrototypeOf(fP);
-       return AP
+     function ot(tt, pt, ht) {
+       const Lt = Object.keys(pt.achievements).filter((tt => (0, Rt.gb)(pt.achievements[tt], ht))).map((ht => (0, Ut.j)(tt, pt, ht))).filter((tt => null !== tt.unlockedAt)),
+         bt = Object.keys(pt.counters).map((tt => ({
+           counter: tt,
+           ids: (0, Rt.M)(pt, tt)
+         })));
+       return (0, At.e)(Lt, bt)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14266-L14268` → after: `L452-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L452-L465) · [Before (L14266-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14266-L14268)

```diff
-     function eS(PP) {
-       const JP = PP?.constructor?.[XS];
-       return JP || void 0
+     function It(tt, pt) {
+       const ht = [],
+         Lt = [];
+       for (const Rt of tt.shown.sets) {
+         const bt = ot(tt, Rt, pt);
+         0 !== bt.length && ((0, At.C)(Rt, pt) ? ht.push(...bt) : Lt.push({
+           set: Rt,
+           badges: bt
+         }))
+       }
+       return ht.length > 0 ? [{
+         set: null,
+         badges: ht
+       }, ...Lt] : Lt
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14272` → after: `L469-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L469-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L469-L484) · [Before (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14272)

```diff
-       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(PP)
+       const [pt, ht] = (0, Lt.useState)(Date.now);
+       let At = Number.POSITIVE_INFINITY;
+       for (const Lt of tt)
+         for (const tt of Object.values(Lt.achievements)) {
+           const ht = (0, Rt.gb)(tt, pt) ? null : Tt(tt);
+           At = Math.min(At, null !== ht && void 0 !== ht ? ht : Number.POSITIVE_INFINITY)
+         }
+       return (0, Lt.useEffect)((() => {
+         if (At === Number.POSITIVE_INFINITY) return;
+         const tt = setTimeout((() => {
+           ht(Date.now())
+         }), Math.min(Gt, At - pt));
+         return () => {
+           clearTimeout(tt)
+         }
+       }), [pt, At]), pt
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14276-L14294` → after: `L510-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L510-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L510-L519) · [Before (L14276-L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14276-L14294)

```diff
-       if (OS(PP)) return PP;
-       const JP = (PP ?? "").trim();
-       if (!JP) return {
-         name: ""
-       };
-       const RP = JP.indexOf(":");
-       if (-1 === RP) return {
-         name: JP
-       };
-       if (-1 !== JP.indexOf(":", RP + 1)) return {
-         name: JP
-       };
-       const AP = JP.slice(0, RP),
-         fP = JP.slice(RP + 1);
-       return dS(AP) && dS(fP) ? {
-         ns: AP,
- ... (3 more removed lines; see GitHub link above)
+       let pt = kt.get(tt);
+       if (!pt) {
+         pt = new Map;
+         for (const ht of (0, Rt.$)(tt)) ht.ids.forEach(((tt, Lt) => {
+           pt.set(tt, {
+             index: Lt + 1,
+             count: ht.ids.length
+           })
+         }));
+         kt.set(tt, pt)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14299` → after: `L525-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L525-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L525-L527) · [Before (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14299)

```diff
-       return JP ? `${JP}:${PP}` : PP
+       var ht;
+       const Lt = null === (ht = pt.progress) || void 0 === ht ? void 0 : ht.counter;
+       return tt.scope === Rt.db && void 0 !== Lt && Rt.z.includes(Lt)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14312-L14313` → after: `L530-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L530-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L530-L540) · [Before (L14312-L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14312-L14313)

```diff
-     function MS(PP) {
-       const JP = PP?.eps ?? QS.eps;
+     function Ot(tt, pt, ht) {
+       var Ut, Gt, et, kt;
+       const Ot = pt.achievements[ht],
+         rt = (0, At.i)(pt.scope, ht),
+         ft = Object.hasOwn(tt.unlocks, rt) ? tt.unlocks[rt] : null,
+         Kt = null !== ft && !Object.hasOwn(tt.claims, rt),
+         it = null !== (Ut = null === (Gt = Ot.progress) || void 0 === Gt ? void 0 : Gt.target) && void 0 !== Ut ? Ut : 0,
+         qt = Ot.progress && (0, At.i)(pt.scope, Ot.progress.counter),
+         ot = qt && Object.hasOwn(tt.counters, qt) ? tt.counters[qt] : 0,
+         It = void 0 !== tt.otherPlayer,
+         Qt = !It && null === ft && void 0 !== Ot.progress && it > 1;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14315-L14322` → after: `L542-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L542-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L542-L563) · [Before (L14315-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14315-L14322)

```diff
-         eps: JP,
-         maxDecimalsCap: PP?.maxDecimalsCap ?? QS.maxDecimalsCap,
-         trimTrailingZeros: PP?.trimTrailingZeros ?? QS.trimTrailingZeros,
-         fixedDecimals: PP?.fixedDecimals,
-         allowScientific: PP?.allowScientific ?? QS.allowScientific,
-         snapNearZero: PP?.snapNearZero ?? QS.snapNearZero,
-         zeroThreshold: PP?.zeroThreshold ?? JP,
-         perAttributeEps: PP?.perAttributeEps
+         key: rt,
+         scope: pt.scope,
+         id: ht,
+         definition: Ot,
+         difficulty: (0, Rt.L)(Ot),
+         xp: (0, Rt.ab)(Ot),
+         unlockedAt: ft,
+         undated: It && null !== ft,
+         toClaim: Kt,
+         claimableHere: Kt && bt.g.isClaimableIn(rt, tt.rewardScopes),
+         reward: bt.g.getReward(rt),
+         progress: Qt ? {
+           value: Math.min(ot, it),
+           target: it
+         } : null,
+         tier: null !== (et = mt(pt).get(ht)) && void 0 !== et ? et : null,
+ ... (6 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14326` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L567-L570) · [Before (L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14326)

```diff
-     function US(PP) {
+     function rt(tt, pt, ht) {
+       var Rt, At;
+       const et = (0, Lt.g)();
+       for (const Lt of pt.achUnlocked) et[Lt] = 0;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14328-L14350` → after: `L572-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L572-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L572-L590) · [Before (L14328-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14328-L14350)

```diff
-         number: MS(PP?.number)
-       }
-     }
-     class tS {
-       constructor(PP) {
-         if (this.o = PP, this._o = PP.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
-       }
-       toString(PP) {
-         if (!Number.isFinite(PP)) throw new Error(`Cannot format non-finite number: ${PP}`);
-         const JP = this._o,
-           RP = this._clampInt(JP.maxDecimalsCap ?? 15, 0, 20),
-           AP = JP.trimTrailingZeros ?? !0,
-           fP = JP.snapNearZero ?? !0,
-           sP = JP.zeroThreshold ?? JP.eps,
-           SP = 1 / JP.eps;
-         let GP, lP = Math.round(PP * SP) / SP;
- ... (7 more removed lines; see GitHub link above)
+         hasRecord: !0,
+         releasedScopes: ht,
+         shown: (0, Ut.c)(bt.g, ht).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: et,
+         claims: et,
+         counters: (0, Lt.g)(),
+         xp: null !== (Rt = tt.achXp) && void 0 !== Rt ? Rt : 0,
+         level: (0, Gt.g)(null !== (At = tt.achXp) && void 0 !== At ? At : 0),
+         unclaimed: [],
+         claimable: [],
+         showcase: tt.achShowcase,
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, Lt.g)(),
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14354-L14363` → after: `L594-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L594-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L594-L596) · [Before (L14354-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14354-L14363)

```diff
-     function bS(PP) {
-       return PP instanceof Date
-     }
- 
-     function VS(PP) {
-       return "string" === typeof PP
-     }
- 
-     function ES(PP) {
-       return "string" === typeof PP || "number" === typeof PP || "boolean" === typeof PP || "bigint" === typeof PP || bS(PP)
+     function ft(tt, pt) {
+       var ht, Rt, At;
+       return null !== (ht = (0, Lt.b)(null !== (Rt = null === (At = tt.otherPlayer) || void 0 === At ? void 0 : At.secrets) && void 0 !== Rt ? Rt : {}, pt)) && void 0 !== ht ? ht : 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14367-L14590` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L600-L602) · [Before (L14367-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14367-L14590)

```diff
-       return "number" === typeof PP || "boolean" === typeof PP || "bigint" === typeof PP || bS(PP)
-     }
-     class PG {
-       constructor(PP, JP) {
-         this._ns = new Map, this._prefixCount = 0, this._builder = PP, this._format = US(JP), this._nFmt = new tS(this._format)
-       }
-       withNamespace() {
-         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
-         for (const AP of JP) this._assignNamespace(AP);
-         return this
-       }
-       serialize(PP, JP) {
-         if (!(JP = JP ?? eS(PP))) throw new Error("can not find name for given object");
-         const RP = KS(JP);
-         RP.ns && this._assignNamespace(RP.ns, "xmlns"), this._gatherNamespaces(PP, new WeakSet);
-         const AP = this._builder.ele(null, RP.name);
- ... (208 more removed lines; see GitHub link above)
+       const pt = new Map;
+       for (const {
+           definition: Lt
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14593-L14902` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L608) · [Before (L14593-L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14593-L14902)

```diff
-       _ensurePrefixDeclared(PP, JP) {
-         const RP = this._lookupPrefix(JP);
-         if (RP) return RP;
-         if (PP.closed) throw new Error(`can not declare namespace after start tag closed for <${PP.name}>`);
-         const AP = this._allocPrefix(PP);
-         return this._writeAttStr(`${JG.Xmlns}:${AP}`, JP), this._registerNamespace(PP, AP, JP), AP
-       }
-       _closeOpenTagIfNeeded(PP) {
-         PP.closed || (this._w.write(JG.CloseTag), PP.closed = !0)
-       }
-     }
-     AG.Context = class {
-       constructor(PP, JP) {
-         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = PP, this.depth = JP
-       }
-     };
- ... (294 more removed lines; see GitHub link above)
+       return [...pt]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14904-L15888` → after: `L610-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L610-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L610-L614) · [Before (L14904-L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L14904-L15888)

```diff
-     let YG = (() => {
-         let PP, JP, RP, AP, fP, sP = [NS({
-             ns: SG,
-             name: "model"
-           })],
-           SP = [],
-           GP = [],
-           lP = [],
-           wP = [],
-           IP = [],
-           gP = [],
-           jP = [];
-         JP = class {
-           constructor() {
-             this.unit = (0, aP.l)(this, GP, lG.millimeter), this.requiredextensions = ((0, aP.l)(this, lP), (0, aP.l)(this, wP, void 0)), this.recommendedextensions = ((0, aP.l)(this, IP), (0, aP.l)(this, gP, void 0)), this.metadata = (0, aP.l)(this, jP)
-           }
- ... (969 more removed lines; see GitHub link above)
+ 
+     function it(tt, pt) {
+       const ht = (0, At.k)(pt),
+         Lt = ht && tt.shown.getAchievementSet(ht.scope);
+       return Lt && Object.hasOwn(Lt.achievements, ht.name) ? Ot(tt, Lt, ht.name) : null
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L15890-L15896` → after: `L616-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L616-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L616-L618) · [Before (L15890-L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L15890-L15896)

```diff
-     class QG extends BG {
-       constructor(PP) {
-         super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wG.model), this._object.content = new FG
-       }
-       withComponent(PP, JP) {
-         return this._object.content.component.push(new kG(PP, JP)), this
-       }
+ 
+     function qt(tt, pt) {
+       return (0, et.f)(pt) || Object.hasOwn(tt.unlocks, pt)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L15898-L15939` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L620-L623) · [Before (L15898-L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L15898-L15939)

```diff
-     class CG extends BG {
-       constructor(PP) {
-         super(PP, wG.model)
-       }
-       withPostProcessHandlers(PP, JP) {
-         return this._vh = PP, this._th = JP, this
-       }
-       withData(PP) {
-         return this._object.content = this._buildMesh(PP), this
-       }
-       withMaterial(PP, JP) {
-         return this._object.pid = PP, this._object.pindex = JP, this
-       }
-       _buildMesh(PP) {
-         const JP = this._buildVertices(PP.positions),
-           RP = this._buildTriangle(PP.indices);
- ... (26 more removed lines; see GitHub link above)
+ 
+     function ot(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(pt.achievements).map((ht => Ot(tt, pt, ht))).filter((pt => qt(tt, pt.key) && (!(0, Rt.gb)(pt.definition, ht) || null !== pt.unlockedAt)))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L15941-L15951` → after: `L625-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L625-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L625-L637) · [Before (L15941-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L15941-L15951)

```diff
-     class MG {
-       constructor(PP) {
-         this._m = new qG(PP)
-       }
-       withColor(PP, JP) {
-         this._m.base = this._m.base ?? [];
-         let RP = this._m.base.find((JP => JP.name.toLowerCase() === PP.toLowerCase()));
-         return RP ? (RP.displaycolor = this._rgbaToHex(JP), this) : (RP = new eG(PP, this._rgbaToHex(JP)), this._m.base.push(RP), this)
-       }
-       build() {
-         return this._m
+ 
+     function It(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
+         Lt = 0,
+         bt = 0,
+         Ut = 0;
+       const Gt = [];
+       for (const et of (0, Rt.cb)(pt, ht)) {
+         const ht = (0, At.i)(pt.scope, et);
+         if (!qt(tt, ht)) continue;
+         Gt.push(et);
+         const kt = (0, Rt.ab)(pt.achievements[et]);
+         Ut += kt, Object.hasOwn(tt.unlocks, ht) && (Lt++, bt += Object.hasOwn(tt.claims, ht) ? kt : 0)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L15953-L15961` → after: `L639-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L639-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L639-L650) · [Before (L15953-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L15953-L15961)

```diff
-       _rgbaToHex(PP) {
-         const JP = PP => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(PP, 1 / 2.2)))),
-           RP = JP(PP.r).toString(16).padStart(2, "0").toUpperCase(),
-           AP = JP(PP.g).toString(16).padStart(2, "0").toUpperCase(),
-           fP = JP(PP.b).toString(16).padStart(2, "0").toUpperCase();
-         if ("number" === typeof PP.a) {
-           return `#${RP}${AP}${fP}${Math.round(Math.min(255,Math.max(0,255*PP.a))).toString(16).padStart(2,"0").toUpperCase()}`
-         }
-         return `#${RP}${AP}${fP}`
+       return Lt = Math.min(Gt.length, Lt + ft(tt, pt.scope)), {
+         scope: pt.scope,
+         unlocked: Lt,
+         total: Gt.length,
+         toClaim: tt.unclaimed.filter((tt => {
+           const ht = (0, At.k)(tt);
+           return (null === ht || void 0 === ht ? void 0 : ht.scope) === pt.scope && Gt.includes(ht.name)
+         })).length,
+         earnedXp: bt,
+         totalXp: Ut,
+         fraction: 0 === Gt.length ? 0 : Lt / Gt.length,
+         mastered: Gt.length > 0 && Lt === Gt.length
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L15964-L15993` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L653-L655) · [Before (L15964-L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L15964-L15993)

```diff
-     class UG {
-       constructor() {
-         this._model = new YG, this._objects = new Map
-       }
-       withMetaData(PP, JP, RP, AP) {
-         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new iG(PP, JP, RP, AP)), this
-       }
-       withMaterial(PP) {
-         return PP instanceof MG && (PP = PP.build()), PP && (this._model.resources = this._model.resources ?? new mG, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(PP)), this
-       }
-       withMesh(PP) {
-         return PP instanceof CG && (PP = PP.build()), this._model.resources = this._model.resources ?? new mG, this._model.resources.object.push(PP), this
-       }
-       withComponents(PP) {
-         return PP instanceof QG && (PP = PP.build()), this._model.resources = this._model.resources ?? new mG, this._model.resources.object.push(PP), this
-       }
- ... (14 more removed lines; see GitHub link above)
+ 
+     function Qt(tt) {
+       return null === tt.progress ? 0 : tt.progress.value / tt.progress.target
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L15995-L16018` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L657-L659) · [Before (L15995-L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L15995-L16018)

```diff
-     UG.KnownMetaSet = new Set(YG.KnownMeta.map((PP => PP.toLowerCase())));
-     class tG {
-       withContentType(PP) {
-         this._cts || (this._cts = new HG);
-         const JP = this._cts.items;
-         return JP.some((JP => JP.ext === PP.ext && JP.ct === PP.ct)) || JP.push(PP), this
-       }
-       withRelationship(PP) {
-         this._rs || (this._rs = new nG);
-         const JP = this._rs.items;
-         return JP.some((JP => JP.id === PP.id)) || JP.push(PP), this.withContentType(new ZG("rels", jG.Relationships)), this
-       }
-       withModel(PP) {
-         return PP instanceof UG && (PP = PP.build()), this._m = PP, this.withContentType(new ZG("model", jG.Model)), this
-       }
-       build() {
- ... (8 more removed lines; see GitHub link above)
+ 
+     function Yt(tt) {
+       return null === tt.unlockedAt && !tt.hidden && !(0, Rt.gb)(tt.definition) && null !== tt.progress && tt.progress.value > 0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L16020-L16059` → after: `L661-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L661-L663) · [Before (L16020-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L16020-L16059)

```diff
-     class bG {
-       constructor(PP) {
-         this._o = PP
-       }
-       get options() {
-         return this._o
-       }
-       async serializeAsync(PP) {
-         const JP = await this.ensureZipLibReadyAsync();
-         if (!JP) return;
-         const RP = JP.Zip,
-           AP = JP.ZipDeflate;
-         if (!RP || !AP) throw new Error("fflate Zip / ZipDeflate not available");
-         const fP = function(PP, JP, RP) {
-           const fP = new AP(JP, {
-             level: 6
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Bt(tt, pt) {
+       return Qt(pt) - Qt(tt) || tt.xp - pt.xp
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L16061-L16073` → after: `L665-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L665-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L665-L678) · [Before (L16061-L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L16061-L16073)

```diff
-     class VG {
-       static async SerializeToMemoryAsync(PP) {
-         const JP = new Array;
-         let RP = 0;
-         for (var AP = arguments.length, fP = new Array(AP > 1 ? AP - 1 : 0), sP = 1; sP < AP; sP++) fP[sP - 1] = arguments[sP];
-         if (await PP.serializeAsync((function(PP, AP, fP) {
-             JP.push(AP), RP += AP.length
-           }), ...fP), !RP) return;
-         const SP = new Uint8Array(RP);
-         let GP = 0;
-         for (const lP of JP) SP.set(lP, GP), GP += lP.length;
-         return SP
-       }
+     const Dt = [
+       [10, "X"],
+       [9, "IX"],
+       [5, "V"],
+       [4, "IV"],
+       [1, "I"]
+     ];
+ 
+     function Mt(tt) {
+       let pt = tt,
+         ht = "";
+       for (const [Lt, Rt] of Dt)
+         for (; pt >= Lt;) ht += Rt, pt -= Lt;
+       return ht
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L16075-L16091` → after: `L680-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L680-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L680-L692) · [Before (L16075-L16091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L16075-L16091)

```diff
-     class EG {}
-     EG.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class uG {
-       constructor() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = PP, this._to = JP, this._step = RP, this._i = PP
-       }
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const PP = this._i;
-         return this._i += this._step, PP
-       }
-       reset() {
-         return this._i = this._from, this
- ... (1 more removed lines; see GitHub link above)
+   },
+   40956: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt,
+       e: () => Lt,
+       f: () => Ut
+     });
+     const Lt = "Plugin|Achievements",
+       Rt = 8,
+       At = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function bt(tt) {
+       return "object" === typeof tt && null !== tt && !Array.isArray(tt)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L16093-L16192` → after: `L694-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L694-L696) · [Before (L16093-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L16093-L16192)

```diff
-     class Pl extends bG {
-       constructor() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         super({
-           ...Pl.DefaultOptions,
-           ...PP
-         })
-       }
-       toModel(PP) {
-         for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
-         RP = RP.filter((PP => PP instanceof wA.d || PP instanceof vP.d));
-         const fP = new uG,
-           sP = PP,
-           SP = new Map,
-           GP = this.options.exportInstances ? [] : null;
-         for (let lP = 0; lP < RP.length; lP++) {
- ... (84 more removed lines; see GitHub link above)
+ 
+     function Ut(tt) {
+       return bt(tt) && At.includes(tt.achKind) ? tt : (console.warn("Ignored a malformed achievements message"), null)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L16194-L16198` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/297.js#L698-L699) · [Before (L16194-L16198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/297.js#L16194-L16198)

```diff
-     Pl.DefaultOptions = {
-       unit: lG.meter,
-       exportInstances: !1
-     }, Pl._PositionKind = "position", Pl._R_BJS_TO_3MF = kP.d.RotationX(Math.PI / 2).multiply(kP.d.Scaling(1, -1, 1))
-   }
+   },
+   45809: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L4)

```diff
-   40988: (PP, JP, RP) => {
+   41063: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L6-L1905` → after: `L6-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L6-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L6-L35) · [Before (L6-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L6-L1905)

```diff
-       b: () => fP
-     });
-     var AP = RP(40997);
-     class fP {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     fP.Instances = [], fP.OnEnginesDisposedObservable = new AP.b, fP._LastCreatedScene = null, fP.UseFallbackTexture = !0, fP.FallbackTexture = ""
-   },
-   40984: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => AP
- ... (1884 more removed lines; see GitHub link above)
+       b: () => Qt,
+       e: () => It
+     });
+     var Lt = ht(3705),
+       Rt = ht(1760),
+       At = ht(64),
+       bt = ht(8831),
+       Ut = ht(3667),
+       Gt = ht(1516),
+       et = ht(2391),
+       kt = ht(2353),
+       mt = ht(1762),
+       Tt = ht(1418),
+       Ot = ht(41068),
+       rt = ht(1330),
+       ft = ht.n(rt),
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L1908` → after: `L141-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L141-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L141-L187) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L1908)

```diff
-     yP._V8PerformanceHack = new yP(.5, .5, .5, .5);
+     const Yt = (0, At.memo)((function(tt) {
+       let {
+         children: pt,
+         restedEffect: ht,
+         nk: Lt,
+         setChosenRestedEffect: Rt
+       } = tt;
+       return ht === Lt ? (0, ot.jsx)(mt.m, {
+         onClick: tt => {
+           tt.stopPropagation()
+         },
+         children: pt
+       }) : (0, ot.jsx)(mt.h, {
+         onClick: tt => {
+           Rt(ht), tt.stopPropagation()
+         },
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L1926-L1967` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L190) · [Before (L1926-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L1926-L1967)

```diff
-         this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, sP.e.MatrixTrackPrecisionChange && sP.e.MatrixTrackedMatrices.push(this), this._m = new sP.e.MatrixCurrentType(16), this.markAsUpdated()
-       }
-       isIdentity() {
-         if (this._isIdentityDirty) {
-           this._isIdentityDirty = !1;
-           const PP = this._m;
-           this._isIdentity = 1 === PP[0] && 0 === PP[1] && 0 === PP[2] && 0 === PP[3] && 0 === PP[4] && 1 === PP[5] && 0 === PP[6] && 0 === PP[7] && 0 === PP[8] && 0 === PP[9] && 1 === PP[10] && 0 === PP[11] && 0 === PP[12] && 0 === PP[13] && 0 === PP[14] && 1 === PP[15]
-         }
-         return this._isIdentity
-       }
-       isIdentityAs3x2() {
-         return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 != … [truncated]
-       }
-       determinant() {
-         if (!0 === this._isIdentity) return 1;
-         const PP = this._m,
- ... (26 more removed lines; see GitHub link above)
+         this.lostAtMs = null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L1969-L1999` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L192-L193) · [Before (L1969-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L1969-L1999)

```diff
-       toArray() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (!PP) return this._m;
-         const RP = this._m;
-         for (let AP = 0; AP < 16; AP++) PP[JP + AP] = RP[AP];
-         return this
-       }
-       sGP() {
-         return this._m
-       }
-       gg(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return zP.FromArrayToRef(PP, JP, this)
-       }
-       nAP() {
- ... (15 more removed lines; see GitHub link above)
+       update(tt, pt) {
+         return tt ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= pt, pt - this.lostAtMs >= 250)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2002-L2061` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L196) · [Before (L2002-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2002-L2061)

```diff
-         return zP.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
-       }
-       add(PP) {
-         const JP = new zP;
-         return this.addToRef(PP, JP), JP
-       }
-       addToRef(PP, JP) {
-         const RP = this._m,
-           AP = JP._m,
-           fP = PP.m;
-         for (let sP = 0; sP < 16; sP++) AP[sP] = RP[sP] + fP[sP];
-         return JP.markAsUpdated(), JP
-       }
-       addToSelf(PP) {
-         const JP = this._m,
-           RP = PP.m;
- ... (44 more removed lines; see GitHub link above)
+         this.lostAtMs = null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2063-L2224` → after: `L198-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L198-L201) · [Before (L2063-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2063-L2224)

```diff
-       invertToRef(PP) {
-         return !0 === this._isIdentity ? (zP.IdentityToRef(PP), PP) : ((0, lP.e)(this, PP.sGP()) ? PP.markAsUpdated() : PP.Wk(this), PP)
-       }
-       addAtIndex(PP, JP) {
-         return this._m[PP] += JP, this.markAsUpdated(), this
-       }
-       multiplyAtIndex(PP, JP) {
-         return this._m[PP] *= JP, this.markAsUpdated(), this
-       }
-       setTranslationFromFloats(PP, JP, RP) {
-         return this._m[12] = PP, this._m[13] = JP, this._m[14] = RP, this.markAsUpdated(), this
-       }
-       addTranslationFromFloats(PP, JP, RP) {
-         return this._m[12] += PP, this._m[13] += JP, this._m[14] += RP, this.markAsUpdated(), this
-       }
-       setTranslation(PP) {
- ... (146 more removed lines; see GitHub link above)
+     }
+     class jt {
+       constructor(tt, pt) {
+         this.press = tt, this.release = pt, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2226-L2227` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L203-L205) · [Before (L2226-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2226-L2227)

```diff
-       getClassName() {
-         return "Matrix"
+       update(tt, pt, ht, Lt) {
+         if (tt && null === this.downAtMs) return this.downAtMs = ht, this.latched = Lt, void(this.token = this.press(Lt));
+         null !== this.downAtMs && (this.latched ? tt && this.end() : !pt && ht - this.downAtMs >= 40 && this.end())
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2229-L2232` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L207-L208) · [Before (L2229-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2229-L2232)

```diff
-       getHashCode() {
-         let PP = IP(this._m[0]);
-         for (let JP = 1; JP < 16; JP++) PP = 397 * PP ^ IP(this._m[JP]);
-         return PP
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2234-L2235` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L210-L211) · [Before (L2234-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2234-L2235)

```diff
-       decomposeToTransformNode(PP) {
-         return PP.rotationQuaternion = PP.rotationQuaternion || new yP, this.decompose(PP.rg, PP.rotationQuaternion, PP.position)
+       unlatch() {
+         this.latched = !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2237-L2254` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L213-L214) · [Before (L2237-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2237-L2254)

```diff
-       decompose(PP, JP, RP, AP) {
-         let fP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         if (this._isIdentity) return RP && RP.BRP(0), PP && PP.BRP(1), JP && JP.nAP(0, 0, 0, 1), !0;
-         const sP = this._m;
-         if (RP && RP.nAP(sP[12], sP[13], sP[14]), (PP = PP || pP.Cy[0]).x = Math.sqrt(sP[0] * sP[0] + sP[1] * sP[1] + sP[2] * sP[2]), PP.y = Math.sqrt(sP[4] * sP[4] + sP[5] * sP[5] + sP[6] * sP[6]), PP.z = Math.sqrt(sP[8] * sP[8] + sP[9] * sP[9] + sP[10] * sP[10]), AP) {
-           const JP = (fP ? AP.absoluteScaling.x : AP.rg.x) < 0 ? -1 : 1,
-             RP = (fP ? AP.absoluteScaling.y : AP.rg.y) < 0 ? -1 : 1,
-             sP = (fP ? AP.absoluteScaling.z : AP.rg.z) < 0 ? -1 : 1;
-           PP.x *= JP, PP.y *= RP, PP.z *= sP
-         } else this.determinant() <= 0 && (PP.y *= -1);
-         if (0 === PP._x || 0 === PP._y || 0 === PP._z) return JP && JP.nAP(0, 0, 0, 1), !1;
-         if (JP) {
-           const RP = 1 / PP._x,
-             AP = 1 / PP._y,
-             fP = 1 / PP._z;
-           zP.FromValuesToRef(sP[0] * RP, sP[1] * RP, sP[2] * RP, 0, sP[4] * AP, sP[5] * AP, sP[6] * AP, 0, sP[8] * fP, sP[9] * fP, sP[10] * fP, 0, 0, 0, 0, 1, pP.Matrix[0]), yP.FromRotationMatrixToRef(pP.Matrix[0], JP)
- ... (2 more removed lines; see GitHub link above)
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2256-L2259` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L216-L218) · [Before (L2256-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2256-L2259)

```diff
-       getRow(PP) {
-         if (PP < 0 || PP > 3) return null;
-         const JP = 4 * PP;
-         return new vP(this._m[JP + 0], this._m[JP + 1], this._m[JP + 2], this._m[JP + 3])
+       end() {
+         const tt = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(tt)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2261-L2264` → after: `L220-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L220-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L220-L287) · [Before (L2261-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2261-L2264)

```diff
-       getRowToRef(PP, JP) {
-         if (PP >= 0 && PP <= 3) {
-           const RP = 4 * PP;
-           JP.x = this._m[RP + 0], JP.y = this._m[RP + 1], JP.z = this._m[RP + 2], JP.w = this._m[RP + 3]
+     }
+     const lt = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       Xt = tt => {
+         let pt = null;
+         const ht = new Mt.e,
+           Lt = () => {
+             pt && (((tt, pt, ht) => {
+               switch (ht.kind) {
+                 case "reload":
+                   return void pt.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void pt.specialActionUp(ht.action);
+                 case "customButton":
+ ... (52 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2266-L2416` → after: `L289-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L289-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L289-L305) · [Before (L2266-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2266-L2416)

```diff
-         return JP
-       }
-       setRow(PP, JP) {
-         return this.setRowFromFloats(PP, JP.x, JP.y, JP.z, JP.w)
-       }
-       transpose() {
-         const PP = new zP;
-         return zP.TransposeToRef(this, PP), PP
-       }
-       transposeToRef(PP) {
-         return zP.TransposeToRef(this, PP), PP
-       }
-       setRowFromFloats(PP, JP, RP, AP, fP) {
-         if (PP < 0 || PP > 3) return this;
-         const sP = 4 * PP;
-         return this._m[sP + 0] = JP, this._m[sP + 1] = RP, this._m[sP + 2] = AP, this._m[sP + 3] = fP, this.markAsUpdated(), this
- ... (135 more removed lines; see GitHub link above)
+       };
+     var st = ht(10769);
+     var dt = ht(45415),
+       Wt = ht(11360),
+       ut = ht(3981),
+       Pt = ht(10815),
+       gt = ht(11479);
+     var Ft = ht(45406),
+       nt = ht(11483),
+       vt = ht(45423),
+       Zt = ht(11461),
+       yt = ht(11363),
+       Nt = ht(11371),
+       wt = ht(11378);
+     class xt {
+       constructor(tt) {
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2418-L2421` → after: `L307-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L307-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L307-L311) · [Before (L2418-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2418-L2421)

```diff
-       static RotationZToRef(PP, JP) {
-         const RP = Math.sin(PP),
-           AP = Math.cos(PP);
-         return zP.FromValuesToRef(AP, RP, 0, 0, -RP, AP, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, JP), JP._updateIdentityStatus(1 === AP && 0 === RP), JP
+       update(tt, pt, ht, Lt, Rt) {
+         if (!Rt) return this.release(), tt.wasPressed(pt);
+         if (null !== this.zoomBodies) return tt.isHeld(pt) || this.endZoom(), !1;
+         const At = this.gesture.update(tt.wasPressed(pt), tt.isHeld(pt), ht, Lt);
+         return "hold" === At && tt.isHeld(pt) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === At
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2423-L2425` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L313-L314) · [Before (L2423-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2423-L2425)

```diff
-       static RotationAxis(PP, JP) {
-         const RP = new zP;
-         return zP.RotationAxisToRef(PP, JP, RP), RP
+       release() {
+         this.gesture.release(), this.endZoom()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2427-L2433` → after: `L316-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L316-L318) · [Before (L2427-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2427-L2433)

```diff
-       static RotationAxisToRef(PP, JP, RP) {
-         const AP = Math.sin(-JP),
-           fP = Math.cos(-JP),
-           sP = 1 - fP;
-         PP = PP.normalizeToRef(pP.Cy[0]);
-         const SP = RP._m;
-         return SP[0] = PP._x * PP._x * sP + fP, SP[1] = PP._x * PP._y * sP - PP._z * AP, SP[2] = PP._x * PP._z * sP + PP._y * AP, SP[3] = 0, SP[4] = PP._y * PP._x * sP + PP._z * AP, SP[5] = PP._y * PP._y * sP + fP, SP[6] = PP._y * PP._z * sP - PP._x * AP, SP[7] = 0, SP[8] = PP._z … [truncated]
+       endZoom() {
+         var tt;
+         null === (tt = this.zoomBodies) || void 0 === tt || tt.zoom(!1), this.zoomBodies = null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2435-L2443` → after: `L320-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L320-L329) · [Before (L2435-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2435-L2443)

```diff
-       static RotationAlignToRef(PP, JP, RP) {
-         let fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const sP = jP.Dot(JP, PP),
-           SP = RP._m;
-         if (sP < -1 + AP.e) SP[0] = -1, SP[1] = 0, SP[2] = 0, SP[3] = 0, SP[4] = 0, SP[5] = fP ? 1 : -1, SP[6] = 0, SP[7] = 0, SP[8] = 0, SP[9] = 0, SP[10] = fP ? -1 : 1, SP[11] = 0;
-         else {
-           const RP = jP.Cross(JP, PP),
-             AP = 1 / (1 + sP);
-           SP[0] = RP._x * RP._x * AP + sP, SP[1] = RP._y * RP._x * AP - RP._z, SP[2] = RP._z * RP._x * AP + RP._y, SP[3] = 0, SP[4] = RP._x * RP._y * AP + RP._z, SP[5] = RP._y * RP._y * AP + sP, SP[6] = RP._z * RP._y * AP - RP._x, SP[7] = 0, SP[8] = RP._x * RP._z * AP - RP._y, SP … [truncated]
+     }
+     var Ht = ht(11270),
+       Vt = ht(11327);
+     const ct = () => Ht.b[(0, Tt.i)().tapHoldTime].wheelMs,
+       zt = () => ((0, kt.b)(), (0, Vt.d)("controllerMenuKey")),
+       Et = (tt, pt, ht) => new jt((ht => {
+         const Lt = tt.bodies();
+         return {
+           bodies: Lt,
+           press: pt(Lt, ht)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2445-L2591` → after: `L331-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L331-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L331-L363) · [Before (L2445-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2445-L2591)

```diff
-         return SP[12] = 0, SP[13] = 0, SP[14] = 0, SP[15] = 1, RP.markAsUpdated(), RP
-       }
-       static RotationYawPitchRoll(PP, JP, RP) {
-         const AP = new zP;
-         return zP.RotationYawPitchRollToRef(PP, JP, RP, AP), AP
-       }
-       static RotationYawPitchRollToRef(PP, JP, RP, AP) {
-         return yP.RotationYawPitchRollToRef(PP, JP, RP, pP.Quaternion[0]), pP.Quaternion[0].toRotationMatrix(AP), AP
-       }
-       static Scaling(PP, JP, RP) {
-         const AP = new zP;
-         return zP.ScalingToRef(PP, JP, RP, AP), AP
-       }
-       static ScalingToRef(PP, JP, RP, AP) {
-         return zP.FromValuesToRef(PP, 0, 0, 0, 0, JP, 0, 0, 0, 0, RP, 0, 0, 0, 0, 1, AP), AP._updateIdentityStatus(1 === PP && 1 === JP && 1 === RP), AP
-       }
- ... (131 more removed lines; see GitHub link above)
+       }), (tt => {
+         let {
+           bodies: pt,
+           press: Lt
+         } = tt;
+         ht(pt, Lt)
+       })),
+       St = {
+         running: !1,
+         latchedAtMs: -1 / 0
+       },
+       Jt = tt => {
+         const pt = {
+           x: 0,
+           y: 0,
+           magnitude: 0,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2593-L2704` → after: `L365-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L365-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L365-L513) · [Before (L2593-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2593-L2704)

```diff
-           GP = 2 * RP / PP,
-           lP = 2 * RP / JP,
-           wP = (AP + RP) / (AP - RP),
-           IP = -2 * AP * RP / (AP - RP),
-           gP = Math.tan(sP);
-         return zP.FromValuesToRef(GP, 0, 0, 0, 0, lP, 0, gP, 0, 0, wP, 1, 0, 0, IP, 0, SP), fP && SP.multiplyToRef(LP, SP), SP._updateIdentityStatus(!1), SP
-       }
-       static PerspectiveFovLH(PP, JP, RP, AP, fP) {
-         let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         const GP = new zP;
-         return zP.PerspectiveFovLHToRef(PP, JP, RP, AP, GP, !0, fP, sP, SP), GP
-       }
-       static PerspectiveFovLHToRef(PP, JP, RP, AP, fP) {
-         let sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           SP = arguments.length > 6 ? arguments[6] : void 0,
- ... (96 more removed lines; see GitHub link above)
+           Jt = tt.look,
+           tp = new Mt.e,
+           pp = new Mt.e,
+           hp = Xt(tt),
+           Lp = Rt.m.subscribe(It.o, (pt => {
+             hp.pressPicked(tt.bodies(), pt)
+           })),
+           Rp = Et(tt, ((tt, pt) => tt.primaryFireDown(!pt)), ((tt, pt) => {
+             tt.primaryFireUp(pt)
+           })),
+           Ap = Et(tt, (tt => tt.altFireDown()), ((tt, pt) => {
+             tt.altFireUp(pt)
+           }));
+         let bp = !1,
+           Up = -1 / 0,
+           Gp = !1,
+ ... (133 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2706-L2708` → after: `L515-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L515-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L515-L546) · [Before (L2706-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2706-L2708)

```diff
-       static Reflection(PP) {
-         const JP = new zP;
-         return zP.ReflectionToRef(PP, JP), JP
+   },
+   45415: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => rt,
+       h: () => Kt,
+       k: () => Ot
+     });
+     var Lt = ht(1516),
+       Rt = ht(6026),
+       At = ht(11412),
+       bt = ht(41063),
+       Ut = ht(2141),
+       Gt = ht(1413),
+       et = ht(10826),
+       kt = ht(11316),
+       mt = ht(11428);
+ ... (16 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2710-L2718` → after: `L548-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L548-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L548-L563) · [Before (L2710-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2710-L2718)

```diff
-       static ReflectionToRef(PP, JP) {
-         PP.normalize();
-         const RP = PP.normal.x,
-           AP = PP.normal.y,
-           fP = PP.normal.z,
-           sP = -2 * RP,
-           SP = -2 * AP,
-           GP = -2 * fP;
-         return zP.FromValuesToRef(sP * RP + 1, SP * RP, GP * RP, 0, sP * AP, SP * AP + 1, GP * AP, 0, sP * fP, SP * fP, GP * fP + 1, 0, sP * PP.d, SP * PP.d, GP * PP.d, 1, JP), JP
+   },
+   45406: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       e: () => Gt,
+       g: () => Ut,
+       i: () => kt,
+       k: () => bt,
+       o: () => At,
+       r: () => et,
+       t: () => mt
+     });
+     var Lt = ht(10775);
+     class Rt {
+       constructor() {
+         this.fullTiltSinceMs = null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2720-L2721` → after: `L565-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L565-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L565-L571) · [Before (L2720-L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2720-L2721)

```diff
-       static FromXYZAxesToRef(PP, JP, RP, AP) {
-         return zP.FromValuesToRef(PP._x, PP._y, PP._z, 0, JP._x, JP._y, JP._z, 0, RP._x, RP._y, RP._z, 0, 0, 0, 0, 1, AP), AP
+       update(tt, pt, ht) {
+         const Rt = (0, Lt.l)(tt, pt.lookDeadzone);
+         if (Math.hypot(Rt.x, Rt.y) < .9 || Math.abs(Rt.x) < Math.abs(Rt.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = ht);
+         const At = (bt = pt.lookSensitivityX, Math.min(1, 100 / bt));
+         var bt;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (ht - this.fullTiltSinceMs - 250 * At) / (200 * At)))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2723-L2733` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L573-L574) · [Before (L2723-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2723-L2733)

```diff
-       static FromQuaternionToRef(PP, JP) {
-         const RP = PP._x * PP._x,
-           AP = PP._y * PP._y,
-           fP = PP._z * PP._z,
-           sP = PP._x * PP._y,
-           SP = PP._z * PP._w,
-           GP = PP._z * PP._x,
-           lP = PP._y * PP._w,
-           wP = PP._y * PP._z,
-           IP = PP._x * PP._w;
-         return JP._m[0] = 1 - 2 * (AP + fP), JP._m[1] = 2 * (sP + SP), JP._m[2] = 2 * (GP - lP), JP._m[3] = 0, JP._m[4] = 2 * (sP - SP), JP._m[5] = 1 - 2 * (fP + RP), JP._m[6] = 2 * (wP + IP), JP._m[7] = 0, JP._m[8] = 2 * (GP + lP), JP._m[9] = 2 * (wP - IP), JP._m[10] = 1 - 2 * ( … [truncated]
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2736-L2764` → after: `L577-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L577-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L577-L603) · [Before (L2736-L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2736-L2764)

```diff
-     zP._IdentityReadOnly = zP.Identity();
-     class pP {}
-     pP.Cy = (0, fP.e)(11, jP.Zero), pP.Matrix = (0, fP.e)(2, zP.Identity), pP.Quaternion = (0, fP.e)(3, yP.Zero);
-     class xP {}
-     xP.Vector2 = (0, fP.e)(3, gP.Zero), xP.Cy = (0, fP.e)(13, jP.Zero), xP.Vector4 = (0, fP.e)(3, vP.Zero), xP.Quaternion = (0, fP.e)(3, yP.Zero), xP.Matrix = (0, fP.e)(8, zP.Identity);
-     const LP = zP.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
-     let HP = !1;
- 
-     function ZP() {
-       HP || (HP = !0, Object.defineProperties(gP.prototype, {
-         dimension: {
-           value: [2]
-         },
-         rank: {
-           value: 1
-         }
- ... (13 more removed lines; see GitHub link above)
+     const At = (tt, pt, ht, Rt, At) => {
+         let bt = 1;
+         return "boost" === ht.lookCurve ? bt = tt.update(pt, ht, At) : tt.reset(),
+           function(tt, pt) {
+             let {
+               yawBoost: ht = 1,
+               aiming: Rt = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const At = (0, Lt.h)((0, Lt.l)(tt, pt.lookDeadzone), pt.lookCurve),
+               bt = 220 * Math.PI / 180,
+               Ut = Rt ? pt.aimLookSensitivity / 100 : 1,
+               Gt = pt.lookSensitivityX / 100 * Ut,
+               et = pt.lookSensitivityY / 100 * Ut;
+             return {
+               yawRadPerSec: At.x * bt * Gt * ht * (pt.invertLookX ? -1 : 1),
+               pitchRadPerSec: At.y * bt * .7 * et * (pt.invertLookY ? -1 : 1)
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2766-L2771` → after: `L605-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L605-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L605-L621) · [Before (L2766-L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2766-L2771)

```diff
-       }), Object.defineProperties(yP.prototype, {
-         dimension: {
-           value: [4]
-         },
-         rank: {
-           value: 1
+       },
+       Ut = (tt, pt) => pt ? {
+         move: tt.rightStick,
+         look: tt.leftStick
+       } : {
+         move: tt.leftStick,
+         look: tt.rightStick
+       },
+       Gt = (tt, pt) => {
+         const ht = (0, Lt.l)(tt, pt),
+           Rt = Math.min(1, Math.hypot(ht.x, ht.y));
+         return {
+           magnitude: Rt,
+           speed: Math.min(1, Rt / .8),
+           headingOffset: 0 === Rt ? 0 : Math.atan2(ht.x, -ht.y),
+           x: ht.x,
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2773-L2778` → after: `L623-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L623-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L623-L648) · [Before (L2773-L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2773-L2778)

```diff
-       }), Object.defineProperties(zP.prototype, {
-         dimension: {
-           value: [4, 4]
-         },
-         rank: {
-           value: 2
+       },
+       et = (tt, pt) => {
+         let {
+           sprintPressed: ht,
+           magnitude: Lt,
+           autoSprint: Rt,
+           nowMs: At
+         } = pt;
+         const bt = ht ? At : tt.latchedAtMs,
+           Ut = (tt => {
+             let {
+               running: pt,
+               magnitude: ht,
+               sprintPressed: Lt,
+               autoSprint: Rt
+             } = tt;
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2780-L2781` → after: `L650-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L650-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L650-L658) · [Before (L2780-L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2780-L2781)

```diff
-       }), (0, wP.f)("BABYLON.Vector2", gP), (0, wP.f)("BABYLON.Vector3", jP), (0, wP.f)("BABYLON.Vector4", vP), (0, wP.f)("BABYLON.Matrix", zP))
-     }
+       },
+       kt = (tt, pt, ht) => ht && tt.gyroAiming && "button" === tt.gyroActivation && tt.gyroButton !== pt ? tt.gyroButton : null,
+       mt = (tt, pt) => pt ? {
+         ...tt,
+         isHeld: ht => ht !== pt && tt.isHeld(ht),
+         wasPressed: ht => ht !== pt && tt.wasPressed(ht),
+         wasReleased: ht => ht !== pt && tt.wasReleased(ht),
+         value: ht => ht === pt ? 0 : tt.value(ht)
+       } : tt
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2783` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L660) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2783)

```diff
-   40997: (PP, JP, RP) => {
+   45423: (tt, pt, ht) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2785` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L662-L663) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2785)

```diff
-       b: () => SP
+       d: () => Rt,
+       h: () => Lt
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2787-L2801` → after: `L665-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L665-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L665-L688) · [Before (L2787-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2787-L2801)

```diff
-     const AP = "undefined" !== typeof WeakRef;
-     class fP {
-       constructor(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           RP = arguments.length > 2 ? arguments[2] : void 0,
-           AP = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(PP, JP, RP, AP)
-       }
-       initialize(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           RP = arguments.length > 2 ? arguments[2] : void 0,
-           AP = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = PP, this.skipNextObservers = JP, this.target = RP, this.currentTarget = AP, this
-       }
-     }
+     const Lt = tt => {
+       let {
+         mode: pt,
+         sneakHeld: ht,
+         sneakPressed: Lt,
+         sneakTogglePressed: Rt,
+         descending: At,
+         canCrouch: bt,
+         toggled: Ut
+       } = tt;
+       return bt ? At ? {
+         crouchHeld: ht,
+         toggled: !1
+       } : "hold" === pt ? {
+         crouchHeld: ht,
+         toggled: Rt ? !Ut : Ut
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2803-L2809` → after: `L690-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L690-L703) · [Before (L2803-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2803-L2809)

```diff
-       constructor(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = PP, this.mask = JP, this.scope = RP, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(PP)
+       constructor() {
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+       }
+       lostToPadScreen() {
+         this.regainPending = !0
+       }
+       filter(tt, pt) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = pt, this.graceEndsMs = pt + 500);
+         const ht = pt < this.graceEndsMs;
+         return ht && (tt.sneakPressed || tt.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, pt + 300))), tt.sneakHeld ? ht && tt.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
+           sneakHeld: tt.sneakHeld && !this.ignoringHeld,
+           sneakPressed: tt.sneakPressed && !this.ignoringHeld,
+           sneakTogglePressed: tt.sneakTogglePressed && !ht
+         }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2812-L2855` → after: `L706-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L706-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L706-L736) · [Before (L2812-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2812-L2855)

```diff
-     class SP {
-       static FromPromise(PP, JP) {
-         const RP = new SP;
-         return PP.then((PP => {
-           RP.notifyObservers(PP)
-         })).catch((PP => {
-           if (!JP) throw PP;
-           JP.notifyObservers(PP)
-         })), RP
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = JP, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new fP(0), PP && (this._onObserverAdded = PP)
- ... (28 more removed lines; see GitHub link above)
+   },
+   45391: (tt, pt, ht) => {
+     ht(11483)
+   },
+   45398: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => ot
+     });
+     var Lt = ht(26),
+       Rt = ht(11412),
+       At = ht(11415),
+       bt = ht(10799),
+       Ut = ht(10817),
+       Gt = ht(10804),
+       et = ht(45406),
+       kt = ht(45415),
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2857-L2900` → after: `L738-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L738-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L738-L761) · [Before (L2857-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2857-L2900)

```diff
-         return !1
-       }
-       _deferUnregister(PP) {
-         PP._willBeUnregistered || (this._numObserversMarkedAsDeleted++, PP.unregisterOnNextCall = !1, PP._willBeUnregistered = !0, setTimeout((() => {
-           this._remove(PP)
-         }), 0))
-       }
-       _remove(PP) {
-         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!PP) return !1;
-         const RP = this._observers.indexOf(PP);
-         return -1 !== RP && (JP && this._numObserversMarkedAsDeleted--, this._observers.splice(RP, 1), !0)
-       }
-       makeObserverTopPriority(PP) {
-         this._remove(PP, !1), this._observers.unshift(PP)
-       }
- ... (28 more removed lines; see GitHub link above)
+       }, {
+         isOpen: Ot.d,
+         openButton: () => (0, bt.e)("chat"),
+         aim: tt => {
+           Lt.m.bm(Ot.h, tt)
+         },
+         commit: tt => {
+           Lt.m.bm(Ot.n, tt)
+         },
+         close: () => {
+           Lt.m.bm(Ot.j)
+         },
+         keptOpenBy: [kt.e]
+       }, {
+         isOpen: rt.s,
+         openButton: () => (0, bt.e)("actionButton"),
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2902-L2915` → after: `L763-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L763-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/298.js#L763-L800) · [Before (L2902-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/298.js#L2902-L2915)

```diff
-         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
-       }
-       cleanLastNotifiedState() {
-         this._hasNotified = !1, this._lastNotifiedValue = void 0
-       }
-       clone() {
-         const PP = new SP;
-         return PP._observers = this._observers.slice(0), PP
-       }
-       hasSpecificMask() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
-         for (const JP of this._observers)
-           if (JP.mask & PP || JP.mask === PP) return !0;
-         return !1
+       }],
+       Kt = () => {
+         var tt;
+         return null !== (tt = ft.find((tt => tt.isOpen()))) && void 0 !== tt ? tt : null
+       },
+       it = tt => (0, bt.G)(tt.openButton()),
+       qt = (tt, pt) => !(0, Tt.P)(tt.frame.values, pt),
+       ot = () => {
+         let tt = null,
+           pt = !1,
+           ht = !1;
+         return Ut.d.register({
+           name: "wheel",
+           isActive: () => null !== Kt(),
+           peek: () => {
+             const tt = Kt();
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   41088: (PP, JP, RP) => {
+   44644: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       getBlockFaces: () => Tt,
+       getIngameIconUrl: () => ft,
+       getItemIconUrl: () => rt,
+       getItemTextureUrl: () => Ot,
+       getParticleTextureUrl: () => Kt
+     });
+     var Lt = ht(6360),
+       Rt = ht(41157),
+       At = ht(11923),
+       bt = ht(5546);
+     const Ut = new Set,
+       Gt = new Set;
+     let et = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L9` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/299.js#L77) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/299.js#L6-L9)

```diff
-       c: () => gP,
-       g: () => jP,
-       h: () => zP,
-       i: () => vP
+       c: () => Lt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11-L36` → after: `L79-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/299.js#L79-L235) · [Before (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/299.js#L11-L36)

```diff
-     var AP = RP(40981),
-       fP = RP(40976),
-       sP = RP(41003),
-       SP = RP(41014);
- 
-     function GP(PP) {
-       return Math.pow(PP, fP.j)
-     }
- 
-     function lP(PP) {
-       return PP <= .04045 ? .0773993808 * PP : Math.pow(.947867299 * (PP + .055), 2.4)
-     }
- 
-     function wP(PP) {
-       return Math.pow(PP, fP.h)
-     }
- ... (10 more removed lines; see GitHub link above)
+     const Lt = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (141 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/300.js#L4)

```diff
-   40988: (PP, JP, RP) => {
+   41232: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L70` → after: `L6-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L6-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/300.js#L6-L161) · [Before (L6-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/300.js#L6-L70)

```diff
-       b: () => fP
-     });
-     var AP = RP(40997);
-     class fP {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     fP.Instances = [], fP.OnEnginesDisposedObservable = new AP.b, fP._LastCreatedScene = null, fP.UseFallbackTexture = !0, fP.FallbackTexture = ""
-   },
-   42694: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => sP
- ... (49 more removed lines; see GitHub link above)
+       d: () => At,
+       e: () => Lt,
+       i: () => Rt
+     });
+     const Lt = 1 / 2.2,
+       Rt = 2.2;
+     Math.sqrt(5);
+     let At = .001
+   },
+   41267: (tt, pt, ht) => {
+     function Lt(tt) {
+       return parseInt(tt.toString().replace(/\W/g, ""))
+     }
+ 
+     function Rt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+ ... (140 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L73-L280` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/300.js#L164) · [Before (L73-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/300.js#L73-L280)

```diff
-   42702: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => AP
-     });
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
- ... (192 more removed lines; see GitHub link above)
+   41223: (tt, pt, ht) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L282-L290` → after: `L166-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L166-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/300.js#L166-L186) · [Before (L282-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/300.js#L282-L290)

```diff
-       AsyncLoop: () => AP.c,
-       RegisterTools: () => AP.d,
-       Tools: () => AP.e,
-       className: () => AP.g
-     });
-     var AP = RP(44651);
-     (0, AP.d)()
-   },
-   41014: (PP, JP, RP) => {
+       Matrix: () => Lt.c,
+       Quaternion: () => Lt.g,
+       RegisterMathVector: () => Lt.k,
+       TmpVectors: () => Lt.n,
+       Vector2: () => Lt.p,
+       ar: () => Lt.s,
+       Vector4: () => Lt.w
+     });
+     var Lt = ht(41225);
+     (0, Lt.k)()
+   },
+   41239: (tt, pt, ht) => {
+     function Lt(tt, pt) {
+       const ht = [];
+       for (let Lt = 0; Lt < tt; ++Lt) ht.push(pt());
+       return ht
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L293` → after: `L189-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L189-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/300.js#L189-L218) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/300.js#L293)

```diff
-       f: () => fP
+       f: () => Rt,
+       g: () => bt
+     });
+     const At = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function bt(tt, pt) {
+       const ht = At.map((ht => function(tt, pt, ht) {
+         const Lt = tt[pt];
+         if ("function" !== typeof Lt) return null;
+         const Rt = function() {
+           const Lt = tt.length,
+             At = Rt.previous.apply(tt, arguments);
+           return ht(pt, Lt), At
+         };
+         return Lt.next = Rt, Rt.previous = Lt, tt[pt] = Rt, () => {
+           const ht = Rt.previous;
+ ... (14 more added lines; see GitHub link above)
```
