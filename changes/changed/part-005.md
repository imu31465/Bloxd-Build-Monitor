# Changed — Bundle Modifications Report (Part 005 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `5 / 73` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 18. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L172-L186` → after: `L887-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L887-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/139.js#L887-L932) · [Before (L172-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/139.js#L172-L186)

```diff
-         const CX = LX.get(NX),
-           aX = XX?.root ?? GX;
-         if (CX !== aX && PX.set(aX, {
-             name: aX,
-             texture: CX,
-             kind: "frame"
-           }), XX) {
-           const RX = nX.get(XX.root);
-           dX[NX] = {
-             id: RX,
-             rotation: XX.rotation
-           }, hX.set(CX, RX), PX.set(GX, {
-             name: GX,
-             texture: CX,
-             kind: "rotation"
+       }), [SD, VC, oD.gameNameWithVariation, ol, OC]), (0, yC.useEffect)((() => {
+         null !== eD && tD(tC, eD.ownGame)
+       }), [eD, tC]);
+       const Ql = !SD && null === sD;
+ 
+       function rl(CC) {
+         (0, BD.g)(), GC((0, RC.e)(oD.gameNameWithVariation, CC))
+       }(0, yC.useEffect)((() => {
+         Ql && (0, NC.navigateToHomePage)()
+       }), [Ql]), (0, yC.useEffect)((() => {
+         if (!1 === VD.canCreateCustomLobbies) return;
+         let CC = !0;
+         return null !== VD.showWorldsInsteadOfCustomLobbies && !1 === VC && (gD(!0), sC.e.getFavouriteLobbies(OC).then((CC => {
+           pD(CC)
+         })), sC.e.getOpenCustomLobbies(OC, {
+           gameNameWithVariation: VD.showWorldsInsteadOfCustomLobbies ? "classic" : oD.gameNameWithVariation,
+ ... (30 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L188-L194` → after: `L934-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L934-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/139.js#L934-L1531) · [Before (L188-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/139.js#L188-L194)

```diff
-         } else hX.set(CX, NX + 1)
-       }
-       for (const GX of hX.keys()) PX.delete(GX);
-       for (const [GX, NX] of CX) {
-         const XX = hX.get(NX);
-         void 0 === XX || hX.has(GX) || (hX.set(GX, XX), PX.delete(GX))
-       }
+         });
+       return (0, MC.jsx)(MC.Fragment, {
+         children: (0, MC.jsxs)("article", {
+           className: QC()("GameInformation", {
+             GameInformationFadeIn: HD,
+             GameInformationReleaseCountdown: "releaseCountdown" === (null === (kC = VD.countdownInformation) || void 0 === kC ? void 0 : kC.type)
+           }),
+           children: [Xl && (0, MC.jsx)(EC.c, {
+             meta: Xl
+           }), (0, MC.jsxs)("div", {
+             className: "GameInformationInner",
+             children: [(0, MC.jsxs)("div", {
+               className: "GameInformationTop",
+               children: [(0, MC.jsxs)("div", {
+                 className: "GameInformationTopBackgroundContainer",
+                 children: [(0, MC.jsx)("div", {
+ ... (582 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L196-L203` → after: `L1533-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1533-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/139.js#L1533-L1583) · [Before (L196-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/139.js#L196-L203)

```diff
-         named: [...hX].sort(((XX, RX) => {
-           let [CX] = XX, [fX] = RX;
-           return CX < fX ? -1 : CX > fX ? 1 : 0
-         })).map((XX => {
-           let [RX, CX] = XX;
-           return {
-             name: RX,
-             id: CX
+         statusText: DC => CC(PC[DC]),
+         rowText: lC => {
+           const PC = (CC, lC) => (0, oC._)((0, aC.o)(DC.code, CC), 0, lC),
+             AC = (DC, lC) => null === lC ? DC : CC("studio:approvalWithMinDays", {
+               value: DC,
+               days: lC
+             });
+           switch (lC.kind) {
+             case "ownerAccountAge": {
+               const DC = lC.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+                 label: CC("studio:approvalAccountAgeLabel"),
+                 value: AC(CC(DC, {
+                   age: PC(DC, lC.accountAgeMs)
+                 }), lC.minAccountAgeDays)
+               }
+ ... (35 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L205-L207` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/139.js#L1585) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/139.js#L205-L207)

```diff
-         })),
-         aliases: [...PX.values()],
-         layers: dX
+         }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5-L19185` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L4-L12) · [Before (L5-L19185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L5-L19185)

```diff
-   7114: function(XX, RX, CX) {
-     var fX;
-     ! function() {
-       var aX, nX = 1e9,
-         AX = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         oX = !0,
-         iX = "[DecimalError] ",
-         LX = iX + "Invalid argument: ",
-         cX = iX + "Exponent out of range: ",
-         dX = Math.floor,
- ... (19165 more removed lines; see GitHub link above)
+   10135: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC,
+       e: () => PC
+     });
+     var oC = lC(2296);
+     const aC = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       PC = CC => "string" === typeof CC.icon && "" !== CC.icon && "string" === typeof CC.keycode && aC.test(CC.keycode),
+       AC = CC => "Space" === CC ? "_" : oC.i[CC]
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19187` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L14) · [Before (L19187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19187)

```diff
-   7041: (XX, RX, CX) => {
+   38638: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19189-L19190` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L16-L17) · [Before (L19189-L19190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19189-L19190)

```diff
-       b: () => hX,
-       f: () => dX
+       d: () => aC,
+       g: () => PC
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19192-L19200` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L19) · [Before (L19192-L19200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19192-L19200)

```diff
-     var fX = CX(6889);
- 
-     function aX(XX) {
-       return aX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
-         return typeof XX
-       } : function(XX) {
-         return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
-       }, aX(XX)
-     }
+     let oC = !1;
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19202-L19209` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L21) · [Before (L19202-L19209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19202-L19209)

```diff
-     function nX(XX, RX) {
-       var CX = Object.keys(XX);
-       if (Object.getOwnPropertySymbols) {
-         var fX = Object.getOwnPropertySymbols(XX);
-         RX && (fX = fX.filter((function(RX) {
-           return Object.getOwnPropertyDescriptor(XX, RX).enumerable
-         }))), CX.push.apply(CX, fX)
-       }
+     function aC() {
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19214-L19381` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L26) · [Before (L19214-L19381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19214-L19381)

```diff
-       for (var RX = 1; RX < arguments.length; RX++) {
-         var CX = null != arguments[RX] ? arguments[RX] : {};
-         RX % 2 ? nX(Object(CX), !0).forEach((function(RX) {
-           oX(XX, RX, CX[RX])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : nX(Object(CX)).forEach((function(RX) {
-           Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
-         }))
-       }
-       return XX
-     }
- 
-     function oX(XX, RX, CX) {
-       return (RX = function(XX) {
-         var RX = function(XX, RX) {
-           if ("object" != aX(XX) || !XX) return XX;
-           var CX = XX[Symbol.toPrimitive];
- ... (152 more removed lines; see GitHub link above)
+       return oC !== CC && (oC = CC, !0)
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19398` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L29) · [Before (L19398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19398)

```diff
-   6889: (XX, RX, CX) => {
+   42034: (CC, DC, lC) => {
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19402-L19413` → after: `L33-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L33-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L33-L70) · [Before (L19402-L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19402-L19413)

```diff
-     var fX = {
-       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
-       get: function(XX) {
-         return fX[XX]
-       },
-       set: function(XX, RX) {
-         if ("string" === typeof XX) fX[XX] = RX;
-         else {
-           var CX = Object.keys(XX);
-           CX && CX.length && CX.forEach((function(RX) {
-             fX[RX] = XX[RX]
-           }))
+     class oC {
+       constructor(CC) {
+         this.events = CC, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(CC, DC) {
+         if (null === CC) return this.recent.length = 0, void this.endEpisode(DC);
+         if (this.sampleSum += CC, this.sampleCount++, this.recent.push(CC), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, CC), this.episode.sum += CC, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const lC = function(CC) {
+           let DC = 0;
+           for (const lC of CC) DC += lC;
+           return DC / CC.length
+         }(this.recent);
+         this.minWindowAvg = null === this.minWindowAvg ? lC : Math.min(this.minWindowAvg, lC), null === this.episode && lC < 20 ? (this.episode = {
+           startedAtMs: DC - 5e3,
+           minFps: Math.min(...this.recent),
+           sum: 5 * lC,
+ ... (22 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19445-L19460` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L76) · [Before (L19445-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19445-L19460)

```diff
-       return fX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
-         return typeof XX
-       } : function(XX) {
-         return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
-       }, fX(XX)
-     }
- 
-     function aX(XX, RX) {
-       var CX = Object.keys(XX);
-       if (Object.getOwnPropertySymbols) {
-         var fX = Object.getOwnPropertySymbols(XX);
-         RX && (fX = fX.filter((function(RX) {
-           return Object.getOwnPropertyDescriptor(XX, RX).enumerable
-         }))), CX.push.apply(CX, fX)
-       }
-       return CX
+       return CC < 15 ? "<15" : CC < 30 ? "15-30" : CC < 50 ? "30-50" : "50+"
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19464-L19472` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L80) · [Before (L19464-L19472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19464-L19472)

```diff
-       for (var RX = 1; RX < arguments.length; RX++) {
-         var CX = null != arguments[RX] ? arguments[RX] : {};
-         RX % 2 ? aX(Object(CX), !0).forEach((function(RX) {
-           AX(XX, RX, CX[RX])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : aX(Object(CX)).forEach((function(RX) {
-           Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
-         }))
-       }
-       return XX
+       return Math.round(10 * CC) / 10
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19583` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L83) · [Before (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19583)

```diff
-   6327: (XX, RX, CX) => {
+   42021: (CC, DC, lC) => {
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19585-L19594` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L85) · [Before (L19585-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19585-L19594)

```diff
-       B: () => mX,
-       D: () => VX,
-       b: () => xX,
-       d: () => pX,
-       g: () => BX,
-       k: () => zX,
-       o: () => vX,
-       s: () => FX,
-       t: () => yX,
-       x: () => KX
+       e: () => aC
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19596-L19630` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L87) · [Before (L19596-L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19596-L19630)

```diff
-     var fX = CX(6110),
-       aX = CX.n(fX),
-       nX = CX(6317),
-       AX = CX.n(nX),
-       oX = CX(6087),
-       iX = CX.n(oX),
-       LX = CX(6168),
-       cX = CX.n(LX),
-       dX = CX(5999),
-       hX = CX.n(dX),
-       PX = CX(58),
-       GX = CX(6332),
-       NX = CX(6082),
-       eX = CX(6346),
-       bX = CX(6348),
-       QX = ["children"],
- ... (19 more removed lines; see GitHub link above)
+     var oC = lC(1464);
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19633-L19759` → after: `L90-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L90-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L90-L95) · [Before (L19633-L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19633-L19759)

```diff
-       return jX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
-         return typeof XX
-       } : function(XX) {
-         return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
-       }, jX(XX)
-     }
-     var SX = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
- ... (111 more removed lines; see GitHub link above)
+       if ("error" === CC.type) {
+         const {
+           error: DC,
+           filename: lC
+         } = CC;
+         return DC instanceof Error && (lC.startsWith(window.location.origin) || lC.startsWith("wasm://"))
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19761-L19768` → after: `L97-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L97-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L97-L103) · [Before (L19761-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19761-L19768)

```diff
-   },
-   6346: (XX, RX, CX) => {
-     function fX(XX, RX) {
-       for (var CX in XX)
-         if ({}.hasOwnProperty.call(XX, CX) && (!{}.hasOwnProperty.call(RX, CX) || XX[CX] !== RX[CX])) return !1;
-       for (var fX in RX)
-         if ({}.hasOwnProperty.call(RX, fX) && !{}.hasOwnProperty.call(XX, fX)) return !1;
-       return !0
+       const DC = CC.reason;
+       if (DC instanceof Error) {
+         var lC;
+         const CC = `${DC.name}: ${DC.message}`;
+         return !(0, oC.n)(null !== (lC = DC.stack) && void 0 !== lC ? lC : "") && !(0, oC.h)(CC) && !(0, oC.k)(CC)
+       }
+       return "string" === typeof DC && !(0, oC.h)(DC)
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19774` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L106) · [Before (L19774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19774)

```diff
-   7122: (XX, RX, CX) => {
+   42023: (CC, DC, lC) => {
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19776` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L108) · [Before (L19776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19776)

```diff
-       c: () => cX
+       b: () => SC
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19778-L19796` → after: `L110-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L110-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L110-L147) · [Before (L19778-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19778-L19796)

```diff
-     var fX = CX(6957),
-       aX = CX(7043),
-       nX = CX(6327);
- 
-     function AX(XX) {
-       return AX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
-         return typeof XX
-       } : function(XX) {
-         return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
-       }, AX(XX)
-     }
- 
-     function oX(XX, RX) {
-       var CX = Object.keys(XX);
-       if (Object.getOwnPropertySymbols) {
-         var fX = Object.getOwnPropertySymbols(XX);
- ... (3 more removed lines; see GitHub link above)
+     var oC = lC(22),
+       aC = lC(2238),
+       PC = lC(38638),
+       AC = lC(29),
+       KC = lC(1885),
+       LC = lC(41740),
+       vC = lC(10135),
+       bC = lC(2004),
+       cC = lC(2282),
+       hC = lC(46),
+       kC = lC(41995),
+       QC = lC(2291),
+       rC = lC(7730);
+     const yC = [...Object.values(QC.f).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
+       iC = [
+         [1, "Mouse1"],
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19798-L19807` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L149-L154) · [Before (L19798-L19807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19798-L19807)

```diff
-       return CX
-     }
- 
-     function iX(XX) {
-       for (var RX = 1; RX < arguments.length; RX++) {
-         var CX = null != arguments[RX] ? arguments[RX] : {};
-         RX % 2 ? oX(Object(CX), !0).forEach((function(RX) {
-           LX(XX, RX, CX[RX])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : oX(Object(CX)).forEach((function(RX) {
-           Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
+       onKey(CC) {
+         return xC(this.keyListeners, CC)
+       }
+       onUnboundKey(CC) {
+         return this.onKey(((DC, lC, oC, aC, PC, AC) => {
+           lC && aC && !oC && CC(DC, AC)
```

#### 20. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19810-L19821` → after: `L157-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L157-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L157-L255) · [Before (L19810-L19821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19810-L19821)

```diff
-       return XX
-     }
- 
-     function LX(XX, RX, CX) {
-       return (RX = function(XX) {
-         var RX = function(XX, RX) {
-           if ("object" != AX(XX) || !XX) return XX;
-           var CX = XX[Symbol.toPrimitive];
-           if (void 0 !== CX) {
-             var fX = CX.call(XX, RX || "default");
-             if ("object" != AX(fX)) return fX;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
+       onActions(CC) {
+         return xC(this.actionsListeners, CC)
+       }
+       onPointerLock(CC) {
+         return xC(this.pointerLockListeners, CC)
+       }
+       getActionBits() {
+         return this.actionBits
+       }
+       listen(CC, DC) {
+         this.typing = this.source.isTyping(DC.activeElement), this.pointerLocked = null !== DC.pointerLockElement;
+         const lC = {
+           capture: !0,
+           passive: !0
+         };
+         CC.addEventListener("keydown", (CC => {
+ ... (83 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19848-L19851` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L258-L259) · [Before (L19848-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19848-L19851)

```diff
-             type: LX.props.iconType || CX.props.legendType,
-             value: XX.name,
-             color: XX.fill,
-             payload: XX
+             bound: lC,
+             actionBits: oC
```

#### 22. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19853-L19936` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L261) · [Before (L19853-L19936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19853-L19936)

```diff
-         })))
-       }), []) : (CX || []).map((function(XX) {
-         var RX = XX.item,
-           CX = RX.type.defaultProps,
-           fX = void 0 !== CX ? iX(iX({}, CX), RX.props) : {},
-           nX = fX.dataKey,
-           AX = fX.name,
-           oX = fX.legendType;
-         return {
-           inactive: fX.hide,
-           dataKey: nX,
-           type: hX.iconType || oX || "square",
-           color: (0, aX.M)(RX),
-           value: AX || nX,
-           payload: fX
-         }
- ... (68 more removed lines; see GitHub link above)
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
```

#### 23. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19938-L19982` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L263-L264) · [Before (L19938-L19982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19938-L19982)

```diff
-   },
-   6339: (XX, RX) => {
-     var CX, fX = Symbol.for("react.element"),
-       aX = Symbol.for("react.portal"),
-       nX = Symbol.for("react.fragment"),
-       AX = Symbol.for("react.strict_mode"),
-       oX = Symbol.for("react.profiler"),
-       iX = Symbol.for("react.provider"),
-       LX = Symbol.for("react.context"),
-       cX = Symbol.for("react.server_context"),
-       dX = Symbol.for("react.forward_ref"),
-       hX = Symbol.for("react.suspense"),
-       PX = Symbol.for("react.suspense_list"),
-       GX = Symbol.for("react.memo"),
-       NX = Symbol.for("react.lazy"),
-       eX = Symbol.for("react.offscreen");
- ... (29 more removed lines; see GitHub link above)
+       setTyping(CC) {
+         CC && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = CC
```

#### 24. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19984-L20044` → after: `L266-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L266-L269) · [Before (L19984-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L19984-L20044)

```diff
-     }
-     CX = Symbol.for("react.module.reference"), RX.isFragment = function(XX) {
-       return bX(XX) === nX
-     }
-   },
-   6332: (XX, RX, CX) => {
-     XX.exports = CX(6339)
-   },
-   5985: (XX, RX, CX) => {
-     function fX(XX) {
-       var RX, CX, aX = "";
-       if ("string" == typeof XX || "number" == typeof XX) aX += XX;
-       else if ("object" == typeof XX)
-         if (Array.isArray(XX)) {
-           var nX = XX.length;
-           for (RX = 0; RX < nX; RX++) XX[RX] && (CX = fX(XX[RX])) && (aX && (aX += " "), aX += CX)
- ... (45 more removed lines; see GitHub link above)
+       emit(CC, DC, lC, oC, aC) {
+         const PC = rC.d[CC],
+           AC = this.source.now();
+         for (const KC of this.keyListeners) KC(PC, DC, lC, oC, aC, AC)
```

#### 25. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20072-L20075` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L274-L275) · [Before (L20072-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20072-L20075)

```diff
-       var RX = XX.copy;
-       return XX.padding = XX.paddingOuter, delete XX.paddingInner, delete XX.paddingOuter, XX.copy = function() {
-         return AX(RX())
-       }, XX
+       var DC;
+       return null !== (DC = CC.composedPath()[0]) && void 0 !== DC ? DC : CC.target
```

#### 26. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20084-L20091` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L279-L280) · [Before (L20084-L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20084-L20091)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(XX);
-           break;
-         default:
-           this.range(RX).domain(XX)
+       return CC.push(DC), () => {
+         const lC = CC.indexOf(DC); - 1 !== lC && CC.splice(lC, 1)
```

#### 27. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20096-L20106` → after: `L287-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L287-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L287-L306) · [Before (L20096-L20106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20096-L20106)

```diff
-     function aX(XX, RX) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof XX ? this.interpolator(XX) : this.range(XX);
-           break;
-         default:
-           this.domain(XX), "function" === typeof RX ? this.interpolator(RX) : this.range(RX)
-       }
-       return this
+     function jC() {
+       var CC;
+       return (null !== (CC = aC.d.get("customButtons")) && void 0 !== CC ? CC : []).filter(vC.e).map((CC => CC.keycode))
+     }
+ 
+     function SC() {
+       return null === uC && "0" !== String(hC.i.getItem(nC)) && (uC = new RC({
+         isInPlay: () => "inGame" === oC.e.get("gameState") && !(0, KC.p)() && !(0, PC.d)(),
+         isTyping: bC.isTextEntry,
+         getBindings: () => ({
+           ...cC.x,
+           customButtons: jC(),
+           pageKeys: (0, LC.e)()
+         }),
+         ignoredActions: wC,
+         onBindingsChanged: CC => {
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20113` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L309) · [Before (L20113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20113)

```diff
-   7059: (XX, RX, CX) => {
+   41740: (CC, DC, lC) => {
```

#### 29. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20116` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L313) · [Before (L20116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20116)

```diff
-       h: () => LX
+       f: () => LC
```

#### 30. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20118-L20153` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L315-L316) · [Before (L20118-L20153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20118-L20153)

```diff
-     class fX extends Map {
-       constructor(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oX;
-         if (super(), Object.defineProperties(this, {
-             _intern: {
-               value: new Map
-             },
-             _key: {
-               value: RX
-             }
-           }), null != XX)
-           for (const [CX, fX] of XX) this.set(CX, fX)
-       }
-       get(XX) {
-         return super.get(aX(this, XX))
-       }
- ... (20 more removed lines; see GitHub link above)
+     const oC = new Map,
+       aC = [];
```

#### 31. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20155-L20170` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L318-L319) · [Before (L20155-L20170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20155-L20170)

```diff
-     function nX(XX, RX) {
-       let {
-         _intern: CX,
-         _key: fX
-       } = XX;
-       const aX = fX(RX);
-       return CX.has(aX) ? CX.get(aX) : (CX.set(aX, RX), RX)
-     }
- 
-     function AX(XX, RX) {
-       let {
-         _intern: CX,
-         _key: fX
-       } = XX;
-       const aX = fX(RX);
-       return CX.has(aX) && (RX = CX.get(aX), CX.delete(aX)), RX
+     function PC() {
+       for (const CC of aC) CC()
```

#### 32. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20174` → after: `L323-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L323-L327) · [Before (L20174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20174)

```diff
-       return null !== XX && "object" === typeof XX ? XX.valueOf() : XX
+       var DC;
+       return oC.set(CC, (null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : 0) + 1), PC(), () => {
+         const DC = oC.get(CC) - 1;
+         0 === DC ? oC.delete(CC) : oC.set(CC, DC), PC()
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20180-L20183` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L331-L332) · [Before (L20180-L20183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20180-L20183)

```diff
-       var XX = new fX,
-         RX = [],
-         CX = [],
-         aX = LX;
+       return [...oC.keys()]
+     }
```

#### 34. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20185-L20204` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L334-L335) · [Before (L20185-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20185-L20204)

```diff
-       function nX(fX) {
-         let nX = XX.get(fX);
-         if (void 0 === nX) {
-           if (aX !== LX) return aX;
-           XX.set(fX, nX = RX.push(fX) - 1)
-         }
-         return CX[nX % CX.length]
-       }
-       return nX.domain = function(CX) {
-         if (!arguments.length) return RX.slice();
-         RX = [], XX = new fX;
-         for (const fX of CX) XX.has(fX) || XX.set(fX, RX.push(fX) - 1);
-         return nX
-       }, nX.range = function(XX) {
-         return arguments.length ? (CX = Array.from(XX), nX) : CX.slice()
-       }, nX.unknown = function(XX) {
- ... (4 more removed lines; see GitHub link above)
+     function LC(CC) {
+       aC.push(CC)
```

#### 35. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20207` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L338) · [Before (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20207)

```diff
-   7131: (XX, RX, CX) => {
+   7713: (CC, DC, lC) => {
```

#### 36. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20209` → after: `L340-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L340-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L340-L345) · [Before (L20209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20209)

```diff
-       c: () => fX
+       d: () => oC,
+       f: () => PC,
+       g: () => aC,
+       k: () => AC,
+       l: () => LC,
+       p: () => KC
```

#### 37. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20211` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L347-L350) · [Before (L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20211)

```diff
-     Array.prototype.slice;
+     const oC = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       aC = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       PC = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       AC = 3;
```

#### 38. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20214` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L353) · [Before (L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20214)

```diff
-       return "object" === typeof XX && "length" in XX ? XX : Array.from(XX)
+       return void 0 === CC ? -1 : aC.indexOf(CC)
```

#### 39. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20216-L20221` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L355-L357) · [Before (L20216-L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20216-L20221)

```diff
-   },
-   7011: (XX, RX, CX) => {
-     function fX(XX) {
-       return function() {
-         return XX
-       }
+ 
+     function LC(CC, DC) {
+       return KC(DC) > KC(CC) ? DC : CC
```

#### 40. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20227` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L360) · [Before (L20227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20227)

```diff
-   7013: (XX, RX, CX) => {
+   7730: (CC, DC, lC) => {
```

#### 41. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20229` → after: `L362-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L362-L365) · [Before (L20229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20229)

```diff
-       d: () => LX
+       d: () => oC,
+       f: () => PC,
+       h: () => KC,
+       j: () => vC
```

#### 42. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20231-L20234` → after: `L367-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L367-L374) · [Before (L20231-L20234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20231-L20234)

```diff
-     const fX = Math.PI,
-       aX = 2 * fX,
-       nX = 1e-6,
-       AX = aX - nX;
+     const oC = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((CC => `Key${CC}`)), ...Array.from({
+         length: 10
+       }, ((CC, DC) => `Digit${DC}`)), ...Array.from({
+         length: 12
+       }, ((CC, DC) => `F${DC+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((CC, DC) => `Numpad${DC}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       aC = new Map(oC.map(((CC, DC) => [CC, DC])));
```

#### 43. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20237-L20308` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L377-L378) · [Before (L20237-L20308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20237-L20308)

```diff
-       this._ += XX[0];
-       for (let RX = 1, CX = XX.length; RX < CX; ++RX) this._ += arguments[RX] + XX[RX]
-     }
-     class iX {
-       constructor(XX) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == XX ? oX : function(XX) {
-           let RX = Math.floor(XX);
-           if (!(RX >= 0)) throw new Error(`invalid digits: ${XX}`);
-           if (RX > 15) return oX;
-           const CX = 10 ** RX;
-           return function(XX) {
-             this._ += XX[0];
-             for (let RX = 1, fX = XX.length; RX < fX; ++RX) this._ += Math.round(arguments[RX] * CX) / CX + XX[RX]
-           }
-         }(XX)
-       }
- ... (56 more removed lines; see GitHub link above)
+       var DC;
+       return null !== (DC = aC.get(CC)) && void 0 !== DC ? DC : 0
```

#### 44. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20312-L20322` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L383) · [Before (L20312-L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20312-L20322)

```diff
-       let RX = 3;
-       return XX.digits = function(CX) {
-         if (!arguments.length) return RX;
-         if (null == CX) RX = null;
-         else {
-           const XX = Math.floor(CX);
-           if (!(XX >= 0)) throw new RangeError(`invalid digits: ${CX}`);
-           RX = XX
-         }
-         return XX
-       }, () => new iX(RX)
+       return /^Key[A-Z]$/.test(CC) ? "letter" : /^(Digit|Numpad)\d$/.test(CC) ? "digit" : AC.has(CC) ? "symbol" : null
```

#### 45. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20324-L20331` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L385) · [Before (L20324-L20331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20324-L20331)

```diff
-     iX.prototype
-   },
-   6868: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => nX
-     });
-     var fX = !0,
-       aX = "Invariant failed";
+     const LC = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 46. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20333-L20339` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/140.js#L387-L388) · [Before (L20333-L20339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/140.js#L20333-L20339)

```diff
-     function nX(XX, RX) {
-       if (!XX) {
-         if (fX) throw new Error(aX);
-         var CX = "function" === typeof RX ? RX() : RX,
-           nX = CX ? "".concat(aX, ": ").concat(CX) : aX;
-         throw new Error(nX)
-       }
+     function vC(CC) {
+       return 1 << LC.indexOf(CC)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L3)

```diff
- export const ids = [141];
+ export const ids = [141, 142];
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L5-L30)

```diff
-   7367: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       Graph: () => qX,
-       debug: () => VC,
-       default: () => UC,
-       graphlib: () => nX,
-       layout: () => PC,
-       util: () => MC,
-       version: () => nR
-     });
-     var fX = Object.defineProperty,
-       aX = (XX, RX, CX) => ((XX, RX, CX) => RX in XX ? fX(XX, RX, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: CX
- ... (10 more removed lines; see GitHub link above)
+   7759: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L32-L300` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L8) · [Before (L32-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L32-L300)

```diff
-     var AX = Object.defineProperty,
-       oX = (XX, RX) => {
-         for (var CX in RX) AX(XX, CX, {
-           get: RX[CX],
-           enumerable: !0
-         })
-       },
-       iX = class {
-         constructor(XX) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (253 more removed lines; see GitHub link above)
+     var oC = lC(1431);
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L303-L312` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L11-L24) · [Before (L303-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L303-L312)

```diff
-       let RX = new iX(XX.options);
-       return void 0 !== XX.value && RX.setGraph(XX.value), XX.nodes.forEach((XX => {
-         RX.setNode(XX.v, XX.value), XX.parent && RX.setParent(XX.v, XX.parent)
-       })), XX.edges.forEach((XX => {
-         RX.setEdge({
-           v: XX.v,
-           w: XX.w,
-           name: XX.name
-         }, XX.value)
-       })), RX
+       let {
+         href: DC,
+         children: lC
+       } = CC;
+       return (0, oC.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: DC,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [lC, " ", (0, oC.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L314-L333` → after: `L26-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L26-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L26-L33) · [Before (L314-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L314-L333)

```diff
-     oX({}, {
-       read: () => eX,
-       write: () => PX
-     });
-     var bX = {};
-     oX(bX, {
-       CycleException: () => VX,
-       bellmanFord: () => TX,
-       components: () => uX,
-       dijkstra: () => zX,
-       dijkstraAll: () => WX,
-       findCycles: () => JX,
-       floydWarshall: () => BX,
-       isAcyclic: () => UX,
-       postorder: () => kX,
-       preorder: () => mX,
- ... (4 more removed lines; see GitHub link above)
+   },
+   7750: (CC, DC, lC) => {
+     lC.d(DC, {
+       WorldCodeAiChatGptNotice: () => bC,
+       WorldCodeAiDeepSeekNotice: () => vC,
+       b: () => AC,
+       e: () => LC,
+       h: () => KC
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L335-L377` → after: `L35-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L35-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L35-L50) · [Before (L335-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L335-L377)

```diff
-     var QX = () => 1;
- 
-     function TX(XX, RX, CX, fX) {
-       return function(XX, RX, CX, fX) {
-         let aX, nX = {},
-           AX = 0,
-           oX = XX.nodes(),
-           iX = function(XX) {
-             let RX = nX[XX.v],
-               fX = nX[XX.w];
-             if (!RX || !fX) return;
-             let AX = CX(XX);
-             RX.distance + AX < fX.distance && (nX[XX.w] = {
-               distance: RX.distance + AX,
-               predecessor: XX.v
-             }, aX = !0)
- ... (27 more removed lines; see GitHub link above)
+     var oC = lC(1312),
+       aC = lC(7759),
+       PC = lC(1431);
+     const AC = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       KC = "https://openai.com/policies/terms-of-use/",
+       LC = "https://openai.com/policies/privacy-policy/";
+ 
+     function vC() {
+       const {
+         t: CC
+       } = (0, oC.E)();
+       return (0, PC.jsxs)(PC.Fragment, {
+         children: [CC("superBotXd:deepSeekNotice"), " ", (0, PC.jsx)(aC.c, {
+           href: AC,
+           children: CC("superBotXd:deepSeekPrivacyPolicy")
+         })]
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L381-L490` → after: `L54-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L54-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L54-L65) · [Before (L381-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L381-L490)

```diff
-     function uX(XX) {
-       let RX, CX = {},
-         fX = [];
- 
-       function aX(fX) {
-         var nX, AX;
-         fX in CX || (CX[fX] = !0, RX.push(fX), null == (nX = XX.successors(fX)) || nX.forEach(aX), null == (AX = XX.predecessors(fX)) || AX.forEach(aX))
-       }
-       return XX.nodes().forEach((function(XX) {
-         RX = [], aX(XX), RX.length && fX.push(RX)
-       })), fX
-     }
-     var jX = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
- ... (94 more removed lines; see GitHub link above)
+     function bC() {
+       const {
+         t: CC
+       } = (0, oC.E)();
+       return (0, PC.jsxs)(PC.Fragment, {
+         children: [CC("aiHelperChatGpt:notice"), " ", (0, PC.jsx)(aC.c, {
+           href: KC,
+           children: CC("aiHelperChatGpt:terms")
+         }), " ", (0, PC.jsx)(aC.c, {
+           href: LC,
+           children: CC("aiHelperChatGpt:privacyPolicy")
+         })]
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L493-L535` → after: `L68-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L68-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L68-L84) · [Before (L493-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L493-L535)

```diff
- 
-     function WX(XX, RX, CX) {
-       return XX.nodes().reduce((function(fX, aX) {
-         return fX[aX] = zX(XX, aX, RX, CX), fX
-       }), {})
-     }
- 
-     function ZX(XX) {
-       let RX = 0,
-         CX = [],
-         fX = {},
-         aX = [];
- 
-       function nX(AX) {
-         var oX;
-         let iX = fX[AX] = {
- ... (27 more removed lines; see GitHub link above)
+   },
+   7746: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => ZC
+     });
+     var oC = lC(81),
+       aC = lC(1312),
+       PC = lC(157),
+       AC = lC(264),
+       KC = lC(1700),
+       LC = lC(1523),
+       vC = lC(22),
+       bC = lC(1941),
+       cC = lC(4861),
+       hC = lC(4868),
+       kC = lC(4558),
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L538-L585` → after: `L87-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L87-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L87-L201) · [Before (L538-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L538-L585)

```diff
-       return ZX(XX).filter((function(RX) {
-         var CX;
-         let fX = RX[0];
-         return !!fX && (RX.length > 1 || 1 === RX.length && (null != (CX = XX.outEdges(fX, fX)) ? CX : []).length > 0)
-       }))
-     }
-     var pX = () => 1;
- 
-     function BX(XX, RX, CX) {
-       return function(XX, RX, CX) {
-         let fX = {},
-           aX = XX.nodes();
-         return aX.forEach((function(XX) {
-           let nX = {};
-           fX[XX] = nX, nX[XX] = {
-             distance: 0,
- ... (32 more removed lines; see GitHub link above)
+       let {
+         allowsPersonalizedAds: DC
+       } = CC;
+       return (0, QC.jsxs)(QC.Fragment, {
+         children: [(0, QC.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, QC.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, QC.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, QC.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, QC.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, QC.jsxs)("table", {
+           children: [(0, QC.jsxs)("tr", {
+ ... (99 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L607-L704` → after: `L206-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L206-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L206-L557) · [Before (L607-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L607-L704)

```diff
-       try {
-         MX(XX)
-       } catch (RX) {
-         if (RX instanceof VX) return !1;
-         throw RX
-       }
-       return !0
-     }
- 
-     function FX(XX, RX, CX, fX, aX) {
-       Array.isArray(RX) || (RX = [RX]);
-       let nX = RX => {
-           var CX;
-           return null != (CX = XX.isDirected() ? XX.successors(RX) : XX.neighbors(RX)) ? CX : []
-         },
-         AX = {};
- ... (82 more removed lines; see GitHub link above)
+       let {
+         allowsPersonalizedAds: DC
+       } = CC;
+       return (0, QC.jsxs)(QC.Fragment, {
+         children: [(0, QC.jsx)("h2", {
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, QC.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, QC.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, QC.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, QC.jsxs)("table", {
+           children: [(0, QC.jsxs)("tr", {
+             children: [(0, QC.jsx)("td", {
+               children: (0, QC.jsx)("p", {
+ ... (336 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L847-L1307` → after: `L562-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L562-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L562-L990) · [Before (L847-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L847-L1307)

```diff
-       XX._prev._next = XX._next, XX._next._prev = XX._prev, delete XX._next, delete XX._prev
-     }
- 
-     function oR(XX, RX) {
-       if ("_next" !== XX && "_prev" !== XX) return RX
-     }
-     var iR = class {
-         constructor() {
-           aX(this, "_sentinel");
-           let XX = {};
-           XX._next = XX._prev = XX, this._sentinel = XX
-         }
-         dequeue() {
-           let XX = this._sentinel,
-             RX = XX._prev;
-           if (RX !== XX) return AR(RX), RX
- ... (445 more removed lines; see GitHub link above)
+       let {
+         allowsPersonalizedAds: DC
+       } = CC;
+       return (0, QC.jsxs)(QC.Fragment, {
+         children: [(0, QC.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, QC.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, QC.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, QC.jsxs)("table", {
+           children: [(0, QC.jsxs)("tr", {
+             children: [(0, QC.jsx)("td", {
+               children: (0, QC.jsx)("p", {
+                 children: "Service Provider"
+               })
+ ... (413 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1310-L1316` → after: `L993-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L993-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L993-L1168) · [Before (L1310-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L1310-L1316)

```diff
-     var qR = function(XX) {
-       XX.children(fR).forEach((function RX(CX) {
-         let fX = XX.children(CX),
-           aX = XX.node(CX);
-         if (fX.length && fX.forEach(RX), aX && Object.hasOwn(aX, "minRank")) {
-           aX.borderLeft = [], aX.borderRight = [];
-           for (let RX = aX.minRank, fX = aX.maxRank + 1; RX < fX; ++RX) lR(XX, "borderLeft", "_bl", CX, aX, RX), lR(XX, "borderRight", "_br", CX, aX, RX)
+     const XC = {
+         CA: {
+           name: "Canada",
+           status: "bySubdivision"
+         },
+         US: {
+           name: "the United States",
+           status: "bySubdivision"
+         },
+         AT: {
+           name: "Austria",
+           status: "off"
+         },
+         AX: {
+           name: "\xc5land",
+           status: "off"
+ ... (160 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1318-L1496` → after: `L1170-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1170-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1170-L1426) · [Before (L1318-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L1318-L1496)

```diff
-       }))
-     };
- 
-     function lR(XX, RX, CX, fX, aX, nX) {
-       let AX = {
-           width: 0,
-           height: 0,
-           rank: nX,
-           borderType: RX
-         },
-         oX = aX[RX][nX - 1],
-         iX = lX(XX, "border", AX, CX);
-       aX[RX][nX] = iX, XX.setParent(iX, fX), oX && XX.setEdge(oX, iX, {
-         weight: 1
-       })
-     }
- ... (163 more removed lines; see GitHub link above)
+       },
+       RC = {
+         "CA-QC": {
+           name: "Quebec",
+           status: "linked"
+         },
+         "CA-AB": {
+           name: "Alberta",
+           status: "linked"
+         },
+         "CA-BC": {
+           name: "British Columbia",
+           status: "linked"
+         },
+         "CA-MB": {
+           name: "Manitoba",
+ ... (241 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1509-L1700` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1429) · [Before (L1509-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L1509-L1700)

```diff
-       return GX && (eX.barycenter = PX / GX, eX.weight = GX), eX
-     }
- 
-     function rR(XX, RX, CX) {
-       let fX;
-       for (; RX.length && (fX = RX[RX.length - 1]).i <= CX;) RX.pop(), XX.push(fX.vs), CX++;
-       return CX
-     }
- 
-     function XC(XX, RX, CX, fX, aX) {
-       var nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX;
-       let eX = null,
-         bX = aX;
-       "boolean" == typeof fX ? (bX = fX, eX = null) : void 0 !== fX && (eX = fX);
-       let QX = XX.children(RX),
-         TX = XX.node(RX),
- ... (176 more removed lines; see GitHub link above)
+     new Set;
```

#### 15. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1703-L2015` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1432) · [Before (L1703-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L1703-L2015)

```diff
-       Object.values(RX).forEach((RX => RX.forEach(((RX, CX) => XX.node(RX).order = CX))))
-     }
- 
-     function AC(XX, RX, CX) {
-       if (RX > CX) {
-         let XX = RX;
-         RX = CX, CX = XX
-       }
-       let fX = XX[RX];
-       fX || (XX[RX] = fX = {}), fX[CX] = !0
-     }
- 
-     function oC(XX, RX, CX) {
-       if (RX > CX) {
-         let XX = RX;
-         RX = CX, CX = XX
- ... (297 more removed lines; see GitHub link above)
+       return CC.replace(/^the /, "").localeCompare(DC.replace(/^the /, ""))
```

#### 16. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2018-L2114` → after: `L1438-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1438-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1438-L1443) · [Before (L2018-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2018-L2114)

```diff
-     function NC(XX, RX, CX) {
-       var fX;
-       let aX = XX.nodes().filter((RX => XX.children(RX).length)),
-         nX = {};
-       aX.forEach((fX => {
-         let aX = XX.node(fX);
-         if (aX && aX.rankdir) {
-           let AX = new qX({
-             multigraph: !0,
-             compound: !0
-           });
-           AX.setGraph({
-             rankdir: aX.rankdir
-           });
-           let oX = XX.children(fX);
-           oX.forEach((RX => {
- ... (81 more removed lines; see GitHub link above)
+     function nC() {
+       const {
+         countries: CC,
+         subdivisions: DC
+       } = function(CC) {
+         const DC = [],
```

#### 17. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2116-L2148` → after: `L1445-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1445-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1445-L1458) · [Before (L2116-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2116-L2148)

```diff
-         RX.forEach((RX => {
-           let CX = XX.node(RX);
-           CX && (aX.push({
-             id: RX,
-             node: CX,
-             parent: PX.get(RX)
-           }), XX.removeNode(RX))
-         }));
-         let oX = hX.filter((XX => {
-             let {
-               edge: CX
-             } = XX;
-             return RX.includes(CX.v) || RX.includes(CX.w)
-           })),
-           iX = nX[CX];
-         fX && (AX.push({
- ... (17 more removed lines; see GitHub link above)
+         for (const [oC, aC] of Object.entries(XC))
+           if ("bySubdivision" === aC.status) {
+             const DC = Object.entries(RC).filter((DC => {
+               let [lC, aC] = DC;
+               return lC.startsWith(`${oC}-`) && CC(aC)
+             })).map((CC => {
+               let [, DC] = CC;
+               return DC.name
+             }));
+             DC.length > 0 && lC.push({
+               country: aC.name,
+               names: DC.sort(EC)
+             })
+           } else CC({
```

#### 18. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2150-L2152` → after: `L1460-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1460-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1460-L1464) · [Before (L2150-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2150-L2152)

```diff
-             width: 0,
-             height: 0
-           }))
+             status: aC.status
+           }) && DC.push(aC.name);
+         return {
+           countries: DC.sort(EC),
+           subdivisions: lC.sort(((CC, DC) => EC(CC.country, DC.country)))
```

#### 19. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2154-L2162` → after: `L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1466) · [Before (L2154-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2154-L2162)

```diff
-       }));
-       let NX = JC(XX),
-         eX = eC(NX, RX, CX, null != (fX = hC.get(XX)) ? fX : null);
-       hC.set(XX, eX), bC(XX, NX), GX.forEach((RX => {
-         let CX = RX.indexOf("\0"),
-           fX = RX.slice(0, CX),
-           aX = RX.slice(CX + 1);
-         XX.hasEdge(fX, aX) && XX.removeEdge(fX, aX)
-       })), AX.forEach((RX => {
+       }((CC => {
```

#### 20. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2164-L2168` → after: `L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1468) · [Before (L2164-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2164-L2168)

```diff
-           clusterId: CX,
-           subgraph: fX,
-           bounds: aX,
-           removedNodes: nX,
-           removedEdges: AX
+           status: DC
```

#### 21. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2170-L2183` → after: `L1470-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1470-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1470-L1475) · [Before (L2170-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2170-L2183)

```diff
-         var oX, iX;
-         let LX = XX.node(CX),
-           cX = null != (oX = null == LX ? void 0 : LX.x) ? oX : 0,
-           dX = null != (iX = null == LX ? void 0 : LX.y) ? iX : 0,
-           hX = (aX.minX + aX.maxX) / 2,
-           PX = (aX.Nf + aX.ef) / 2;
-         nX.forEach((RX => {
-           let {
-             id: CX,
-             node: fX,
-             parent: aX
-           } = RX;
-           XX.setNode(CX, fX), void 0 !== aX && XX.setParent(CX, aX)
-         })), AX.forEach((RX => {
+         return "off" === DC
+       }));
+       return (0, QC.jsxs)("ul", {
+         children: [(0, QC.jsxs)("li", {
+           children: ["Countries and territories: ", xC.format(CC), "."]
+         }), DC.map((CC => {
```

#### 22. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2185-L2186` → after: `L1477-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1477-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1477-L1478) · [Before (L2185-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2185-L2186)

```diff
-             edge: CX,
-             label: fX
+             country: DC,
+             names: lC
```

#### 23. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2188-L2216` → after: `L1480-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1480-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1480-L1484) · [Before (L2188-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2188-L2216)

```diff
-           XX.setEdge(CX, fX)
-         })), fX.nodes().forEach((RX => {
-           if (RX === CX) return;
-           let aX = fX.node(RX),
-             nX = XX.node(RX);
-           nX && aX && "number" == typeof aX.x && "number" == typeof aX.y && (nX.x = cX + (aX.x - hX), nX.y = dX + (aX.y - PX))
-         })), delete LX._dagreClusterSubgraph
-       })), aX.forEach((RX => {
-         var CX, fX;
-         let aX = XX.node(RX),
-           AX = nX[RX];
-         if (aX && aX.rankdir && aX._dagreClusterSubgraph && AX) {
-           let nX = aX._dagreClusterSubgraph,
-             oX = null != (CX = aX.x) ? CX : 0,
-             iX = null != (fX = aX.y) ? fX : 0,
-             LX = (AX.minX + AX.maxX) / 2,
- ... (13 more removed lines; see GitHub link above)
+           return (0, QC.jsxs)("li", {
+             children: ["In ", DC, ": ", xC.format(lC), "."]
+           }, DC)
+         }))]
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2219-L2494` → after: `L1487-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1487-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1487-L1517) · [Before (L2219-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2219-L2494)

```diff
-     function eC(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       var aX, nX;
-       let AX = !1 !== (null == CX ? void 0 : CX.useDynamic),
-         oX = AX && null != (aX = null == fX ? void 0 : fX.graph) ? aX : null,
-         iX = AX && null != (nX = null == fX ? void 0 : fX.rawNodes) ? nX : null;
-       RX("    makeSpaceForEdgeLabels", (() => function(XX) {
-         let RX = XX.graph();
-         RX.ranksep /= 2, XX.edges().forEach((CX => {
-           var fX;
-           let aX = XX.edge(CX);
-           aX.minlen *= 2, "c" !== (null != (fX = aX.labelpos) ? fX : "r").toLowerCase() && ("TB" === RX.rankdir || "BT" === RX.rankdir ? aX.width += aX.labeloffset : aX.height += aX.labeloffset)
-         }))
-       }(XX))), RX("    removeSelfEdges", (() => function(XX) {
-         XX.edges().forEach((RX => {
-           if (RX.v === RX.w) {
- ... (260 more removed lines; see GitHub link above)
+     function wC() {
+       return (0, QC.jsxs)(QC.Fragment, {
+         children: [(0, QC.jsx)("h3", {
+           id: "session-recordings",
+           children: "2.5 Session Recordings"
+         }), (0, QC.jsx)("p", {
+           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
+         }), (0, QC.jsx)("p", {
+           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
+         }), (0, QC.jsx)("p", {
+           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
+         }), (0, QC.jsx)("p", {
+           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, and we never use o … [truncated]
+         }), (0, QC.jsx)("p", {
+           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
+         }), (0, QC.jsx)(nC, {}), (0, QC.jsx)("p", {
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2497-L2506` → after: `L1520-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1520-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1520-L1529) · [Before (L2497-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2497-L2506)

```diff
-     function bC(XX, RX) {
-       XX.nodes().forEach((CX => {
-         let fX = XX.node(CX),
-           aX = RX.node(CX);
-         fX && (fX.x = aX.x, fX.y = aX.y, fX.order = aX.order, fX.rank = aX.rank, RX.children(CX).length && (fX.width = aX.width, fX.height = aX.height))
-       })), XX.edges().forEach((CX => {
-         let fX = XX.edge(CX),
-           aX = RX.edge(CX);
-         fX.points = aX.points, Object.hasOwn(aX, "x") && (fX.x = aX.x, fX.y = aX.y)
-       })), XX.graph().width = RX.graph().width, XX.graph().height = RX.graph().height
+     function uC() {
+       return (0, QC.jsxs)(QC.Fragment, {
+         children: [(0, QC.jsx)("h3", {
+           children: "2.6 Our Staff Analytics Tool"
+         }), (0, QC.jsx)("p", {
+           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
+         }), (0, QC.jsx)("p", {
+           children: "Only Bloxd staff can use it. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides parts of session recordings, the tool keeps staff accounts, save … [truncated]
+         })]
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2533-L2549` → after: `L1532-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1532-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1532-L1612) · [Before (L2533-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2533-L2549)

```diff
-     function JC(XX) {
-       let RX = new qX({
-           multigraph: !0,
-           compound: !0
-         }),
-         CX = BC(XX.graph());
-       return RX.setGraph(Object.assign({}, TC, pC(CX, QC), RR(CX, uC))), XX.nodes().forEach((CX => {
-         let fX = pC(BC(XX.node(CX)), jC);
-         Object.keys(SC).forEach((XX => {
-           void 0 === fX[XX] && (fX[XX] = SC[XX])
-         })), RX.setNode(CX, fX);
-         let aX = XX.parent(CX);
-         void 0 !== aX && RX.setParent(CX, aX)
-       })), XX.edges().forEach((CX => {
-         let fX = BC(XX.edge(CX));
-         RX.setEdge(CX, Object.assign({}, WC, pC(fX, zC), RR(fX, ZC)))
- ... (1 more removed lines; see GitHub link above)
+     function jC() {
+       return (0, QC.jsxs)(QC.Fragment, {
+         children: [(0, QC.jsx)("h2", {
+           children: "8. Your Rights"
+         }), (0, QC.jsx)("h3", {
+           children: "8.1 Your Choices and Control"
+         }), (0, QC.jsx)("p", {
+           children: "As a user of Bloxd.io, you have the right to:"
+         }), (0, QC.jsxs)("ul", {
+           children: [(0, QC.jsx)("li", {
+             children: "Access Your Data: Request a copy of the personal information we hold about you."
+           }), (0, QC.jsx)("li", {
+             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
+           }), (0, QC.jsx)("li", {
+             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
+           }), (0, QC.jsx)("li", {
+ ... (65 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2551-L2553` → after: `L1614-L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1614-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1614-L1844) · [Before (L2551-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2551-L2553)

```diff
- 
-     function pC(XX, RX) {
-       return CR(RR(XX, RX), Number)
+     var SC = lC(7750);
+ 
+     function BC() {
+       const {
+         t: CC
+       } = (0, aC.E)(), DC = !(0, AC.shouldUseUkPrivacyPolicy)(), lC = hC.d ? "2.7" : "2.5";
+       return (0, QC.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, QC.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: CC("homePage:privacyPolicy")
+         }), (0, QC.jsx)("p", {
+           children: (0, QC.jsxs)("em", {
+             children: ["Last updated: ", cC.d.toLocaleDateString()]
+           })
+         }), (0, QC.jsx)("p", {
+ ... (215 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2556-L2561` → after: `L1847-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1847-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1847-L1864) · [Before (L2556-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2556-L2561)

```diff
-     function BC(XX) {
-       let RX = {};
-       return XX && Object.entries(XX).forEach((XX => {
-         let [CX, fX] = XX;
-         "string" == typeof CX && (CX = CX.toLowerCase()), RX[CX] = fX
-       })), RX
+     function sC() {
+       const {
+         adMobPrivacyOptionsRequired: CC
+       } = (0, vC.n)(["adMobPrivacyOptionsRequired"]);
+       if (!CC) return null;
+       return (0, QC.jsx)(KC.f, {
+         className: "PrivacyChoicesButton",
+         onClick: () => {
+           (async () => {
+             try {
+               await bC.d.request("ads.showPrivacyOptions", {})
+             } catch (CC) {
+               console.error("Failed to open AdMob privacy options:", CC)
+             }
+           })()
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2564-L2581` → after: `L1867-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1867-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/141.js#L1867-L1884) · [Before (L2564-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/141.js#L2564-L2581)

```diff
-     function VC(XX) {
-       let RX = IX(XX),
-         CX = new qX({
-           compound: !0,
-           multigraph: !0
-         }).setGraph({});
-       return XX.nodes().forEach((RX => {
-         CX.setNode(RX, {
-           label: RX
-         }), CX.setParent(RX, "layer" + XX.node(RX).rank)
-       })), XX.edges().forEach((XX => CX.setEdge(XX.v, XX.w, {}, XX.name))), RX.forEach(((XX, RX) => {
-         let fX = "layer" + RX;
-         CX.setNode(fX, {
-           rank: "same"
-         }), XX.reduce(((XX, RX) => (CX.setEdge(XX, RX, {
-           style: "invis"
- ... (2 more removed lines; see GitHub link above)
+     function ZC() {
+       return (0, oC.useEffect)((() => {
+         const CC = window.location.hash.slice(1);
+         var DC;
+         "" !== CC && (null === (DC = document.getElementById(CC)) || void 0 === DC || DC.scrollIntoView())
+       }), []), (0, QC.jsxs)(QC.Fragment, {
+         children: [(0, PC.isDiscordClient)() && (0, QC.jsx)(QC.Fragment, {
+           children: (0, QC.jsx)(KC.f, {
+             className: "PrivacyChoicesButton",
+             onClick: () => {
+               (0, LC.s)()
+             },
+             children: "Adjust Discord Privacy Choices"
+           })
+         }), (0, QC.jsx)(sC, {}), (0, QC.jsx)(kC.e, {
+           className: "PrivacyPolicyLinks"
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L15` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/142.js#L4-L15)

```diff
-   38155: (XX, RX, CX) => {
-     function fX(XX, RX, CX, fX) {
-       return !(CX && !XX.aimable) && (!RX || XX.gun && "head" !== fX)
-     }
- 
-     function aX(XX) {
-       return Math.max(.1 * XX, 1)
-     }
- 
-     function nX(XX, RX) {
-       return !XX && RX
-     }
+   7750: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L18-L69` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/142.js#L9-L10) · [Before (L18-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/142.js#L18-L69)

```diff
-       d: () => aX,
-       e: () => fX
-     })
-   },
-   38163: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => oX,
-       e: () => AX
-     });
-     let fX = null;
-     const aX = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       nX = {
- ... (36 more removed lines; see GitHub link above)
+       e: () => LC,
+       h: () => KC
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L71-L75` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/142.js#L12-L17) · [Before (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/142.js#L71-L75)

```diff
-     var fX = CX(23);
- 
-     function aX(XX, RX) {
-       return XX && !RX
-     }
+     var oC = lC(1312),
+       aC = lC(7759),
+       PC = lC(1431);
+     const AC = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       KC = "https://openai.com/policies/terms-of-use/",
+       LC = "https://openai.com/policies/privacy-policy/";
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4005-L4043` → after: `L21-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/142.js#L21-L28) · [Before (L4005-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/142.js#L4005-L4043)

```diff
-         rootId: oX,
-         rot: LX
-       } = fX.k[AX].meta, dX = (RX, CX) => {
-         let fX = RX,
-           aX = 1;
-         for (let nX = uX(XX, fX, CX, oX, LX); nX && aX < cX; nX = uX(XX, fX, CX, oX, LX)) fX = nX, aX++;
-         return {
-           end: fX,
-           cells: aX
-         }
-       }, eX = dX(dX([RX, CX, nX], hX).end, GX).end, bX = dX(eX, PX).cells, [QX, , TX] = aX.s[LX][PX];
-       let jX = 1;
-       XX: for (; jX < cX; jX++)
-         for (let RX = 0; RX < bX; RX++)
-           if (!uX(XX, [eX[0] + QX * RX, eX[1] - jX + 1, eX[2] + TX * RX], NX, oX, LX)) break XX;
-       return {
- ... (23 more removed lines; see GitHub link above)
+         t: CC
+       } = (0, oC.E)();
+       return (0, PC.jsxs)(PC.Fragment, {
+         children: [CC("superBotXd:deepSeekNotice"), " ", (0, PC.jsx)(aC.c, {
+           href: AC,
+           children: CC("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4046-L4048` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/142.js#L31) · [Before (L4046-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/142.js#L4046-L4048)

```diff
-     function zX(XX, RX, CX, aX, nX) {
-       const AX = XX(CX, aX, nX);
-       if (!iX(AX)) return null;
+     function bC() {
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4050-L4573` → after: `L33-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L33-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/142.js#L33-L43) · [Before (L4050-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/142.js#L4050-L4573)

```diff
-         rootId: oX,
-         rot: LX
-       } = fX.k[AX].meta, cX = [
-         [CX, aX, nX]
-       ], hX = new Set([cX[0].join()]);
-       let PX = cX[0],
-         GX = null;
-       for (let fX = 0; fX < cX.length; fX++) {
-         const CX = cX[fX];
-         if (TX(LX, CX, PX) < 0 && (PX = CX), eX(RX(CX[0], CX[1], CX[2]))) {
-           const RX = jX(XX, CX[0], CX[1], CX[2]);
-           (!GX || TX(LX, RX.anchor, GX.anchor) < 0) && (GX = RX)
-         }
-         for (let RX = 0; RX < 4 && cX.length < dX; RX++) {
-           const fX = uX(XX, CX, RX, oX, LX);
-           fX && !hX.has(fX.join()) && (hX.add(fX.join()), cX.push(fX))
- ... (508 more removed lines; see GitHub link above)
+         t: CC
+       } = (0, oC.E)();
+       return (0, PC.jsxs)(PC.Fragment, {
+         children: [CC("aiHelperChatGpt:notice"), " ", (0, PC.jsx)(aC.c, {
+           href: KC,
+           children: CC("aiHelperChatGpt:terms")
+         }), " ", (0, PC.jsx)(aC.c, {
+           href: LC,
+           children: CC("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/143.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/143.js#L4-L6)

```diff
-   7406: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => fX
+   7761: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => PC
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L8-L172` → after: `L8-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L8-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/143.js#L8-L226) · [Before (L8-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/143.js#L8-L172)

```diff
-     const fX = {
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
- ... (149 more removed lines; see GitHub link above)
+     var oC = lC(1312),
+       aC = lC(1431);
+ 
+     function PC() {
+       const {
+         t: CC
+       } = (0, oC.E)();
+       return (0, aC.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, aC.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: CC("homePage:termsOfService")
+         }), (0, aC.jsx)("p", {
+           children: (0, aC.jsx)("em", {
+             children: "Last updated: November 30, 2026"
+           })
+ ... (203 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L2)

```diff
- export const ids = [144, 715];
+ export const ids = [144];
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L4)

```diff
-   37760: (XX, RX, CX) => {
+   7768: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L557` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L8-L17) · [Before (L8-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L8-L557)

```diff
-     var fX = CX(381),
-       aX = CX(4750),
-       nX = CX(4782),
-       AX = CX(4780),
-       oX = CX(4775),
-       iX = CX(1275),
-       LX = CX(34),
-       cX = CX(1926),
-       dX = CX(1517),
-       hX = CX(1590),
-       PX = CX(1189),
-       GX = CX.n(PX),
-       NX = CX(1860),
-       eX = CX(58),
-       bX = CX(82),
-       QX = CX(3371),
- ... (534 more removed lines; see GitHub link above)
+     var oC = lC(1767),
+       aC = lC(1803),
+       PC = lC(4313),
+       AC = lC(3229),
+       KC = lC(1700),
+       LC = lC(1763),
+       vC = lC(1228),
+       bC = lC(81),
+       cC = lC(1581),
+       hC = lC(1431);
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L561-L564` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L21-L25) · [Before (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L561-L564)

```diff
-         customLobbies: RX,
-         favouriteLobbies: CX,
-         toggleLikeLobby: fX,
-         showReport: aX
+         iconName: DC,
+         iconCountPerGroup: lC,
+         animation: oC,
+         midShowerStart: aC = !1,
+         customClass: PC
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L566` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L27) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L566)

```diff
-       const [nX, AX] = (0, eX.useState)(uR);
+       const [AC, KC] = (0, bC.useState)({});
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L568-L846` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L29-L34) · [Before (L568-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L568-L846)

```diff
-         if (nX >= RX.length) return;
-         let XX = !0;
-         return (0, TR.d)().then((() => {
-           XX && AX(nX + jR)
-         })), () => {
-           XX = !1
-         }
-       }), [nX, RX.length]), (0, xX.jsx)(xX.Fragment, {
-         children: RX.slice(0, nX).map((XX => (0, xX.jsx)(QR.f, {
-           customLobby: XX,
-           favouriteLobbies: CX,
-           toggleLikeLobby: fX,
-           showReport: aX
-         }, XX.name)))
-       })
-     }
- ... (263 more removed lines; see GitHub link above)
+         const CC = {};
+         for (const DC of Array.from(Array(3).keys())) {
+           CC[DC] = [];
+           for (let oC = 0; oC < lC; oC++) CC[DC].push({
+             left: 100 * Math.random() + "%",
+             animationDelay: 20 * Math.random() * (aC ? -1 : 1) + "s"
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L899-L917` → after: `L37-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L37-L47) · [Before (L899-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L899-L917)

```diff
-       }), [YX, fR, XC, YR.showWorldsInsteadOfCustomLobbies, YR.canCreateCustomLobbies, lX]);
-       const GC = (0, eX.useCallback)((async XX => {
-           try {
-             if (!tR) return;
-             tR.includes(XX) ? (BX.b.unfavouriteLobby(lX, XX), rR(tR.filter((RX => RX !== XX)))) : (BX.b.favouriteLobby(lX, XX).catch((XX => {
-               console.error("Failed to favourite lobby", XX)
-             })), rR([...tR, XX]))
-           } catch (RX) {
-             console.error("Failed to like lobby", RX)
-           }
-         }), [lX, tR]),
-         NC = (null === uR || void 0 === uR ? void 0 : uR.schematicId) === (0, aR.o)(XR.gameNameWithVariation) ? uR : null,
-         eC = NC && (0, KX.L)(XR.gameNameWithVariation, (XX => vX(XX)), NC);
-       (0, rX.h)(NC && (0, KX.B)(XR.gameNameWithVariation, NC));
-       const bC = HX.featureFlags.canUseCustomLobbies && !0 === YR.canCreateCustomLobbies,
-         QC = (0, xX.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+         KC(CC)
+       }), [lC, aC]), (0, hC.jsx)("div", {
+         className: `IconShower IconShowerAnimation${oC} ${null!==PC&&void 0!==PC?PC:""}`,
+         children: Object.keys(AC).map((CC => AC[CC].map((lC => (0, hC.jsx)("div", {
+           className: `Icon IconGroup${CC}`,
+           style: {
+             left: lC.left,
+             animationDelay: lC.animationDelay
+           },
+           children: (0, hC.jsx)(cC.b, {
+             name: DC
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L919-L1377` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L49) · [Before (L919-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L919-L1377)

```diff
-         });
-       return (0, xX.jsx)(xX.Fragment, {
-         children: (0, xX.jsxs)("article", {
-           className: GX()("GameInformation", {
-             GameInformationFadeIn: DR,
-             GameInformationReleaseCountdown: "releaseCountdown" === (null === (PX = YR.countdownInformation) || void 0 === PX ? void 0 : PX.type)
-           }),
-           children: [eC && (0, xX.jsx)(uX.d, {
-             meta: eC
-           }), (0, xX.jsxs)("div", {
-             className: "GameInformationInner",
-             children: [(0, xX.jsxs)("div", {
-               className: "GameInformationTop",
-               children: [(0, xX.jsxs)("div", {
-                 className: "GameInformationTopBackgroundContainer",
-                 children: [(0, xX.jsx)("div", {
- ... (443 more removed lines; see GitHub link above)
+         }, lC.left)))))
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1380-L1381` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L52-L53) · [Before (L1380-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L1380-L1381)

```diff
-     var eX = CX(1275),
-       bX = CX(1503);
+     var QC = lC(1312),
+       rC = lC(3221);
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1383-L1399` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L55-L56) · [Before (L1383-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L1383-L1399)

```diff
-     function QX(XX) {
-       bX.NotificationProvider.showCustomPopup({
-         body: () => (0, GX.jsx)(TX, {
-           ...XX
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
-     }
- 
-     function TX(XX) {
-       let {
-         schematicId: RX,
-         canOverride: CX,
-         onApprovalChanged: dX
- ... (1 more removed lines; see GitHub link above)
+     function yC() {
+       var CC;
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1404-L1422` → after: `L63-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L63-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L63-L78) · [Before (L1404-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L1404-L1422)

```diff
-       } = (0, oX.e)(), bX = (0, AX.b)(), [QX, TX] = (0, fX.useState)(null), [uX, jX] = (0, fX.useState)(null), [SX, zX] = (0, fX.useState)(!1), WX = (0, fX.useCallback)((() => {
-         jX(null), nX.b.getGameApprovalInfo(PX, RX).then((XX => {
-           bX.current && TX(XX)
-         })).catch((XX => {
-           console.error("Failed to get game approval info", XX), bX.current && jX(hX("studio:approvalLoadFailed"))
-         }))
-       }), [PX, RX, bX, hX]);
-       (0, fX.useEffect)((() => {
-         WX()
-       }), [WX]);
-       const ZX = XX => {
-         SX || (zX(!0), nX.b.setGameApproval(PX, RX, XX).then((() => {
-           null === dX || void 0 === dX || dX(), bX.current && WX()
-         })).catch((XX => {
-           console.error("Failed to set game approval", XX)
-         })).finally((() => {
- ... (3 more removed lines; see GitHub link above)
+       } = (0, vC.b)();
+       if (lC) {
+         const CC = aC.e[lC];
+         if (null === CC || void 0 === CC || !CC.purchasable) return (0, hC.jsx)(LC.NavigatePreserveSearch, {
+           to: "/"
+         })
+       }
+       const yC = lC ? aC.e[lC] : null,
+         iC = lC ? PC.p[(0, AC.k)(lC)] : null,
+         XC = void 0 !== (null === yC || void 0 === yC ? void 0 : yC.characterSet) || null !== yC && void 0 !== yC && yC.singleItem ? yC.displayName : `${null!==(CC=null===yC||void 0===yC?void 0:yC.displayName)&&void 0!==CC?CC:lC} Pack`,
+         RC = Date.now(),
+         EC = DC((0, rC.r)(RC).nameKey),
+         xC = yC ? `Your ${XC} is Ready!` : `Welcome To ${EC}!`,
+         nC = yC ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
+         wC = yC ? !bC.getOwnedCosmeticPacks().includes(lC) : !(0, rC.f)(bC.getPlayerRanks(), RC),
+         uC = yC ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${EC} instantly, but it could take up to an hour to apply. If you don't have ${EC} after an hour,  … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1424-L1432` → after: `L80-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L80-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L80-L91) · [Before (L1424-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L1424-L1432)

```diff
-         className: "ApprovalInfoPopupBody",
-         children: [(0, GX.jsx)("h1", {
-           className: "ApprovalInfoPopupTitle",
-           children: hX("studio:approvalTitle")
-         }), !QX && !uX && (0, GX.jsx)("div", {
-           className: "ApprovalInfoPopupLoader",
-           children: (0, GX.jsx)(iX.c, {})
-         }), uX && (0, GX.jsx)("div", {
-           className: "ApprovalInfoPopupError",
+         className: "PurchaseWelcome AnimFadeInScaleUp",
+         children: [iC && (0, hC.jsx)(iC, {}), !yC && (0, hC.jsx)(kC, {
+           iconName: "bolt",
+           iconCountPerGroup: 10,
+           animation: "Fall",
+           midShowerStart: !0,
+           customClass: "SuperRankWelcomeIconShower"
+         }), (0, hC.jsx)("div", {
+           className: "PurchaseWelcomeTitle FullyFancyText",
+           children: xC
+         }), (0, hC.jsx)("div", {
+           className: "PurchaseWelcomeText",
```

#### 13. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1434-L1481` → after: `L93-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L93-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/144.js#L93-L98) · [Before (L1434-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/144.js#L1434-L1481)

```diff
-         }), QX && (0, GX.jsxs)(GX.Fragment, {
-           children: [(0, GX.jsx)(NX, {
-             info: QX
-           }), CX && (0, GX.jsxs)("div", {
-             className: "ApprovalInfoPopupActions",
-             children: [!0 !== QX.manualOverride && (0, GX.jsx)(LX.e, {
-               tooltipInner: (0, GX.jsx)("div", {
-                 children: hX("studio:approvalApproveTooltip")
-               }),
-               children: (0, GX.jsxs)(aX.n, {
-                 className: "ApprovalInfoPopupActionButton",
-                 onClick: () => {
-                   ZX(!0)
-                 },
-                 disabled: SX,
-                 children: [(0, GX.jsx)(cX.c, {
- ... (32 more removed lines; see GitHub link above)
+         }), wC && (0, hC.jsxs)("div", {
+           className: "PurchaseWelcomeWarning",
+           children: [(0, hC.jsx)(cC.b, {
+             name: "circle-info"
+           }), (0, hC.jsx)("div", {
+             children: uC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/145.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/145.js#L4-L7)

```diff
-   9916: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => AX,
-       e: () => nX
+   7777: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => hC
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L9-L19` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/145.js#L8-L16) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/145.js#L9-L19)

```diff
-     var fX = CX(2214);
-     const aX = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       nX = XX => "string" === typeof XX.icon && "" !== XX.icon && "string" === typeof XX.keycode && aX.test(XX.keycode),
-       AX = XX => "Space" === XX ? "_" : fX.g[XX]
-   },
-   38018: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => aX,
-       h: () => nX
-     });
-     let fX = !1;
+     var oC = lC(1572),
+       aC = lC(81),
+       PC = lC(137),
+       AC = lC(1767),
+       KC = lC(1361),
+       LC = lC(368),
+       vC = lC(728);
+     const bC = new URL(KC.r[LC.b.PRODUCTION]).origin;
+     var cC = lC(1431);
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L22-L64` → after: `L19-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/145.js#L19-L39) · [Before (L22-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/145.js#L22-L64)

```diff
-       return fX
-     }
- 
-     function nX(XX) {
-       return fX !== XX && (fX = XX, !0)
-     }
-   },
-   41488: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => fX
-     });
-     class fX {
-       constructor(XX) {
-         this.events = XX, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(XX, RX) {
- ... (27 more removed lines; see GitHub link above)
+       const CC = (0, AC.z)();
+       return (0, aC.useEffect)((() => {
+         const DC = PC.currentUrl.getSearchParam("code");
+         PC.currentUrl.removeSearchParam("code"), null === DC && (console.error("No authorization code found in the URL"), window.close());
+         const lC = {
+           type: `oauth_authentication_${CC.providerName}`,
+           code: DC
+         };
+         for (const CC of (aC = window.location.origin) === bC ? [aC, `https://${vC.c}`] : [aC]) {
+           var oC;
+           null === (oC = window.opener) || void 0 === oC || oC.postMessage(lC, CC)
+         }
+         var aC;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L66-L388` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/145.js#L41) · [Before (L66-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/145.js#L66-L388)

```diff
-       }
-       getTags() {
-         return null === this.minWindowAvg ? null : {
-           fps_min_bucket: aX(this.minWindowAvg),
-           fps_avg_bucket: aX(this.sampleSum / this.sampleCount)
-         }
-       }
-     }
- 
-     function aX(XX) {
-       return XX < 15 ? "<15" : XX < 30 ? "15-30" : XX < 50 ? "30-50" : "50+"
-     }
- 
-     function nX(XX) {
-       return Math.round(10 * XX) / 10
-     }
- ... (307 more removed lines; see GitHub link above)
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L2)

```diff
- export const ids = [146, 147];
+ export const ids = [146];
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L69` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L4) · [Before (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L4-L69)

```diff
-   7492: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => aX
-     });
-     var fX = CX(1373);
- 
-     function aX(XX) {
-       let {
-         href: RX,
-         children: CX
-       } = XX;
-       return (0, fX.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: RX,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (50 more removed lines; see GitHub link above)
+   7785: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L73-L84` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L8-L32) · [Before (L73-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L73-L84)

```diff
-     var fX = CX(58),
-       aX = CX(1275),
-       nX = CX(148),
-       AX = CX(246),
-       oX = CX(1590),
-       iX = CX(1445),
-       LX = CX(23),
-       cX = CX(1864),
-       dX = CX(4616),
-       hX = CX(4607),
-       PX = CX(4350),
-       GX = CX(1373);
+     var oC = lC(81),
+       aC = lC(1767),
+       PC = lC(1214),
+       AC = lC.n(PC),
+       KC = lC(368),
+       LC = lC(7801),
+       vC = lC(1581),
+       bC = lC(1763),
+       cC = lC(5614),
+       hC = lC(1700),
+       kC = lC(4563),
+       QC = lC(5622),
+       rC = lC(1929),
+       yC = lC(5609),
+       iC = lC(1228),
+       XC = lC(22),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L88` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L36-L39) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L88)

```diff
-         allowsPersonalizedAds: RX
+         pack: DC,
+         view: lC,
+         favourite: oC,
+         notice: aC
```

#### 5. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L90-L184` → after: `L41-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L41-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L41-L91) · [Before (L90-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L90-L184)

```diff
-       return (0, GX.jsxs)(GX.Fragment, {
-         children: [(0, GX.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, GX.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, GX.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, GX.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, GX.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, GX.jsxs)("table", {
-           children: [(0, GX.jsxs)("tr", {
-             children: [(0, GX.jsx)("td", {
-               children: (0, GX.jsx)("p", {
-                 children: "Type of Cookie"
- ... (79 more removed lines; see GitHub link above)
+       const {
+         width: PC,
+         height: KC
+       } = LC.t.thumb, {
+         live: cC
+       } = DC;
+       return (0, BC.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, BC.jsxs)("div", {
+           className: "ShaderPackCardTile",
+           children: [(0, BC.jsxs)(bC.LinkPreserveSearch, {
+             to: (0, jC.U)(DC.packId),
+             className: "ShaderPackCardLink",
+             children: [cC && (0, BC.jsx)("img", {
+               className: "ShaderPackCardImage",
+               src: (0, LC.v)(EC.clientSideServerUrls.s3Url, cC, lC, "thumb"),
+ ... (35 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L187-L201` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L94) · [Before (L187-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L187-L201)

```diff
-         }), (0, GX.jsx)("h3", {
-           children: "4.3 Managing Cookies"
-         }), (0, GX.jsx)("p", {
-           children: "You can control cookie settings through your browser. Below are links to guides on how to manage cookies for common browsers:"
-         }), (0, GX.jsxs)("ul", {
-           children: [(0, GX.jsx)("li", {
-             children: "Google Chrome: Go to Settings > Privacy and Security > Clear browsing data > Cookies and other site data."
-           }), (0, GX.jsx)("li", {
-             children: "Mozilla Firefox: Go to Options > Privacy & Security > Cookies and Site Data > Clear Data."
-           }), (0, GX.jsx)("li", {
-             children: "Safari: Go to Preferences > Privacy > Manage Website Data > Remove All."
-           }), (0, GX.jsx)("li", {
-             children: "Microsoft Edge: Go to Settings > Cookies and site permissions > Manage and delete cookies and site data."
-           })]
-         })]
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L207` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L101-L106) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L207)

```diff
-         allowsPersonalizedAds: RX
+         results: DC,
+         loading: lC,
+         failed: oC,
+         onRetry: aC,
+         view: PC,
+         previewView: KC
```

#### 8. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L209-L553` → after: `L108-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L108-L122) · [Before (L209-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L209-L553)

```diff
-       return (0, GX.jsxs)(GX.Fragment, {
-         children: [(0, GX.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, GX.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, GX.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, GX.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, GX.jsxs)("table", {
-           children: [(0, GX.jsxs)("tr", {
-             children: [(0, GX.jsx)("td", {
-               children: (0, GX.jsx)("p", {
-                 children: "Type of Information"
-               })
-             }), (0, GX.jsx)("td", {
- ... (329 more removed lines; see GitHub link above)
+       const {
+         t: LC
+       } = (0, nC.E)(), vC = (0, ZC.j)(), bC = Date.now(), cC = null === DC ? 0 : "owned" === DC.kind ? DC.packs.length : DC.page.results.length;
+       return (0, BC.jsxs)("div", {
+         className: AC()("ShaderPackBrowseResults", {
+           Loading: lC && null !== DC
+         }),
+         children: [lC && null === DC && (0, BC.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, BC.jsx)(wC.e, {})
+         }), oC && (0, BC.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [LC("shaderPackListing:loadFailed"), (0, BC.jsx)(hC.f, {
+             onClick: aC,
+             children: LC("general:tryAgain")
```

#### 9. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L555-L556` → after: `L124-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L124-L152) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L555-L556)

```diff
-         }), (0, GX.jsx)("p", {
-           children: "Data Retention:\xa0We will retain the personal data collected from your inquiries for up to\xa0three months after your query is resolved or closed. This extended period allows us to ensure that any follow-up questions can be addressed. If the inquiry is from  … [truncated]
+         }), "listing" === (null === DC || void 0 === DC ? void 0 : DC.kind) && cC > 0 && (0, BC.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: DC.page.results.map((CC => (0, BC.jsx)(sC, {
+             pack: {
+               packId: CC.packId,
+               name: CC.name,
+               live: CC
+             },
+             view: KC,
+             favourite: {
+               isFavourite: vC.isFavourite(CC.packId),
+               onToggle: () => {
+                 vC.toggle(CC.packId)
+               }
+             }
+           }, CC.packId)))
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L562-L957` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L158) · [Before (L562-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L562-L957)

```diff
-       let {
-         allowsPersonalizedAds: RX
-       } = XX;
-       return (0, GX.jsxs)(GX.Fragment, {
-         children: [(0, GX.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, GX.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security of your i … [truncated]
-         }), (0, GX.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, GX.jsxs)("table", {
-           children: [(0, GX.jsxs)("tr", {
-             children: [(0, GX.jsx)("td", {
-               children: (0, GX.jsx)("p", {
-                 children: "Service Provider"
-               })
- ... (380 more removed lines; see GitHub link above)
+       return "mine" === CC.section ? "shaderPackListing:noOwnPacks" : (0, jC.t)(CC) ? "general:noResults" : "favourites" === CC.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 11. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L959-L1136` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L160-L161) · [Before (L959-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L959-L1136)

```diff
-     const QX = {
-         CA: {
-           name: "Canada",
-           status: "bySubdivision"
-         },
-         US: {
-           name: "the United States",
-           status: "bySubdivision"
-         },
-         AT: {
-           name: "Austria",
-           status: "off"
-         },
-         AX: {
-           name: "\xc5land",
-           status: "off"
- ... (162 more removed lines; see GitHub link above)
+     var dC = lC(7819);
+     const MC = 24,
```

#### 12. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1138-L1393` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L163-L164) · [Before (L1138-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L1138-L1393)

```diff
-         "CA-QC": {
-           name: "Quebec",
-           status: "linked"
-         },
-         "CA-AB": {
-           name: "Alberta",
-           status: "linked"
-         },
-         "CA-BC": {
-           name: "British Columbia",
-           status: "linked"
-         },
-         "CA-MB": {
-           name: "Manitoba",
-           status: "linked"
-         },
- ... (240 more removed lines; see GitHub link above)
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
```

#### 13. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1406-L1484` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L170-L180) · [Before (L1406-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L1406-L1484)

```diff
-         countries: XX,
-         subdivisions: RX
-       } = function(XX) {
-         const RX = [],
-           CX = [];
-         for (const [fX, aX] of Object.entries(QX))
-           if ("bySubdivision" === aX.status) {
-             const RX = Object.entries(TX).filter((RX => {
-               let [CX, aX] = RX;
-               return CX.startsWith(`${fX}-`) && XX(aX)
-             })).map((XX => {
-               let [, RX] = XX;
-               return RX.name
-             }));
-             RX.length > 0 && CX.push({
-               country: aX.name,
- ... (63 more removed lines; see GitHub link above)
+         t: wC
+       } = (0, nC.E)(), uC = (0, bC.useNavigatePreserveSearch)(), SC = (0, aC.r)(), {
+         userContext: sC,
+         isUserContextUpdating: TC
+       } = (0, iC.b)(), [eC, qC] = (0, ZC.i)(), [tC, FC] = (0, ZC.f)(), JC = (0, oC.useRef)(!1), [OC, VC] = (0, cC.m)(), HC = (0, jC.D)(OC), [WC, mC] = (0, oC.useState)(null !== (CC = HC.searchQuery) && void 0 !== CC ? CC : ""), fC = (0, oC.useRef)(null), {
+         searchQuery: GC
+       } = HC;
+       (0, oC.useEffect)((() => {
+         mC(null !== GC && void 0 !== GC ? GC : ""), fC.current && (fC.current.value = null !== GC && void 0 !== GC ? GC : "")
+       }), [GC]);
+       const [gC, zC] = (0, oC.useState)(null), [YC, NC] = (0, oC.useState)(!1), [pC, CD] = (0, oC.useState)(!1), [DD, lD] = (0, oC.useState)(0), oD = (0, oC.useRef)(0), aD = JSON.stringify(HC), PD = (0, jC.j)();
```

#### 14. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1486-L1496` → after: `L182-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L182-L187) · [Before (L1486-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L1486-L1496)

```diff
-     function WX() {
-       return (0, GX.jsxs)(GX.Fragment, {
-         children: [(0, GX.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, GX.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, GX.jsx)("p", {
-           children: "Only Bloxd staff can use it. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides parts of session recordings, the tool keeps staff accounts, save … [truncated]
-         })]
-       })
-     }
+       function AD() {
+         null !== PD ? (uC(PD), XC.e.set({
+           openEverythingMenuName: KC.n.SETTINGS,
+           openSettingsCategory: "yQ"
+         })) : uC("/")
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1498-L1580` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L189-L197) · [Before (L1498-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L1498-L1580)

```diff
-     function ZX() {
-       return (0, GX.jsxs)(GX.Fragment, {
-         children: [(0, GX.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, GX.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, GX.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, GX.jsxs)("ul", {
-           children: [(0, GX.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, GX.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, GX.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, GX.jsx)("li", {
- ... (67 more removed lines; see GitHub link above)
+       function KD(CC) {
+         VC((DC => {
+           (0, jC.ib)(DC, {
+             ...HC,
+             pageNumber: 1,
+             ...CC
+           })
+         }))
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1582-L1585` → after: `L199-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L199-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L199-L251) · [Before (L1582-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L1582-L1585)

```diff
-     function pX() {
-       const {
-         t: XX
-       } = (0, aX.E)(), RX = !(0, AX.shouldUseUkPrivacyPolicy)(), CX = hX.d ? "2.7" : "2.5";
+       function LD() {
+         const CC = WC.trim() || null;
+         KD({
+           searchQuery: CC,
+           ...null !== CC && !JC.current && (0, jC.n)(HC) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, yC.e)(AD), (0, ZC.e)(), (0, oC.useEffect)((() => {
+         if (TC) return;
+         const CC = ++oD.current,
+           DC = JSON.parse(aD);
+         NC(!0), CD(!1), async function(CC) {
+           if ("mine" === CC.section) return {
+             kind: "owned",
+ ... (37 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1587-L1691` → after: `L253-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L253-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L253-L283) · [Before (L1587-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L1587-L1691)

```diff
-         className: "LegalText",
-         children: [(0, GX.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: XX("homePage:privacyPolicy")
-         }), (0, GX.jsx)("p", {
-           children: (0, GX.jsxs)("em", {
-             children: ["Last updated: ", dX.h.toLocaleDateString()]
-           })
-         }), (0, GX.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, GX.jsx)("h2", {
-           children: "1. Who We Are"
-         }), (0, GX.jsx)("p", {
-           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
-         }), (0, GX.jsx)("p", {
-           children: "Whether you\u2019re a parent, guardian, or player, this document is designed to provide you with clear and straightforward information about our privacy practices. We\u2019re committed to providing a safe and enjoyable environment for our younger players whil … [truncated]
- ... (89 more removed lines; see GitHub link above)
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, BC.jsx)(hC.c, {
+           onClick: AD,
+           children: wC(null === PD ? "homePage:backToGames" : "shaderPackListing:backToSettings")
+         }), (0, BC.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, BC.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, BC.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: wC("shaderPackListing:title")
+             }), (0, BC.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, BC.jsx)("div", {
+                 className: AC()("ShaderPackBrowseSort", {
+                   Active: "explore" === HC.section
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1693-L1700` → after: `L285-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L285-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L285-L391) · [Before (L1693-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L1693-L1700)

```diff
-               })
-             }), (0, GX.jsx)("td", {
-               children: (0, GX.jsxs)("p", {
-                 children: ["AI Helper questions, game code and chats, as section ", CX, " describes"]
-               })
-             }), (0, GX.jsx)("td", {
-               children: (0, GX.jsx)("p", {
-                 children: "Runs the AI model that answers Super Bot.xd questions."
+               }), Object.keys(IC).map((CC => (0, BC.jsx)(hC.P, {
+                 active: HC.section === CC,
+                 onClick: () => {
+                   KD({
+                     section: CC
+                   })
+                 },
+                 children: wC(IC[CC])
+               }, CC)))]
+             }), !hD && (0, BC.jsx)("div", {
+               className: "ShaderPackBrowseDivider"
+             }), !hD && (0, BC.jsxs)("div", {
+               className: "ShaderPackBrowseSearch",
+               children: [(0, BC.jsx)("div", {
+                 className: "ShaderPackBrowseSearchIcon",
+                 children: (0, BC.jsx)(vC.b, {
+ ... (91 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1704-L1717` → after: `L395-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L395-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L395-L401) · [Before (L1704-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L1704-L1717)

```diff
-         }), (0, GX.jsx)("h3", {
-           children: "3.4 YouTube API Services"
-         }), (0, GX.jsxs)("p", {
-           children: ["Bloxd.io uses YouTube API Services to show YouTube videos, livestreams and Shorts from Bloxd creators on our homepage, and to find the YouTube channel that a creator links to their Bloxd profile. By using these features, you agree to be bound by the", " ", ( … [truncated]
-             href: "https://www.youtube.com/t/terms",
-             children: "YouTube Terms of Service"
-           }), "."]
-         }), (0, GX.jsxs)("p", {
-           children: ["YouTube API Services are provided by Google. Google\u2019s use of information is described in the Google Privacy Policy at", " ", (0, GX.jsx)("a", {
-             href: "http://www.google.com/policies/privacy",
-             children: "http://www.google.com/policies/privacy"
-           }), "."]
-         }), (0, GX.jsx)("p", {
-           children: "We only retrieve publicly available YouTube data: video titles, thumbnails, publish dates, view and live viewer counts and live status, and the channel ID for a YouTube handle a creator adds to their profile. We do not ask you to sign in with YouTube or Googl … [truncated]
+         }), (!hD || null !== vD) && (0, BC.jsx)("div", {
+           className: "ShaderPackBrowseScenes",
+           children: (0, BC.jsx)(dC.c, {
+             selected: eC,
+             onSelect: qC,
+             imageUrl: CC => null === vD ? null : (0, LC.q)(EC.clientSideServerUrls.s3Url, vD, CC, "thumb")
+           })
```

#### 20. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1719-L1808` → after: `L403-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L403-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/146.js#L403-L425) · [Before (L1719-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/146.js#L1719-L1808)

```diff
-           allowsPersonalizedAds: RX
-         }), (0, GX.jsx)("h2", {
-           children: "5. Security Measures"
-         }), (0, GX.jsx)("p", {
-           children: "We take the security of your data seriously. We implement various measures to ensure your personal information is protected and manage it according to applicable data protection laws."
-         }), (0, GX.jsx)("h3", {
-           children: "5.1 Technologies and Procedures"
-         }), (0, GX.jsxs)("ul", {
-           children: [(0, GX.jsx)("li", {
-             children: "We use encryption\xa0and other security technologies to safeguard your personal information during transmission and storage."
-           }), (0, GX.jsx)("li", {
-             children: "Our servers are hosted by trusted partners who apply high security standards to protect the data we store."
-           }), (0, GX.jsx)("li", {
-             children: "We regularly monitor our systems for potential vulnerabilities and use firewalls and anti-virus software to prevent unauthorized access."
-           })]
-         }), (0, GX.jsx)("h3", {
- ... (74 more removed lines; see GitHub link above)
+           results: gC,
+           loading: YC,
+           failed: pC,
+           onRetry: () => {
+             lD((CC => CC + 1))
+           },
+           view: HC,
+           previewView: eC
+         }), "listing" === (null === gC || void 0 === gC ? void 0 : gC.kind) && (0, BC.jsx)(QC.b, {
+           className: "ShaderPackBrowsePagination",
+           page: gC.page.pageNumber,
+           totalPages: gC.page.totalPages,
+           onSetPage: CC => {
+             VC((DC => {
+               (0, cC.l)(DC, CC)
+             }))
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L19` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/147.js#L4-L17) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/147.js#L4-L19)

```diff
-   7484: (XX, RX, CX) => {
-     CX.d(RX, {
-       WorldCodeAiChatGptNotice: () => cX,
-       WorldCodeAiDeepSeekNotice: () => LX,
-       e: () => AX,
-       h: () => iX,
-       j: () => oX
-     });
-     var fX = CX(1275),
-       aX = CX(7492),
-       nX = CX(1373);
-     const AX = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       oX = "https://openai.com/policies/terms-of-use/",
-       iX = "https://openai.com/policies/privacy-policy/";
- 
-     function LX() {
+   7803: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => KC
+     });
+     var oC = lC(1214),
+       aC = lC.n(oC),
+       PC = lC(1312),
+       AC = lC(1431);
+ 
+     function KC(CC) {
+       let {
+         item: DC,
+         className: lC
+       } = CC;
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L23-L31` → after: `L21-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/147.js#L21-L45) · [Before (L23-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/147.js#L23-L31)

```diff
-       return (0, nX.jsxs)(nX.Fragment, {
-         children: [XX("superBotXd:deepSeekNotice"), " ", (0, nX.jsx)(aX.c, {
-           href: AX,
-           children: XX("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
-     }
- 
-     function cX() {
+       return null === DC.renderId || DC.previewsOutdated ? (0, AC.jsx)("div", {
+         className: aC()("ShaderPackPreviewsNotice", lC),
+         children: (0, AC.jsx)("span", {
+           children: oC(null === DC.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
+     }
+   },
+   7819: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => vC
+     });
+     var oC = lC(1214),
+       aC = lC.n(oC),
+       PC = lC(7801),
+       AC = lC(1312),
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L35-L42` → after: `L49-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L49-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/147.js#L49-L72) · [Before (L35-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/147.js#L35-L42)

```diff
-       return (0, nX.jsxs)(nX.Fragment, {
-         children: [XX("aiHelperChatGpt:notice"), " ", (0, nX.jsx)(aX.c, {
-           href: oX,
-           children: XX("aiHelperChatGpt:terms")
-         }), " ", (0, nX.jsx)(aX.c, {
-           href: iX,
-           children: XX("aiHelperChatGpt:privacyPolicy")
-         })]
+       return (0, LC.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: PC.F.map((CC => {
+           const PC = oC(CC);
+           return (0, LC.jsxs)("button", {
+             type: "button",
+             "aria-pressed": CC === DC,
+             className: aC()("ShaderPackViewOption", {
+               Selected: CC === DC
+             }),
+             onClick: () => {
+               lC(CC)
+             },
+             children: [null !== PC && (0, LC.jsx)("img", {
+               src: PC,
+               alt: "",
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   7501: (XX, RX, CX) => {
+   43405: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/148.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/148.js#L6)

```diff
-       default: () => nX
+       ShaderPackCategory: () => TC
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L11` → after: `L8-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L8-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/148.js#L8-L105) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/148.js#L8-L11)

```diff
-     var fX = CX(1275),
-       aX = CX(1373);
- 
-     function nX() {
+     var oC = lC(81),
+       aC = lC(1767),
+       PC = lC(1700),
+       AC = lC(1763),
+       KC = lC(1312),
+       LC = lC(125),
+       vC = lC(22),
+       bC = lC(1885),
+       cC = lC(7851),
+       hC = lC(359),
+       kC = lC(7886),
+       QC = lC(7882),
+       rC = lC(7893),
+       yC = lC(7792),
+       iC = lC(6157),
+       XC = lC(6189),
+ ... (82 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L14-L16` → after: `L108-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L108-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/148.js#L108-L150) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/148.js#L14-L16)

```diff
-       } = (0, fX.E)();
-       return (0, aX.jsxs)("div", {
-         className: "LegalText",
+       } = (0, KC.E)(), [aC, AC] = (0, oC.useState)(null), [vC, bC] = (0, oC.useState)(null), [EC, nC] = (0, oC.useState)(null), [wC] = (0, oC.useState)(hC.o), [uC, jC] = (0, oC.useState)(!0), [SC, sC] = (0, oC.useState)(!1), {
+         loading: ZC,
+         error: TC,
+         setError: MC,
+         onFiles: IC
+       } = (0, RC.f)((async CC => {
+         const DC = await (0, cC.loadPageShaderPackCompiler)();
+         if (!DC) return void MC(lC("shaderPack:compilerUnavailable"));
+         bC(DC);
+         const oC = (0, kC.toStoredShaderPack)(CC, await (0, QC.i)(DC, CC.files));
+         await (0, kC.saveShaderPack)(oC, DC) ? (AC(oC), eC(aC, oC, DC)) : MC(lC("shaderPack:saveFailed"))
+       }));
+ 
+       function eC(CC, lC, oC) {
+         (function(CC, DC, lC, oC) {
+           return lC || xC(CC, oC) || xC(DC, oC)
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L18-L22` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/148.js#L152-L159) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/148.js#L18-L22)

```diff
-           className: "BloxdInformationHeader FullyFancyText",
-           children: XX("homePage:termsOfService")
-         }), (0, aX.jsx)("p", {
-           children: (0, aX.jsx)("em", {
-             children: "Last updated: July 15, 2025"
+           className: "ShaderPackIntro",
+           children: lC("shaderPack:intro")
+         }), (0, BC.jsx)(dC, {
+           to: yC.P,
+           className: "ShaderPackBrowseLink",
+           children: (0, BC.jsx)(PC.k, {
+             className: "ShaderPackBrowseButton",
+             children: lC("shaderPackListing:browse")
```

#### 6. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L24-L45` → after: `L161-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L161-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/148.js#L161-L196) · [Before (L24-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/148.js#L24-L45)

```diff
-         }), (0, aX.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these Terms … [truncated]
-         }), (0, aX.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, aX.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, aX.jsx)("h3", {
-           children: "2. Definitions"
-         }), (0, aX.jsx)("p", {
-           children: (0, aX.jsxs)("ul", {
-             children: [(0, aX.jsx)("li", {
-               children: '"Account" means the account you create to access the Services on Bloxd.io.'
-             }), (0, aX.jsx)("li", {
-               children: '"Company" refers to Bloxd LTD and its affiliates, subsidiaries, and associated entities.'
-             }), (0, aX.jsx)("li", {
-               children: '"Services" includes the Bloxd.io website, games, content, and related services provided by us.'
- ... (6 more removed lines; see GitHub link above)
+         }), !1 === EC && (0, BC.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: lC(wC ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
+         }), null !== TC && (0, BC.jsxs)("div", {
+           className: "ShaderPackCategoryError",
+           children: [lC("general:error"), ": ", TC]
+         }), aC && (0, BC.jsxs)("div", {
+           className: "SettingBox ShaderPackSummary",
+           children: [(0, BC.jsxs)("div", {
+             className: "ShaderPackSummaryHeader",
+             children: [(0, BC.jsxs)("div", {
+               children: [(0, BC.jsx)("div", {
+                 className: "ShaderPackName",
+                 children: aC.manifest.name
+               }), aC.manifest.author && (0, BC.jsx)("div", {
+                 className: "ShaderPackAuthor",
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L47-L96` → after: `L198-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/148.js#L198-L204) · [Before (L47-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/148.js#L47-L96)

```diff
-           })
-         }), (0, aX.jsx)("h3", {
-           children: "3. Age Requirements"
-         }), (0, aX.jsx)("p", {
-           children: "To use Bloxd.io, you must be at least 13 years old. If you are under 13, you need permission from a parent or guardian. By using our Services, you confirm that you meet this age or permission requirement."
-         }), (0, aX.jsx)("h3", {
-           children: "4. Account Creation and Security"
-         }), (0, aX.jsx)("p", {
-           children: (0, aX.jsxs)("ul", {
-             children: [(0, aX.jsx)("li", {
-               children: "Account Information: You agree to provide accurate and complete information when creating your account. You are responsible for keeping your account information secure and confidential."
-             }), (0, aX.jsx)("li", {
-               children: "Account Security: Notify us immediately if you suspect unauthorized access to your account. We are not liable for any loss or damage arising from your failure to secure your account."
-             })]
-           })
-         }), (0, aX.jsx)("h3", {
- ... (34 more removed lines; see GitHub link above)
+           }), (0, BC.jsx)(UC, {
+             stored: aC,
+             checking: SC,
+             webGpuUsable: EC,
+             changePending: (0, kC.isShaderPackChangePending)(),
+             compiler: vC,
+             t: lC
```

#### 8. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L98-L219` → after: `L206-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/148.js#L206-L209) · [Before (L98-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/148.js#L98-L219)

```diff
-         }), (0, aX.jsx)("h4", {
-           children: "Cheating and Unfair Play"
-         }), (0, aX.jsxs)("p", {
-           children: ["You may not make, use, share, or promote any cheats, hacks, bots, scripts, or other tools that change how the game works or give players an unfair advantage.", (0, aX.jsxs)("ul", {
-             children: [(0, aX.jsx)("li", {
-               children: "This includes trying to bypass any form of security - including, but not limited to, protections related to client integrity or gameplay action security."
-             }), (0, aX.jsx)("li", {
-               children: "It also includes trying to reverse engineer our game's code in any way, or trying to gain unauthorised access to our systems."
-             }), (0, aX.jsx)("li", {
-               children: "If you do any of these things, we may suspend or ban your account, and we reserve the right to take civil and/or criminal legal action for your actions harming our game, our players, and our business."
-             }), (0, aX.jsx)("li", {
-               children: "If you break these rules - like hacking, cheating, or trying to mess with our game or servers - you agree to pay us \xa325,000 for each violation. This is because it's hard to measure exactly how much damage those actions cause, and this amount is a fair  … [truncated]
-             }), (0, aX.jsx)("li", {
-               children: "These rules apply to everyone, whether or not you have a game account, and even if you used a bot or other automated tool to do it."
-             })]
-           })]
- ... (106 more removed lines; see GitHub link above)
+         }), (0, BC.jsx)(RC.b, {
+           busy: uC || ZC || SC,
+           disabled: uC || ZC || SC || !0 !== EC,
+           onFiles: IC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149];
+ export const ids = [149, 155, 156];
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/149.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/149.js#L4-L6)

```diff
-   7510: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       default: () => eX
+   43027: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => cC,
+       installListedShaderPack: () => bC
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L8-L35` → after: `L9-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L9-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/149.js#L9-L44) · [Before (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/149.js#L8-L35)

```diff
-     var fX = CX(1676),
-       aX = CX(1711),
-       nX = CX(4131),
-       AX = CX(3248),
-       oX = CX(1590),
-       iX = CX(1665),
-       LX = CX(1213),
-       cX = CX(58),
-       dX = CX(1482),
-       hX = CX(1373);
- 
-     function PX(XX) {
-       let {
-         iconName: RX,
-         iconCountPerGroup: CX,
-         animation: fX,
- ... (12 more removed lines; see GitHub link above)
+     var oC = lC(7801),
+       aC = lC(6206),
+       PC = lC(1321),
+       AC = lC(7851),
+       KC = lC(6198),
+       LC = lC(7886),
+       vC = lC(7882);
+     async function bC(CC) {
+       const DC = await (0, AC.loadPageShaderPackCompiler)();
+       if (null === DC) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const lC = await cC(CC, DC);
+       return "failed" === lC.kind ? lC : await (0, LC.saveShaderPack)(lC.stored, DC) ? ((0, LC.markShaderPackChangePending)(), lC) : {
+         kind: "failed",
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L37-L67` → after: `L46-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L46-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/149.js#L46-L79) · [Before (L37-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/149.js#L37-L67)

```diff
-         oX(XX)
-       }), [CX, aX]), (0, hX.jsx)("div", {
-         className: `IconShower IconShowerAnimation${fX} ${null!==nX&&void 0!==nX?nX:""}`,
-         children: Object.keys(AX).map((XX => AX[XX].map((CX => (0, hX.jsx)("div", {
-           className: `Icon IconGroup${XX}`,
-           style: {
-             left: CX.left,
-             animationDelay: CX.animationDelay
-           },
-           children: (0, hX.jsx)(dX.c, {
-             name: RX
-           })
-         }, CX.left)))))
-       })
-     }
-     var GX = CX(1275),
- ... (15 more removed lines; see GitHub link above)
+       }(CC);
+       if (null === lC) return {
+         kind: "failed",
+         reason: "download"
+       };
+       if (!(0, KC.i)(lC.apiVersion)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const AC = (0, aC.x)(lC.files);
+       if ("string" === typeof AC) return console.error(`A listed shader pack breaks the pack rules: ${AC}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const bC = await (0, vC.i)(DC, AC);
+       if (!1 === (null === bC || void 0 === bC ? void 0 : bC.ok)) return {
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L70-L107` → after: `L82-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L82-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/149.js#L82-L497) · [Before (L70-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/149.js#L70-L107)

```diff
-       const eX = CX ? aX.c[CX] : null,
-         bX = CX ? nX.n[(0, AX.h)(CX)] : null,
-         QX = void 0 !== (null === eX || void 0 === eX ? void 0 : eX.characterSet) || null !== eX && void 0 !== eX && eX.singleItem ? eX.displayName : `${null!==(XX=null===eX||void 0===eX?void 0:eX.displayName)&&void 0!==XX?XX:CX} Pack`,
-         TX = Date.now(),
-         uX = RX((0, NX.p)(TX).nameKey),
-         jX = eX ? `Your ${QX} is Ready!` : `Welcome To ${uX}!`,
-         SX = eX ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
-         zX = eX ? !cX.getOwnedCosmeticPacks().includes(CX) : !(0, NX.g)(cX.getPlayerRanks(), TX),
-         WX = eX ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${uX} instantly, but it could take up to an hour to apply. If you don't have ${uX} after an hour,  … [truncated]
-       return (0, hX.jsxs)("div", {
-         className: "PurchaseWelcome AnimFadeInScaleUp",
-         children: [bX && (0, hX.jsx)(bX, {}), !eX && (0, hX.jsx)(PX, {
-           iconName: "bolt",
-           iconCountPerGroup: 10,
-           animation: "Fall",
-           midShowerStart: !0,
- ... (22 more removed lines; see GitHub link above)
+     }
+   },
+   54159: (CC, DC, lC) => {
+     lC.d(DC, {
+       followListingUpdates: () => hC
+     });
+     var oC = lC(235),
+       aC = lC(22),
+       PC = lC(1750),
+       AC = lC(1237),
+       KC = lC(7851),
+       LC = lC(6198),
+       vC = lC(43027),
+       bC = lC(7886);
+     const cC = ["apiVersion", "invalid", "errors"];
+     async function hC(CC, DC) {
+ ... (400 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/150.js#L4-L89) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/150.js#L4)

```diff
-   7519: (XX, RX, CX) => {
+   54621: (CC, DC, lC) => {
+     lC.d(DC, {
+       startHarnessShaderPack: () => cC
+     });
+     var oC = lC(7801),
+       aC = lC(6206),
+       PC = lC(7874),
+       AC = lC(7851),
+       KC = lC(6198),
+       LC = lC(41335),
+       vC = lC(7869),
+       bC = lC(7882);
+     async function cC(CC, DC) {
+       const {
+         stored: lC,
+         info: cC
+ ... (70 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L6` → after: `L91-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L91-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/150.js#L91-L104) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/150.js#L6)

```diff
-       default: () => hX
+       forgetShaderPackActiveHint: () => sC,
+       isOtherApiVersion: () => uC,
+       isShaderPackActive: () => EC,
+       isShaderPackChangePending: () => wC,
+       markShaderPackChangePending: () => nC,
+       pageShaderPackValidationVersion: () => jC,
+       reconcileStoredShaderPackHint: () => BC,
+       removeShaderPack: () => RC,
+       replaceShaderPack: () => yC,
+       saveShaderPack: () => rC,
+       shaderPackNeedsCheck: () => SC,
+       storedPackOutcome: () => xC,
+       storedShaderPackFiles: () => hC,
+       toStoredShaderPack: () => cC
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L16` → after: `L106-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L106-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/150.js#L106-L152) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/150.js#L8-L16)

```diff
-     var fX = CX(1479),
-       aX = CX(58),
-       nX = CX(115),
-       AX = CX(1676),
-       oX = CX(1317),
-       iX = CX(381),
-       LX = CX(710);
-     const cX = new URL(oX.m[iX.d.PRODUCTION]).origin;
-     var dX = CX(1373);
+     var oC = lC(6206),
+       aC = lC(6198),
+       PC = lC(46),
+       AC = lC(4965),
+       KC = lC(7893),
+       LC = lC(7869);
+     const vC = "shaderPackChangePending";
+     let bC = null;
+ 
+     function cC(CC, DC, lC) {
+       return {
+         manifest: CC.manifest,
+         files: (0, oC.A)(CC.files),
+         validation: DC,
+         ...lC && {
+           listing: lC
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L19-L25` → after: `L155-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L155-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/150.js#L155-L290) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/150.js#L19-L25)

```diff
-       const XX = (0, AX.x)();
-       return (0, aX.useEffect)((() => {
-         const RX = nX.currentUrl.getSearchParam("code");
-         nX.currentUrl.removeSearchParam("code"), null === RX && (console.error("No authorization code found in the URL"), window.close());
-         const CX = {
-           type: `oauth_authentication_${XX.providerName}`,
-           code: RX
+       return QC(XC)
+     }
+ 
+     function EC(CC, DC) {
+       return "active" === xC(CC, DC).kind
+     }
+ 
+     function xC(CC, DC) {
+       var lC;
+       return null === CC ? {
+         kind: "none",
+         reason: "nothingStored"
+       } : uC(CC) ? {
+         kind: "none",
+         reason: "otherApiVersion"
+       } : !1 !== (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) || CC.validation.fromRecheck ? null === DC ? {
+ ... (120 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L27-L41` → after: `L292-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L292-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/150.js#L292-L381) · [Before (L27-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/150.js#L27-L41)

```diff
-         for (const XX of (aX = window.location.origin) === cX ? [aX, `https://${LX.b}`] : [aX]) {
-           var fX;
-           null === (fX = window.opener) || void 0 === fX || fX.postMessage(CX, XX)
-         }
-         var aX;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, dX.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, dX.jsx)(fX.c, {
-           showFace: !0,
-           loading: !0
-         })
-       })
+       return await (0, oC.replaceShaderPack)(CC, AC, DC) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AC
+     }
+ 
+     function vC(CC, DC, lC) {
+       return {
+         headerVersion: (0, oC.pageShaderPackValidationVersion)(CC),
+         ok: 0 === DC.length,
+         errors: DC.slice(0, AC),
+         moreErrors: Math.max(0, DC.length - AC),
+         offInStrict: lC
+       }
+     }
+   },
+   7801: (CC, DC, lC) => {
+     lC.d(DC, {
+       C: () => KC,
+ ... (74 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [151];
+ export const ids = [151, 223, 224];
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L4-L6)

```diff
-   7524: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       default: () => kX
+   35825: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L8-L32` → after: `L8-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L8-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L8-L366) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L8-L32)

```diff
-     var fX = CX(58),
-       aX = CX(1676),
-       nX = CX(1189),
-       AX = CX.n(nX),
-       oX = CX(381),
-       iX = CX(7536),
-       LX = CX(1482),
-       cX = CX(1665),
-       dX = CX(5251),
-       hX = CX(1590),
-       PX = CX(4354),
-       GX = CX(5258),
-       NX = CX(1860),
-       eX = CX(5248),
-       bX = CX(1213),
-       QX = CX(23),
- ... (9 more removed lines; see GitHub link above)
+     var oC = lC(382),
+       aC = lC(35833);
+ 
+     function PC(CC, DC, lC) {
+       const PC = Object.entries(DC).sort(((CC, DC) => DC[1] - CC[1])),
+         AC = (0, oC.xb)(CC);
+       AC.push(CC ? "\n\n" : "\n");
+       for (const [aC, QC] of PC) {
+         var KC, LC, vC;
+         const CC = null !== (KC = null === lC || void 0 === lC || null === (LC = lC[aC]) || void 0 === LC ? void 0 : LC.icon) && void 0 !== KC ? KC : `${aC} Enchantment`;
+         AC.push({
+           icon: CC,
+           style: {
+             fontSize: "1.5rem"
+           }
+         }), AC.push({
+ ... (343 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L36-L39` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L370) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L36-L39)

```diff
-         pack: RX,
-         view: CX,
-         favourite: fX,
-         notice: aX
+         text: DC
```

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L42-L45` → after: `L373-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L373-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L373-L402) · [Before (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L42-L45)

```diff
-         width: nX,
-         height: oX
-       } = iX.w.thumb, {
-         live: dX
+         t: lC
+       } = (0, PC.E)(), [oC, vC] = (0, AC.g)();
+       return (0, LC.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, LC.jsx)("div", {
+           className: "CopyTextRowText",
+           children: DC
+         }), (0, LC.jsx)(KC.f, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             (0, aC.b)(DC).catch((CC => {
+               console.error("Failed to copy text:", CC)
+             })), vC()
+           },
+           disabled: oC,
+           children: lC(oC ? "general:copied" : "general:copy")
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L47-L48` → after: `L404-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L404-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L404-L416) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L47-L48)

```diff
-       return (0, pX.jsx)("div", {
-         className: "ShaderPackCard",
+       const {
+         requestedGameNameWithVariation: oC,
+         lobbyName: aC,
+         shownLobbyName: PC
+       } = (0, QC.g)("connectedGame"), AC = (0, hC.d)(oC, aC, !1);
+       return kC.featureFlags.canUseInviteLinks && (0, LC.jsx)(cC.e, {
+         className: "InviteLinkBoxBackgroundScreen",
+         show: DC,
+         close: lC,
+         padShowsHud: !0,
+         togglePointerLock: !1,
+         globallyUniqueKey: "InviteLinkBox",
+         doGameplayStartStopOnShow: !0,
```

#### 7. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L50-L79` → after: `L418-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L418-L429) · [Before (L50-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L50-L79)

```diff
-           className: "ShaderPackCardTile",
-           children: [(0, pX.jsxs)(cX.LinkPreserveSearch, {
-             to: (0, ZX.N)(RX.packId),
-             className: "ShaderPackCardLink",
-             children: [dX && (0, pX.jsx)("img", {
-               className: "ShaderPackCardImage",
-               src: (0, iX.A)(uX.clientSideServerUrls.s3Url, dX, CX, "thumb"),
-               width: nX,
-               height: oX,
-               loading: "lazy",
-               alt: "",
-               draggable: !1
-             }), dX && (0, pX.jsx)(JX.b, {
-               item: dX
-             }), !dX && (0, pX.jsx)("div", {
-               className: "ShaderPackCardImage ShaderPackCardImagePending",
- ... (14 more removed lines; see GitHub link above)
+           className: "InviteLinkBox AnimFadeInScaleUp",
+           children: [(0, LC.jsx)("div", {
+             className: "InviteLinkBoxHeader SmallTextBold",
+             children: "Invite Friends"
+           }), (0, LC.jsxs)("div", {
+             className: "InviteLinkBoxDescription SmallTextLight",
+             children: [(0, LC.jsx)("div", {
+               className: "InviteLinkBoxSubheader SmallTextBold",
+               children: '"Join Lobby Name" Button Info'
+             }), "Game: ", null === AC ? (0, LC.jsx)(rC.e, {}) : AC, (0, LC.jsx)("br", {}), "Lobby Name: ", PC, (0, LC.jsx)("br", {}), (0, LC.jsx)("br", {}), (0, LC.jsx)("br", {}), (0, LC.jsx)("div", {
+               className: "InviteLinkBoxSubheader SmallTextBold",
+               children: "Link"
```

#### 8. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L81-L93` → after: `L431-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L431-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L431-L629) · [Before (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L81-L93)

```diff
-           }), dX && (0, pX.jsxs)("div", {
-             className: "ShaderPackCardStats",
-             children: [(0, pX.jsxs)("div", {
-               className: "ShaderPackCardUses SmallTextBold",
-               children: [(0, pX.jsx)(LX.c, {
-                 name: "download"
-               }), (0, WX.H)(dX.downloads)]
-             }), fX && (0, pX.jsx)(hX.u, {
-               onClick: fX.onToggle,
-               isLiked: !0 === fX.isFavourite,
-               isLoading: null === fX.isFavourite
-             })]
-           })]
+           }), (0, LC.jsx)(iC, {})]
+         })
+       })
+     }
+ 
+     function iC() {
+       var CC;
+       const DC = null !== (CC = XC(kC.featureFlags.canUseInviteLinks)) && void 0 !== CC ? CC : "Loading Link...";
+       return kC.featureFlags.canUseInviteLinks && (0, LC.jsx)(vC, {
+         text: DC
+       })
+     }
+ 
+     function XC(CC) {
+       const [DC, lC] = (0, oC.useState)(null);
+       return (0, oC.useEffect)((() => {
+ ... (183 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L97` → after: `L633-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L633-L637) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L97)

```diff
-     var VX = CX(7553);
+ 
+     function qC() {
+       const CC = (0, PC.h)("matchReplay");
+       return null !== CC && (0, hC.b)(CC.key) ? null : CC
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L101-L106` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L641-L643) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L101-L106)

```diff
-         results: RX,
-         loading: CX,
-         failed: fX,
-         onRetry: aX,
-         view: nX,
-         previewView: oX
+         offer: DC,
+         close: lC,
+         escHint: oC = !1
```

#### 11. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L110` → after: `L647-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L647-L649) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L110)

```diff
-       } = (0, SX.E)(), LX = (0, VX.l)(), cX = Date.now(), dX = null === RX ? 0 : "owned" === RX.kind ? RX.packs.length : RX.page.results.length;
+       } = (0, LC.E)(), PC = (0, iC.k)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
+         isTouchScreen: bC
+       } = (0, vC.n)(["isTouchScreen"]);
```

#### 12. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L112-L122` → after: `L651-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L651-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L651-L661) · [Before (L112-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L112-L122)

```diff
-         className: AX()("ShaderPackBrowseResults", {
-           Loading: CX && null !== RX
-         }),
-         children: [CX && null === RX && (0, pX.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, pX.jsx)(zX.c, {})
-         }), fX && (0, pX.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [iX("shaderPackListing:loadFailed"), (0, pX.jsx)(hX.d, {
-             onClick: aX,
-             children: iX("general:tryAgain")
+         className: "MatchReplayCard",
+         children: [null !== DC.play && (0, sC.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, sC.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: aC("postMatch:playOfTheGame", {
+               name: DC.play.name
+             })
+           }), (0, sC.jsx)("div", {
+             className: "MatchReplayCardPlay SmallTextLight",
+             children: rC(DC.play, aC)
```

#### 13. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L124-L152` → after: `L663-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L663-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L663-L681) · [Before (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L124-L152)

```diff
-         }), "listing" === (null === RX || void 0 === RX ? void 0 : RX.kind) && dX > 0 && (0, pX.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: RX.page.results.map((XX => (0, pX.jsx)(BX, {
-             pack: {
-               packId: XX.packId,
-               name: XX.name,
-               live: XX
-             },
-             view: oX,
-             favourite: {
-               isFavourite: LX.isFavourite(XX.packId),
-               onToggle: () => {
-                 LX.toggle(XX.packId)
-               }
-             }
-           }, XX.packId)))
- ... (13 more removed lines; see GitHub link above)
+         }), (0, sC.jsxs)(AC.h, {
+           className: "MatchReplayCardWatch",
+           onClick: () => {
+             (0, hC.g)(DC.key).catch(kC.e)
+           },
+           analyticsClick: {
+             id: "post_match.watch_replay"
+           },
+           touchPressOn: "pointerup",
+           children: [oC && PC && !bC && (0, sC.jsx)("div", {
+             className: "KeyboardButtonRepresentation MatchReplayCardKey",
+             children: "Esc"
+           }), (0, sC.jsx)(KC.b, {
+             name: "play"
+           }), " ", null !== DC.play ? aC("postMatch:watch") : aC("postMatch:watchMatch")]
+         }), void 0 !== lC && (0, sC.jsx)(AC.i, {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L158` → after: `L702-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L702-L704) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L158)

```diff
-       return "mine" === XX.section ? "shaderPackListing:noOwnPacks" : (0, ZX.p)(XX) ? "general:noResults" : "favourites" === XX.section ? "shaderPackListing:noFavourites" : "general:noResults"
+       CC !== PC && (PC = CC, AC.forEach((DC => {
+         DC(CC)
+       })))
```

#### 15. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L160-L165` → after: `L706-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L706-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L706-L715) · [Before (L160-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L160-L165)

```diff
-     var FX = CX(7561);
-     const xX = 24,
-       yX = {
-         favourites: "general:favourites",
-         mine: "shaderPackListing:mine"
-       };
+   },
+   35802: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => vC
+     });
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(2256),
+       KC = lC(1431);
```

#### 16. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L167-L175` → after: `L717-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L717-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L717-L726) · [Before (L167-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L167-L175)

```diff
-     function kX() {
-       var XX, RX, CX, nX;
-       const {
-         t: zX
-       } = (0, SX.E)(), WX = (0, cX.useNavigatePreserveSearch)(), JX = (0, aX.r)(), {
-         userContext: BX,
-         isUserContextUpdating: UX
-       } = (0, bX.e)(), [kX, mX] = (0, VX.h)(), [vX, KX] = (0, VX.e)(), qX = (0, fX.useRef)(!1), [lX, YX] = (0, dX.l)(), DX = (0, ZX.A)(lX), [IX, wX] = (0, fX.useState)(null !== (XX = DX.searchQuery) && void 0 !== XX ? XX : ""), HX = (0, fX.useRef)(null), {
-         searchQuery: sX
+     function LC(CC) {
+       const DC = Math.floor(CC / 3600),
+         lC = Math.floor(CC % 3600 / 60),
+         oC = Math.floor(CC % 60),
+         aC = `${lC.toString().padStart(2,"0")}:${oC.toString().padStart(2,"0")}`;
+       return DC > 0 ? `${DC}:${aC}` : aC
+     }
+     const vC = (0, oC.memo)((function(CC) {
+       let {
+         className: DC
```

#### 17. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L177-L180` → after: `L728-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L728-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L728-L773) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L177-L180)

```diff
-       (0, fX.useEffect)((() => {
-         wX(null !== sX && void 0 !== sX ? sX : ""), HX.current && (HX.current.value = null !== sX && void 0 !== sX ? sX : "")
-       }), [sX]);
-       const [OX, gX] = (0, fX.useState)(null), [EX, tX] = (0, fX.useState)(!1), [rX, XR] = (0, fX.useState)(!1), [RR, CR] = (0, fX.useState)(0), fR = (0, fX.useRef)(0), aR = JSON.stringify(DX), nR = (0, ZX.i)();
+       const {
+         recording: lC,
+         clipping: oC,
+         seconds: aC
+       } = (0, AC.g)("replayRecorder");
+       return lC || oC ? (0, KC.jsxs)("div", {
+         className: PC()("RecordingIndicator", {
+           RecordingIndicatorClipping: !lC
+         }, DC),
+         "data-camera-keeper": "",
+         children: [(0, KC.jsx)("span", {
+           className: "RecordingIndicatorDot"
+         }), (0, KC.jsx)("span", {
+           className: "RecordingIndicatorLabel",
+           children: lC ? "REC" : "CLIP"
+         }), lC && (0, KC.jsx)("span", {
+ ... (30 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L182-L187` → after: `L775-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L775-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L775-L782) · [Before (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L182-L187)

```diff
-       function AR() {
-         null !== nR ? (WX(nR), QX.d.set({
-           openEverythingMenuName: oX.p.SETTINGS,
-           openSettingsCategory: "VG"
-         })) : WX("/")
-       }
+     function AC(CC, DC, lC) {
+       var PC;
+       console.error(DC), oC.NotificationProvider.showAlertPopup({
+         title: CC,
+         subtitle: null !== (PC = (0, aC.n)(DC)) && void 0 !== PC ? PC : lC,
+         confirmText: "OK"
+       })
+     }
```

#### 19. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L189-L191` → after: `L784-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L784-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L784-L978) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L189-L191)

```diff
-       function oR(XX) {
-         YX((RX => {
-           (0, ZX._)(RX, {
+     function KC(CC) {
+       AC(PC, CC, aC.d.cantOpen.text)
+     }
+   },
+   35930: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => hC,
+       c: () => cC,
+       e: () => kC
+     });
+     var oC = lC(81),
+       aC = lC(2215),
+       PC = lC(35934),
+       AC = lC(382);
+     const KC = "Someone";
+     class LC {
+ ... (179 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L193-L195` → after: `L980-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L980-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L980-L997) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L193-L195)

```diff
-             pageNumber: 1,
-             ...XX
-           })
+             jc: CC.jc - DC
+           })));
+           return {
+             ...CC,
+             moments: oC
+           }
+         }(CC, DC.start, DC.end)), DC.found);
+         this.shown = {
+           replayId: CC,
+           scan: DC,
+           crops: lC,
+           moments: aC,
+           openedMark: oC
+         }, this.changed()
+       }
+       changed() {
+ ... (2 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L199-L205` → after: `L1032-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1032-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L1032-L1108) · [Before (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L199-L205)

```diff
-       function iR() {
-         const XX = IX.trim() || null;
-         oR({
-           searchQuery: XX,
-           ...null !== XX && !qX.current && (0, ZX.k)(DX) && {
-             withFeatures: [],
-             withoutFeatures: []
+     function kC(CC) {
+       const [, DC] = (0, oC.useReducer)((CC => CC + 1), 0);
+       (0, oC.useEffect)((() => (DC(), bC.subscribe(DC))), []), (0, oC.useEffect)((() => {
+         bC.noteReplayId(CC)
+       }), [CC]);
+       const lC = bC.momentsFor(CC),
+         aC = bC.openedMarkFor(CC),
+         PC = bC.scopeFor(CC),
+         AC = null === lC || null === lC.me ? "all" : null !== PC && void 0 !== PC ? PC : lC.ownRecording ? "me" : "all",
+         vC = (0, oC.useMemo)((() => null === lC ? [] : function(CC, DC) {
+           const lC = new LC(CC, null === CC.me ? "all" : DC);
+           return CC.moments.filter((CC => lC.shows(CC))).map((CC => lC.marker(CC)))
+         }(lC, AC)), [lC, AC]),
+         cC = (0, oC.useCallback)((DC => {
+           null !== CC && bC.chooseScope(CC, DC)
+         }), [CC]);
+ ... (61 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L208-L215` → after: `L1161-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1161-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L1161-L1250) · [Before (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L208-L215)

```diff
-       }(0, eX.b)(AR), (0, VX.b)(), (0, fX.useEffect)((() => {
-         if (UX) return;
-         const XX = ++fR.current,
-           RX = JSON.parse(aR);
-         tX(!0), XR(!1), async function(XX) {
-           if ("mine" === XX.section) return {
-             kind: "owned",
-             packs: await TX.b.getOwnedShaderPacks(BX)
+       });
+       const bC = Math.max(0, Math.min(1, oC));
+       return (0, PC.jsxs)("span", {
+         className: vC,
+         role: "progressbar",
+         "aria-valuemin": 0,
+         "aria-valuemax": 100,
+         "aria-valuenow": Math.round(100 * bC),
+         children: [(0, PC.jsxs)("svg", {
+           className: "SeasonPassTierNodeRing",
+           viewBox: "0 0 56 56",
+           "aria-hidden": "true",
+           children: [(0, PC.jsx)("circle", {
+             className: "SeasonPassTierNodeRingEdge",
+             cx: "28",
+             cy: "28",
+ ... (74 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L217-L228` → after: `L1252-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1252-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L1252-L1450) · [Before (L217-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L217-L228)

```diff
-           const RX = "favourites" === XX.section,
-             CX = RX && (0, ZX.k)(XX),
-             fX = await TX.b.getShaderPacks(BX, {
-               sort: RX ? ZX.e : XX.sort,
-               features: CX ? [] : XX.withFeatures,
-               withoutFeatures: CX ? [] : XX.withoutFeatures,
-               searchQuery: XX.searchQuery,
-               pageNumber: XX.pageNumber,
-               pageSize: xX,
-               onlyFavourites: RX,
-               banned: (0, ZX.l)(BX) ? (0, ZX.c)(XX.banned) : void 0
-             });
+         oC();
+         const aC = new ResizeObserver(oC);
+         return aC.observe(CC), DC && aC.observe(DC), lC && aC.observe(lC), () => {
+           aC.disconnect()
+         }
+       }), [CC, DC]), lC
+     }
+     const cC = `.InGameUi .${LC}`,
+       hC = [cC, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       kC = 1e3;
+ 
+     function QC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC,
+         lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const [aC, LC] = (0, oC.useState)(null);
+       return (0, oC.useLayoutEffect)((() => {
+ ... (183 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L230-L231` → after: `L1452-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L1452-L1453) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L230-L231)

```diff
-             kind: "listing",
-             page: fX
+             outcome: "refused",
+             blanks: lC
```

#### 25. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L233-L234` → after: `L1455-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1455-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L1455-L1482) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L233-L234)

```diff
-         }(RX).then((RX => {
-           fR.current === XX && gX(RX)
+         }((async () => {
+           const {
+             width: CC,
+             height: DC,
+             scale: lC
+           } = function(CC, DC, lC) {
+             const oC = Math.max(1, CC),
+               aC = Math.max(1, DC),
+               PC = Math.min(Math.max(1, lC), Math.sqrt(cC / (oC * aC)));
+             return {
+               width: Math.round(oC * PC),
+               height: Math.round(aC * PC),
+               scale: PC
+             }
+           }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
+           return (await aC.devTools.capturePhoto(CC, DC, {
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L236-L238` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L1484) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L236-L238)

```diff
-           fR.current === XX && (console.error("Failed to get shader packs", RX), gX(null), XR(!0))
-         })).finally((() => {
-           fR.current === XX && tX(!1)
+           console.warn("Screenshot mode: couldn't report a blank photo", CC)
```

#### 27. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L240-L424` → after: `L1486-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1486-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L1486-L1546) · [Before (L240-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L240-L424)

```diff
-       }), [aR, BX, UX, RR]);
-       const [LR, cR] = (0, fX.useState)(null), dR = null !== (CX = null === (nX = ("listing" === (null === OX || void 0 === OX ? void 0 : OX.kind) ? OX.page.results : (null !== (RX = null === OX || void 0 === OX ? void 0 : OX.packs) && void 0 !== RX ? RX : []).flatMap((XX => XX.l … [truncated]
-       (0, fX.useEffect)((() => {
-         null !== dR && cR(dR)
-       }), [dR]);
-       const hR = "mine" === DX.section,
-         PR = (0, ZX.l)(BX),
-         GR = XX => {
-           "explore" !== DX.section && (XX.stopPropagation(), XX.preventDefault(), oR({
-             section: "explore"
-           }))
-         };
-       return (0, pX.jsxs)("div", {
-         className: "ShaderPackBrowse AnimFadeIn",
-         children: [(0, pX.jsx)(hX.b, {
-           onClick: AR,
- ... (169 more removed lines; see GitHub link above)
+       }
+       switch (DC.outcome) {
+         case "saved":
+           return new File([DC.blob], function(CC) {
+             const DC = CC => String(CC).padStart(2, "0"),
+               lC = `${CC.getFullYear()}${DC(CC.getMonth()+1)}${DC(CC.getDate())}`,
+               oC = `${DC(CC.getHours())}${DC(CC.getMinutes())}${DC(CC.getSeconds())}`;
+             return `bloxd-${lC}-${oC}.${bC.b}`
+           }(new Date), {
+             type: bC.e
+           });
+         case "refused":
+           throw new QC(DC.blanks);
+         case "failed":
+           throw DC.error
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L426-L427` → after: `L1548-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1548-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/151.js#L1548-L1869) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/151.js#L426-L427)

```diff
-         })]
-       })
+         }
+       } catch (lC) {
+         const CC = lC instanceof KC.e && 435 === lC.httpCode && ("object" === typeof(DC = lC.responseBody) && null !== DC && DC.reason === oC.reason) ? cC.d.matchNotKept : cC.d.matchDownloadFailed;
+         throw new Error(CC.text, {
+           cause: lC
+         })
+       } finally {
+         (0, cC.h)(cC.d.matchDownloading)
+       }
+       var DC
+     }
+   },
+   35696: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => oC
+     });
+ ... (306 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152];
+ export const ids = [152, 155, 156];
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L4)

```diff
-   7544: (XX, RX, CX) => {
+   7841: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L6)

```diff
-       b: () => oX
+       e: () => AC
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L8` → after: `L8-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L8-L58) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L8)

```diff
-     var fX = CX(1189),
+     var oC = lC(6189),
+       aC = lC(1431);
+     const PC = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel"
+     };
+ 
+     function AC(CC) {
+       let {
+         diagnostics: DC,
+         more: lC = 0,
+         t: AC
+       } = CC;
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L10-L11` → after: `L60-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L60-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L60-L189) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L10-L11)

```diff
-       nX = CX(1275),
-       AX = CX(1373);
+       AC = lC(6126),
+       KC = lC(1572),
+       LC = lC(1581),
+       vC = lC(1312),
+       bC = lC(6206),
+       cC = lC(6198),
+       hC = lC(4609);
+     const kC = 33554432,
+       QC = 1024,
+       rC = 65536;
+     async function yC(CC) {
+       const DC = (0, hC.r)(CC);
+       if (DC) {
+         if (DC.size > kC) throw new hC.c("shaderPack:loadZipTooBig", {
+           megabytes: String(kC / 1048576)
+         });
+ ... (114 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L15-L16` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L193-L195) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L15-L16)

```diff
-         item: RX,
-         className: CX
+         busy: DC,
+         disabled: lC,
+         onFiles: oC
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20-L45` → after: `L199-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L199-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L199-L240) · [Before (L20-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L20-L45)

```diff
-       } = (0, nX.E)();
-       return null === RX.renderId || RX.previewsOutdated ? (0, AX.jsx)("div", {
-         className: aX()("ShaderPackPreviewsNotice", CX),
-         children: (0, AX.jsx)("span", {
-           children: fX(null === RX.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
-     }
-   },
-   7561: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => LX
-     });
-     var fX = CX(1189),
-       aX = CX.n(fX),
-       nX = CX(7536),
- ... (10 more removed lines; see GitHub link above)
+       } = (0, vC.E)(), {
+         getRootProps: bC,
+         getInputProps: cC,
+         isDragActive: hC,
+         open: kC
+       } = (0, AC.d)({
+         onDrop: oC,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: lC
+       });
+       return (0, xC.jsxs)("div", {
+         ...bC({
+           className: PC()("ShaderPackDropZone", {
+             ActiveDrag: hC,
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L48-L73` → after: `L243-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L243-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L243-L260) · [Before (L48-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L48-L73)

```diff
-       } = (0, AX.E)();
-       return (0, iX.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: nX.I.map((XX => {
-           const nX = fX(XX);
-           return (0, iX.jsxs)("button", {
-             type: "button",
-             "aria-pressed": XX === RX,
-             className: aX()("ShaderPackViewOption", {
-               Selected: XX === RX
-             }),
-             onClick: () => {
-               CX(XX)
-             },
-             children: [null !== nX && (0, iX.jsx)("img", {
-               src: nX,
- ... (10 more removed lines; see GitHub link above)
+       } = (0, vC.E)(), [lC, aC] = (0, oC.useState)(!1), [PC, AC] = (0, oC.useState)(null), KC = (0, oC.useRef)(!1);
+       return {
+         loading: lC,
+         error: PC,
+         setError: AC,
+         onFiles: async function(lC) {
+           if (!KC.current) {
+             KC.current = !0, aC(!0), AC(null);
+             try {
+               await CC(await yC(lC))
+             } catch (oC) {
+               oC instanceof hC.c ? AC((0, RC.k)(DC, oC.translationKey, oC.params)) : (console.error("Failed to load the shader pack", oC), AC(DC("shaderPack:unexpectedError")))
+             } finally {
+               KC.current = !1, aC(!1)
+             }
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L76-L81` → after: `L263-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L263-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L263-L278) · [Before (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L76-L81)

```diff
-   7553: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => hX,
-       e: () => PX,
-       h: () => dX,
-       l: () => GX
+   7886: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       forgetShaderPackActiveHint: () => sC,
+       isOtherApiVersion: () => uC,
+       isShaderPackActive: () => EC,
+       isShaderPackChangePending: () => wC,
+       markShaderPackChangePending: () => nC,
+       pageShaderPackValidationVersion: () => jC,
+       reconcileStoredShaderPackHint: () => BC,
+       removeShaderPack: () => RC,
+       replaceShaderPack: () => yC,
+       saveShaderPack: () => rC,
+       shaderPackNeedsCheck: () => SC,
+       storedPackOutcome: () => xC,
+       storedShaderPackFiles: () => hC,
+       toStoredShaderPack: () => cC
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L83-L90` → after: `L280-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L280-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L280-L326) · [Before (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L83-L90)

```diff
-     var fX = CX(58),
-       aX = CX(7536),
-       nX = CX(1649),
-       AX = CX(7529),
-       oX = CX(7558),
-       iX = CX(1213);
-     const LX = "shaderPackListingView",
-       cX = "shaderPackListingFilterOpen";
+     var oC = lC(6206),
+       aC = lC(6198),
+       PC = lC(46),
+       AC = lC(4965),
+       KC = lC(7893),
+       LC = lC(7869);
+     const vC = "shaderPackChangePending";
+     let bC = null;
+ 
+     function cC(CC, DC, lC) {
+       return {
+         manifest: CC.manifest,
+         files: (0, oC.A)(CC.files),
+         validation: DC,
+         ...lC && {
+           listing: lC
+ ... (31 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L93-L206` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L329-L330) · [Before (L93-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L93-L206)

```diff
-       var XX;
-       const [RX, CX] = (0, oX.b)(LX, aX.I[0]);
-       return [null !== (XX = aX.I.find((XX => XX === RX))) && void 0 !== XX ? XX : aX.I[0], CX]
-     }
- 
-     function hX() {
-       (0, fX.useEffect)((() => () => {
-         window.location.pathname.startsWith(AX.L) || (0, AX.h)()
-       }), [])
-     }
- 
-     function PX() {
-       return (0, oX.b)(cX, !1)
-     }
- 
-     function GX() {
- ... (98 more removed lines; see GitHub link above)
+       return QC(XC)
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L209-L249` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L333) · [Before (L209-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L209-L249)

```diff
-       return XX.withFeatures.includes(RX) ? "with" : XX.withoutFeatures.includes(RX) ? "without" : null
-     }
- 
-     function bX(XX) {
-       return null === XX ? "with" : "with" === XX ? "without" : null
-     }
- 
-     function QX(XX) {
-       return "with" === XX ? "only" : null === XX ? "include" : void 0
-     }
- 
-     function TX(XX, RX) {
-       const CX = eX(XX, RX),
-         fX = XX => XX.filter((XX => XX !== RX));
-       return {
-         withFeatures: null === CX ? [...XX.withFeatures, RX] : fX(XX.withFeatures),
- ... (25 more removed lines; see GitHub link above)
+       return "active" === xC(CC, DC).kind
```

#### 13. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L254-L353` → after: `L338-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L338-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L338-L375) · [Before (L254-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L254-L353)

```diff
-       const fX = FX(RX);
-       (0, nX.h)(XX, uX, "explore" === RX.section ? null : RX.section), (0, nX.h)(XX, jX, RX.sort === ZX ? null : RX.sort), (0, nX.h)(XX, SX, fX === JX ? null : fX), (0, nX.h)(XX, zX, RX.searchQuery), (0, nX.h)(XX, WX, null !== (CX = QX(RX.banned)) && void 0 !== CX ? CX : null), ( … [truncated]
-     }
- 
-     function VX(XX) {
-       const RX = new URLSearchParams;
-       return BX(RX, {
-         section: "explore",
-         sort: ZX,
-         withFeatures: "strict" === XX ? [XX] : [XX, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${AX}?${RX.toString()}`
-     }
- ... (84 more removed lines; see GitHub link above)
+       return null === CC ? {
+         kind: "none",
+         reason: "nothingStored"
+       } : uC(CC) ? {
+         kind: "none",
+         reason: "otherApiVersion"
+       } : !1 !== (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) || CC.validation.fromRecheck ? null === DC ? {
+         kind: "none",
+         reason: "noCompiler"
+       } : SC(CC, DC) ? {
+         kind: "blocked",
+         messageKey: "shaderPack:failedUnchecked"
+       } : CC.validation.ok ? {
+         kind: "active"
+       } : {
+         kind: "blocked",
+ ... (22 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L357-L360` → after: `L379-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L379-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L379-L395) · [Before (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L357-L360)

```diff
-       const [nX, AX] = (0, fX.useState)(null !== (CX = aX.k.getItem(XX)) && void 0 !== CX ? CX : RX);
-       return [nX, RX => {
-         aX.k.setItem(XX, RX), AX(RX)
-       }]
+       return (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.headerVersion) !== jC(DC)
+     }
+ 
+     function BC(CC) {
+       return QC((async () => {
+         ZC(await (0, KC.h)(!0), CC)
+       }))
+     }
+ 
+     function sC() {
+       return QC((async () => {
+         PC.i.removeItem(AC.e)
+       }))
+     }
+ 
+     function ZC(CC, DC) {
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L363` → after: `L398-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L398-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L398-L423) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L363)

```diff
-   7536: (XX, RX, CX) => {
+   7869: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       loadShaderPackTextures: () => AC,
+       shaderPackTextures: () => KC
+     });
+     var oC = lC(6206);
+     let aC = null,
+       PC = null;
+ 
+     function AC() {
+       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: DC,
+           textureNameToIndex: lC,
+           textureAnimationData: PC
+         } = CC;
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L365-L382` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L425-L426) · [Before (L365-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L365-L382)

```diff
-       A: () => jX,
-       B: () => nX,
-       D: () => oX,
-       H: () => AX,
-       I: () => fX,
-       J: () => hX,
-       N: () => cX,
-       P: () => uX,
-       R: () => dX,
-       T: () => LX,
-       d: () => GX,
-       h: () => eX,
-       k: () => NX,
-       m: () => PX,
-       o: () => TX,
-       q: () => SX,
- ... (2 more removed lines; see GitHub link above)
+       e: () => LC,
+       i: () => KC
```

#### 17. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L384-L396` → after: `L428-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L428-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L428-L443) · [Before (L384-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L384-L396)

```diff
-     const fX = ["forest", "desert", "water", "night", "cave"];
-     const aX = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
+     var oC = lC(7886),
+       aC = lC(7869),
+       PC = lC(143);
+     const AC = 100;
+     async function KC(CC, DC) {
+       var lC;
+       let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (lC = navigator.gpu) && void 0 !== lC ? lC : null;
+       const AC = CC.FDC(DC, (0, aC.shaderPackTextures)());
+       if (AC.errors.length > 0) return vC(CC, AC.errors, AC.offInStrict);
+       const KC = await async function(CC) {
+         if (!CC) return null;
+         try {
+           const DC = await (0, PC.z)(CC);
+           return DC ? await DC.requestDevice() : null
+         } catch (DC) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", DC), null
```

#### 18. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L398-L425` → after: `L445-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L445-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L445-L478) · [Before (L398-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L398-L425)

```diff
-       },
-       nX = ["popular", "updated", "newest"],
-       AX = 3,
-       oX = 32,
-       iX = 300;
- 
-     function LX(XX, RX) {
-       return XX.slice(0, RX).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const cX = 64,
-       dX = 512,
-       hX = 18e5;
- 
-     function PX(XX) {
-       const RX = XX,
-         CX = null === RX || void 0 === RX ? void 0 : RX.files;
- ... (12 more removed lines; see GitHub link above)
+       }(oC);
+       if (!KC) return null;
+       let LC = !1;
+       KC.lost.then((() => {
+         LC = !0
+       }));
+       try {
+         const DC = await Promise.all(AC.validationModules.map((DC => async function(CC, DC, lC) {
+           DC.pushErrorScope("validation");
+           const oC = DC.createShaderModule({
+               code: lC.code
+             }),
+             aC = DC.popErrorScope(),
+             {
+               messages: PC
+             } = await oC.getCompilationInfo(),
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L427-L439` → after: `L480-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L480-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/152.js#L480-L501) · [Before (L427-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/152.js#L427-L439)

```diff
-       return XX === bX || null !== (RX = null === XX || void 0 === XX ? void 0 : XX.startsWith(QX)) && void 0 !== RX && RX
-     }
- 
-     function uX(XX, RX) {
-       return `shaderPacks/${XX}/${RX}.json`
-     }
- 
-     function jX(XX, RX, CX, fX) {
-       return null === RX.renderId ? SX(XX, RX.baselineVersion, CX, fX) : `${XX}/${function(XX,RX,CX,fX){return`shaderPacks/${XX}/${RX}/${CX}-${fX}.webp`}(RX.packId,RX.renderId,CX,fX)}`
-     }
- 
-     function SX(XX, RX, CX, fX) {
-       return `${XX}/${function(XX,RX,CX){return`shaderPacks/baseline/${XX}/${RX}-${CX}.webp`}(RX,CX,fX)}`
+       if (!(0, oC.shaderPackNeedsCheck)(CC, DC) || (0, oC.isOtherApiVersion)(CC)) return CC;
+       const aC = await KC(DC, (0, oC.storedShaderPackFiles)(CC));
+       if (!aC) return CC;
+       const PC = !1 === (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) && !CC.validation.fromRecheck,
+         AC = {
+           ...CC,
+           validation: PC ? aC : {
+             ...aC,
+             fromRecheck: !0
+           }
+         };
+       return await (0, oC.replaceShaderPack)(CC, AC, DC) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AC
+     }
+ 
+     function vC(CC, DC, lC) {
+       return {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L4)

```diff
-   43077: (XX, RX, CX) => {
+   7851: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L6)

```diff
-       ShaderPackCategory: () => UX
+       loadPageShaderPackCompiler: () => kD
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L36` → after: `L8-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L8-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L8-L605) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L8-L36)

```diff
-     var fX = CX(58),
-       aX = CX(1676),
-       nX = CX(1590),
-       AX = CX(1665),
-       oX = CX(1275),
-       iX = CX(104),
-       LX = CX(23),
-       cX = CX(1803),
-       dX = CX(7582),
-       hX = CX(369),
-       PX = CX(7633),
-       GX = CX(7625),
-       NX = CX(7642),
-       eX = CX(7529),
-       bX = CX(5869),
-       QX = CX(5915),
- ... (13 more removed lines; see GitHub link above)
+     var oC = {};
+     lC.r(oC), lC.d(oC, {
+       xAC: () => aC,
+       FDC: () => PC,
+       default: () => WC,
+       uLC: () => AC,
+       jLC: () => KC,
+       initSync: () => HC,
+       ac: () => LC,
+       BaC: () => vC,
+       SLC: () => bC,
+       BLC: () => cC,
+       JV: () => hC,
+       sLC: () => kC,
+       tV: () => QC,
+       ZLC: () => rC
+ ... (582 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L38-L47` → after: `L607-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L607-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L607-L618) · [Before (L38-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L38-L47)

```diff
-       ready: "shaderPack:statusReady",
-       readyAfterReload: "shaderPack:statusReadyAfterReload",
-       noWebGpu: "shaderPack:statusNoWebGpu",
-       offNoWebGpu: "shaderPack:statusOffNoWebGpu",
-       failed: "shaderPack:statusFailed",
-       failedRecheck: "shaderPack:statusFailedRecheck",
-       wrongApiVersion: "shaderPack:statusWrongApiVersion",
-       checking: "shaderPack:statusChecking",
-       unchecked: "shaderPack:statusUnchecked",
-       noCompiler: "shaderPack:statusNoCompiler"
+       bloxd_wasm: () => "57affc645eb6053e64287e9ca4266565d4c6cab41eda46e2c12704568e4f925f",
+       bloxd_wasm_client: () => "63e687a46fcfbebea5ec1a240956dc4beff5b2fa2856b469e8e5f379fd59b927",
+       bloxd_wasm_workers: () => "2c28f77a3735be9879fc0b8828b642440da2cfb598522a965aae7537d6592810",
+       bloxd_wasm_models: () => "7c5724e7c948fa73d91ccfe6cf1dbbe2febe5c9a9e2975221303ac6ced98f0d2",
+       bloxd_wasm_webgpu: () => "9434e63f3e1e1f4481f43f8b131d78a077f9112aa318e0bb8ca2f3fc3559af61",
+       bloxd_wasm_webgl: () => "654a653724856e91e1772969e53cf3b9a127767659ed83aaac450586d1e51c8d",
+       bloxd_wasm_webgl1: () => "8c67b3cbf53c57cccde40b3879d6ef8661126fb21ad96204ecd6da977263e398",
+       bloxd_wasm_replay: () => "fb259fcfcf4d82a96a1f9ae5ed875131c0db07a21a2658895890b1dc84daab3c",
+       bloxd_wasm_recorder: () => "3d7629f83c1aee3287684263fcabea5cfff9ee892d97e0fce8d13617935f2b8b",
+       bloxd_wasm_anim: () => "18e11094c7065d580b3ba6ef75f50eedad610a419fb1120745625381f2b611c7",
+       bloxd_wasm_textures: () => "3aaefb0d8067bbd6895e0bf4a615f554ec8f1484641edc1e013ec6c29b274c75",
+       bloxd_wasm_shader_pack: () => "973e5c3dc18716af02b1836f182449240b2dc944b40fa73549b69662760c196e"
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L49-L61` → after: `L620-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L620-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L620-L700) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L49-L61)

```diff
- 
-     function VX(XX, RX) {
-       return "failedRecheck" === XX && RX.listing ? "shaderPack:statusFailedRecheckListed" : BX[XX]
-     }
- 
-     function MX(XX) {
-       let {
-         stored: RX,
-         checking: CX,
-         webGpuUsable: fX,
-         changePending: aX,
-         compiler: nX,
-         t: AX
+     var PC = lC(5801);
+ 
+     function AC(CC) {
+       const DC = Object.prototype.hasOwnProperty.call(aC, CC) ? aC[CC]() : void 0;
+       if (void 0 !== DC) return {
+         sha256: DC,
+         onMismatch: PC.z
+       };
+       throw new oC.j(`${CC} has no release digest, so this build refuses it`)
+     }
+   },
+   7872: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => EC,
+       c: () => xC,
+       d: () => XC,
+ ... (65 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L63-L140` → after: `L702-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L702-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L702-L719) · [Before (L63-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L63-L140)

```diff
-       const oX = function(XX, RX, CX, fX, aX) {
-           const nX = (0, PX.storedPackOutcome)(XX, aX);
-           return "none" === nX.kind ? "noCompiler" === nX.reason ? RX ? "checking" : "noCompiler" : "otherApiVersion" === nX.reason ? "wrongApiVersion" : "failed" : (0, uX.g)() ? "harnessBuild" : "blocked" === nX.kind ? (0, PX.shaderPackNeedsCheck)(XX, aX) ? RX ? "checking" : !1  … [truncated]
-         }(RX, CX, fX, aX, nX),
-         iX = "failed" === oX || "failedRecheck" === oX,
-         LX = iX || "wrongApiVersion" === oX || "noCompiler" === oX,
-         cX = "ready" === oX || "readyAfterReload" === oX ? RX.validation.offInStrict : [];
-       return (0, pX.jsxs)(pX.Fragment, {
-         children: [(0, pX.jsxs)("div", {
-           className: zX()("ShaderPackStatus", {
-             Ready: "ready" === oX,
-             Failed: LX
-           }),
-           children: ["ready" === oX && (0, pX.jsx)(ZX.c, {
-             name: "circle-check"
-           }), LX && (0, pX.jsx)(ZX.c, {
- ... (62 more removed lines; see GitHub link above)
+       return Array.from(CC.variantFlags, ((CC, aC) => {
+         const cC = aC * PC;
+         return {
+           key: iC(aC),
+           hooks: {
+             vertex: yC(DC[cC]),
+             surface: yC(DC[cC + 1]),
+             light: yC(DC[cC + 2])
+           },
+           moduleCode: lC[aC],
+           sceneDepth: 0 !== (CC & AC),
+           sunShadow: 0 !== (CC & LC),
+           airShadow: 0 !== (CC & vC),
+           movesVertices: 0 !== (CC & KC),
+           discards: 0 !== (CC & bC),
+           reads: {
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L142-L234` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L721-L722) · [Before (L142-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L142-L234)

```diff
-         }().catch((RX => {
-           console.error("Failed to load the stored shader pack", RX), XX || xX(CX("shaderPack:unexpectedError"))
-         })).finally((() => {
-           XX || (ZX(!1), BX(!1))
-         })), () => {
-           XX = !0
-         }
-       }), []), (0, pX.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, pX.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: CX("shaderPack:intro")
-         }), (0, pX.jsx)(FX, {
-           to: eX.L,
-           className: "ShaderPackBrowseLink",
-           children: (0, pX.jsx)(nX.n, {
- ... (77 more removed lines; see GitHub link above)
+         }
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L237` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L725) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L237)

```diff
-   7529: (XX, RX, CX) => {
+   7874: (CC, DC, lC) => {
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L239-L254` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L727) · [Before (L239-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L239-L254)

```diff
-       A: () => pX,
-       C: () => cX,
-       D: () => VX,
-       G: () => NX,
-       I: () => vX,
-       J: () => kX,
-       L: () => AX,
-       M: () => mX,
-       N: () => iX,
-       P: () => oX,
-       Q: () => xX,
-       T: () => yX,
-       X: () => TX,
-       _: () => BX,
-       c: () => QX,
-       e: () => ZX,
+       d: () => oC,
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L256-L258` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L729) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L256-L258)

```diff
-       h: () => hX,
-       i: () => dX,
-       k: () => MX,
+       j: () => KC,
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L260-L263` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L731) · [Before (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L260-L263)

```diff
-       p: () => UX,
-       q: () => KX,
-       t: () => GX,
-       x: () => bX
+       m: () => PC
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L265-L280` → after: `L733-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L733-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L733-L741) · [Before (L265-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L265-L280)

```diff
-     var fX = CX(7536),
-       aX = CX(177),
-       nX = CX(5251);
-     const AX = "/shader-packs",
-       oX = `${AX}/publish`;
- 
-     function iX(XX) {
-       return `${AX}/${encodeURIComponent(XX)}`
-     }
-     let LX = null;
- 
-     function cX(XX) {
-       LX = XX
-     }
- 
-     function dX() {
+     const oC = ["terrain", "liquid", "model"];
+ 
+     function aC() {
+       const CC = [];
+       for (const DC of [!1, !0])
+         for (const lC of oC) CC.push({
+           strict: DC,
+           program: lC
+         });
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L284-L516` → after: `L745-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L745-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/153.js#L745-L754) · [Before (L284-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/153.js#L284-L516)

```diff
-     function hX() {
-       LX = null
-     }
- 
-     function PX(XX) {
-       return XX.playerHasRank("developer") || XX.playerHasRank("admin")
-     }
-     const GX = ["terrain", "water", "models", "sunShadows", "strict"],
-       NX = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
-       };
- 
- ... (217 more removed lines; see GitHub link above)
+     function PC(CC) {
+       return `${CC.strict?"strict":"allow"}.${CC.program}`
+     }
+ 
+     function AC(CC) {
+       return !CC.hooks.vertex && !CC.hooks.surface && !CC.hooks.light
+     }
+ 
+     function KC(CC, DC) {
+       return "off" !== DC && (null === CC || CC.some((CC => CC.key.strict === ("strict" === DC) && !AC(CC))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154, 159, 160];
+ export const ids = [154];
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/154.js#L4)

```diff
-   42472: (XX, RX, CX) => {
+   38019: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L6-L7` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/154.js#L6-L11) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/154.js#L6-L7)

```diff
-       b: () => dX,
-       installListedShaderPack: () => cX
+       c: () => pC,
+       f: () => oD,
+       g: () => zC,
+       j: () => DD,
+       k: () => YC,
+       l: () => NC
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L9-L15` → after: `L13-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L13-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/154.js#L13-L525) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/154.js#L9-L15)

```diff
-     var fX = CX(7536),
-       aX = CX(5929),
-       nX = CX(1288),
-       AX = CX(7582),
-       oX = CX(5922),
-       iX = CX(7633),
-       LX = CX(7625);
+     var oC = lC(2567),
+       aC = lC(2586),
+       PC = lC(7854),
+       AC = lC(5801),
+       KC = lC(2579),
+       LC = lC(2571);
+     const vC = "bloxd-wasmDownloaded",
+       bC = 12;
+ 
+     function cC(CC) {
+       return CC.pathname.slice(CC.pathname.lastIndexOf("/") + 1)
+     }
+ 
+     function hC() {
+       try {
+         if ("undefined" === typeof localStorage) return null;
+ ... (497 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L17-L20` → after: `L527-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L527-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/154.js#L527-L556) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/154.js#L17-L20)

```diff
-       const RX = await (0, AX.loadPageShaderPackCompiler)();
-       if (null === RX) return {
-         kind: "failed",
-         reason: "compiler"
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return await FC(CC, (0, PC.c)(CC.name), DC)
+     }
+   },
+   7854: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC
+     });
+     var oC = lC(2571);
+     const aC = {
+       bloxd_wasm: () => "57affc645eb6053e64287e9ca4266565d4c6cab41eda46e2c12704568e4f925f",
+       bloxd_wasm_client: () => "63e687a46fcfbebea5ec1a240956dc4beff5b2fa2856b469e8e5f379fd59b927",
+       bloxd_wasm_workers: () => "2c28f77a3735be9879fc0b8828b642440da2cfb598522a965aae7537d6592810",
+       bloxd_wasm_models: () => "7c5724e7c948fa73d91ccfe6cf1dbbe2febe5c9a9e2975221303ac6ced98f0d2",
+       bloxd_wasm_webgpu: () => "9434e63f3e1e1f4481f43f8b131d78a077f9112aa318e0bb8ca2f3fc3559af61",
+       bloxd_wasm_webgl: () => "654a653724856e91e1772969e53cf3b9a127767659ed83aaac450586d1e51c8d",
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L22-L497` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/154.js#L558) · [Before (L22-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/154.js#L22-L497)

```diff
-       const CX = await dX(XX, RX);
-       return "failed" === CX.kind ? CX : await (0, iX.saveShaderPack)(CX.stored, RX) ? ((0, iX.markShaderPackChangePending)(), CX) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function dX(XX, RX) {
-       const CX = await async function(XX) {
-         let {
-           packId: RX,
-           sourceHash: CX
-         } = XX;
-         try {
-           const XX = await fetch(`${nX.clientSideServerUrls.s3Url}/${(0,fX.P)(RX,CX)}`, {
-             headers: {
-               Accept: "application/json"
- ... (460 more removed lines; see GitHub link above)
+       throw new oC.j(`${CC} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/155.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/155.js#L4-L6)

```diff
-   54140: (XX, RX, CX) => {
-     CX.d(RX, {
-       startHarnessShaderPack: () => dX
+   7869: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       loadShaderPackTextures: () => AC,
+       shaderPackTextures: () => KC
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L8-L113` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/155.js#L9-L11) · [Before (L8-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/155.js#L8-L113)

```diff
-     var fX = CX(7536),
-       aX = CX(5929),
-       nX = CX(7618),
-       AX = CX(7582),
-       oX = CX(5922),
-       iX = CX(40862),
-       LX = CX(7604),
-       cX = CX(7625);
-     async function dX(XX, RX) {
-       const {
-         stored: CX,
-         info: dX
-       } = await async function(XX, RX) {
-         const CX = await async function(XX) {
-           const RX = await fetch(XX);
-           if (!RX.ok) throw new Error(`Couldn't fetch the shader pack at ${XX}: HTTP ${RX.status}`);
- ... (90 more removed lines; see GitHub link above)
+     var oC = lC(6206);
+     let aC = null,
+       PC = null;
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L115-L151` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/155.js#L13-L21) · [Before (L115-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/155.js#L115-L151)

```diff
-     function dX(XX, RX, CX) {
-       return {
-         manifest: XX.manifest,
-         files: (0, fX.y)(XX.files),
-         validation: RX,
-         ...CX && {
-           listing: CX
-         }
-       }
-     }
- 
-     function hX(XX) {
-       return Object.keys(XX.files).map((RX => ({
-         path: RX,
-         source: XX.files[RX]
-       })))
- ... (21 more removed lines; see GitHub link above)
+     function AC() {
+       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: DC,
+           textureNameToIndex: lC,
+           textureAnimationData: PC
+         } = CC;
+         return aC ??= (0, oC.m)(lC, PC, DC), aC
+       })), PC
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L155-L381` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/155.js#L25-L26) · [Before (L155-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/155.js#L155-L381)

```diff
-       return GX(QX)
-     }
- 
-     function uX(XX, RX) {
-       return "active" === jX(XX, RX).kind
-     }
- 
-     function jX(XX, RX) {
-       var CX;
-       return null === XX ? {
-         kind: "none",
-         reason: "nothingStored"
-       } : WX(XX) ? {
-         kind: "none",
-         reason: "otherApiVersion"
-       } : !1 !== (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.ok) || XX.validation.fromRecheck ? null === RX ? {
- ... (211 more removed lines; see GitHub link above)
+       if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return aC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 159, 160];
+ export const ids = [155, 156];
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L263` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L4) · [Before (L4-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L4-L263)

```diff
-   7571: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => AX
-     });
-     var fX = CX(5915),
-       aX = CX(1373);
-     const nX = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel"
-     };
- 
-     function AX(XX) {
-       let {
- ... (244 more removed lines; see GitHub link above)
+   7886: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L280-L285` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L21-L26) · [Before (L280-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L280-L285)

```diff
-     var fX = CX(5929),
-       aX = CX(5922),
-       nX = CX(34),
-       AX = CX(4694),
-       oX = CX(7642),
-       iX = CX(7604);
+     var oC = lC(6206),
+       aC = lC(6198),
+       PC = lC(46),
+       AC = lC(4965),
+       KC = lC(7893),
+       LC = lC(7869);
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L292` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L33) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L292)

```diff
-         files: (0, fX.y)(XX.files),
+         files: (0, oC.A)(CC.files),
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L318` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L59) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L318)

```diff
-       return GX((async () => JSON.stringify(await (0, oX.f)()) === JSON.stringify(XX) && (null === RX ? (await QX(), !0) : bX(RX, CX))))
+       return QC((async () => JSON.stringify(await (0, KC.h)()) === JSON.stringify(CC) && (null === DC ? (await XC(), !0) : iC(DC, lC))))
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L321` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L62) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L321)

```diff
-       const CX = await nX.g.setItem(oX.b, XX);
+       const lC = await PC.h.setItem(KC.d, CC);
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L325` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L66) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L325)

```diff
-       await nX.g.removeItem(oX.b), nX.k.removeItem(AX.e)
+       await PC.h.removeItem(KC.d), PC.i.removeItem(AC.e)
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L370` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L111) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L370)

```diff
-       return !(0, aX.e)(XX.manifest.apiVersion)
+       return !(0, aC.i)(CC.manifest.apiVersion)
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L374` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L115) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L374)

```diff
-       return cX ??= XX.jF((0, iX.shaderPackTextures)()), cX
+       return bC ??= CC.tV((0, LC.shaderPackTextures)()), bC
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L384` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L125) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L384)

```diff
-         VX(await (0, oX.f)(!0), XX)
+         ZC(await (0, KC.h)(!0), CC)
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L390` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L131) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L390)

```diff
-         nX.k.removeItem(AX.e)
+         PC.i.removeItem(AC.e)
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L395` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L136) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L395)

```diff
-       uX(XX, RX) ? nX.k.setItem(AX.e, !0) : nX.k.removeItem(AX.e)
+       EC(CC, DC) ? PC.i.setItem(AC.e, !0) : PC.i.removeItem(AC.e)
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L398` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L139) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L398)

```diff
-   7604: (XX, RX, CX) => {
+   7869: (CC, DC, lC) => {
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L403` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L144) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L403)

```diff
-     var fX = CX(5929);
+     var oC = lC(6206);
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L408` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L149) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L408)

```diff
-       return nX ??= Promise.all([CX.e(85), CX.e(126)]).then((() => CX(42469))).then((XX => {
+       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L414` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/156.js#L155) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/156.js#L414)

```diff
-         return aX ??= (0, fX.i)(CX, nX, RX), aX
+         return aC ??= (0, oC.m)(lC, PC, DC), aC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L4-L6)

```diff
-   7582: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       loadPageShaderPackCompiler: () => PR
+   35648: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => KC,
+       g: () => AC
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8-L23` → after: `L9-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L9-L25) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L8-L23)

```diff
-     var fX = {};
-     CX.r(fX), CX.d(fX, {
-       EaX: () => aX,
-       bXX: () => nX,
-       default: () => IX,
-       taX: () => AX,
-       raX: () => oX,
-       initSync: () => DX,
-       ac: () => iX,
-       ofX: () => LX,
-       XnX: () => cX,
-       RnX: () => dX,
-       SF: () => hX,
-       CnX: () => PX,
-       jF: () => GX,
-       fnX: () => NX
+     var oC = lC(299),
+       aC = lC(152),
+       PC = lC(35654);
+ 
+     function AC() {
+       var CC, DC, lC;
+       return null !== (CC = (0, oC.l)(null !== (DC = null === (lC = (0, aC.p)()) || void 0 === lC ? void 0 : lC.renderer) && void 0 !== DC ? DC : null, (0, aC.m)())) && void 0 !== CC ? CC : "unknown"
+     }
+ 
+     function KC(CC, DC, lC, oC, aC) {
+       const AC = null === DC ? "untimed" : `${Math.round(DC)} ms`;
+       return `frames stalled, ${lC}, gpu ${(0,PC.d)(aC)}, blocking ${AC}, drawn ${Math.round(CC)} ms apart, timers ${oC.timers}, timer gap ${Math.round(oC.longestGapMs)} ms`
+     }
+   },
+   38326: (CC, DC, lC) => {
+     lC.d(DC, {
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L25-L28` → after: `L27-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L27-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L27-L53) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L25-L28)

```diff
-     class aX {
-       static __wrap(XX) {
-         const RX = Object.create(aX.prototype);
-         return RX.__wbg_ptr = XX, bX.register(RX, RX.__wbg_ptr, RX), RX
+     var oC = lC(10335),
+       aC = lC(38277),
+       PC = lC(38334);
+     const AC = {
+         seat: "seat_timeout",
+         socket_unopened: "socket_timeout_unopened",
+         socket: "socket_timeout"
+       },
+       KC = {
+         seat: "seat_lost",
+         socket_unopened: "socket_unopened",
+         socket: "socket_closed"
+       };
+ 
+     function LC(CC, DC) {
+       if (CC instanceof aC.d) return {
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L30-L32` → after: `L55-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L55-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L55-L112) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L30-L32)

```diff
-       __destroy_into_raw() {
-         const XX = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, bX.unregister(this), XX
+     }
+   },
+   10335: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC,
+       g: () => AC,
+       h: () => KC,
+       l: () => vC,
+       p: () => LC
+     });
+     var oC = lC(226),
+       aC = lC(5671);
+ 
+     function PC(CC) {
+       return AC(CC) === oC.b.gameOrPluginOnPlayerAuthRejected.code
+     }
+ ... (42 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L34-L36` → after: `L114-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L114-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L114-L145) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L34-L36)

```diff
-       free() {
-         const XX = this.__destroy_into_raw();
-         qX.KNaC(XX, 0)
+     }
+     const PC = "Either your internet isn't working or this is a bug.";
+ 
+     function AC(CC, DC) {
+       const lC = LC(CC);
+       return null !== lC.name && "" === oC.b[lC.name].text && null !== DC ? DC : lC.reason
+     }
+     const KC = "You were removed from the game.";
+ 
+     function LC(CC) {
+       var DC;
+       let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const aC = null !== (DC = Object.keys(oC.b).find((DC => oC.b[DC].code === CC))) && void 0 !== DC ? DC : null;
+       if (null === aC) return {
+         code: CC,
+         name: aC,
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L38-L45` → after: `L147-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L147-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L147-L264) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L38-L45)

```diff
-       get anX() {
-         let XX, RX;
-         try {
-           const CX = qX.caHr(this.__wbg_ptr);
-           return XX = CX[0], RX = CX[1], zX(CX[0], CX[1])
-         } finally {
-           qX.EmUT(XX, RX, 1)
-         }
+     }
+   },
+   38286: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC,
+       f: () => bC,
+       g: () => AC,
+       j: () => aC,
+       k: () => KC,
+       n: () => vC
+     });
+     class oC extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ ... (102 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L47-L50` → after: `L266-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L266-L276) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L47-L50)

```diff
-       get features() {
-         const XX = qX.WVNT(this.__wbg_ptr);
-         var RX = TX(XX[0], XX[1]);
-         return qX.EmUT(XX[0], 4 * XX[1], 4), RX
+       return DC
+     }
+ 
+     function eC(CC) {
+       let DC;
+       try {
+         DC = CC.getContext("webgl", {
+           powerPreference: EC.e
+         })
+       } catch {
+         DC = null
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L52-L55` → after: `L278-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L278-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L278-L284) · [Before (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L52-L55)

```diff
-       get hooks() {
-         const XX = qX.fpQz(this.__wbg_ptr);
-         var RX = uX(XX[0], XX[1]).slice();
-         return qX.EmUT(XX[0], 1 * XX[1], 1), RX
+       if (null === DC) return null;
+       let lC = null;
+       try {
+         const CC = DC.getParameter(DC.MAX_TEXTURE_SIZE);
+         lC = "number" === typeof CC && CC > 0 ? CC : null
+       } catch {
+         lC = null
```

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L57-L58` → after: `L286-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L286-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L286-L307) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L57-L58)

```diff
-       mapValidationMessage(XX, RX, CX, fX, aX) {
-         let nX, AX;
+       try {
+         var oC;
+         null === (oC = DC.getExtension("WEBGL_lose_context")) || void 0 === oC || oC.loseContext()
+       } catch {}
+       return lC
+     }
+     const qC = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);
+ 
+     function tC() {
+       return "ios" === (0, hC.getOperatingSystem)() ? "ios" : "other"
+     }
+     const FC = "mali_valhall",
+       JC = new Set(["nvidia_pre_turing"]),
+       OC = new Set(["intel_gen7_8"]),
+       VC = new Set(["powervr_rogue"]);
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L60-L66` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L309-L311) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L60-L66)

```diff
-           const LX = qX.CMY7(this.__wbg_ptr, XX, RX, CX, QX(fX), QX(aX));
-           var oX = LX[0],
-             iX = LX[1];
-           if (LX[3]) throw oX = 0, iX = 0, FX(LX[2]);
-           return nX = oX, AX = iX, zX(oX, iX)
-         } finally {
-           qX.EmUT(nX, AX, 1)
+           return CC()
+         } catch {
+           return null
```

#### 11. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L69-L72` → after: `L388-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L388-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L388-L402) · [Before (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L69-L72)

```diff
-       get moduleCodes() {
-         const XX = qX.lMFb(this.__wbg_ptr);
-         var RX = TX(XX[0], XX[1]);
-         return qX.EmUT(XX[0], 4 * XX[1], 4), RX
+     }
+ 
+     function fC() {
+       let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, KC.s)("render") && "webgl1" === (0, KC.o)("renderer")) return "webgl1";
+       const DC = [() => new URLSearchParams(window.location.search).get(bC.b), () => rC.i.getItem(bC.f), () => {
+         const DC = localStorage.getItem(UC);
+         return null !== DC && CC && localStorage.removeItem(UC), "1" === DC ? "webgl2" : null
+       }];
+       for (const lC of DC) {
+         let CC = null;
+         try {
+           CC = gC(lC())
+         } catch {}
+         if (null !== CC) return CC
```

#### 12. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L74-L75` → after: `L404-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L404-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L404-L444) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L74-L75)

```diff
-       get nnX() {
-         let XX, RX;
+       return null
+     }
+ 
+     function GC(CC) {
+       try {
+         return CC()
+       } catch {
+         return !1
+       }
+     }
+ 
+     function gC(CC) {
+       return "lite" === CC ? "webgpu" : "webgl2" === CC || "babylon" === CC ? "webgl" : null
+     }
+ 
+     function zC(CC) {
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L77-L80` → after: `L446-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L446-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L446-L450) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L77-L80)

```diff
-           const CX = qX.kTWv(this.__wbg_ptr);
-           return XX = CX[0], RX = CX[1], zX(CX[0], CX[1])
-         } finally {
-           qX.EmUT(XX, RX, 1)
+           KC = await (0, uC.j)((0, xC.m)(DC.gpu, {
+             compatibility: NC(CC, DC)
+           }), nD, `requestAdapter didn't settle in ${nD/1e3} s`)
+         } catch {
+           return AC("adapter_error")
```

#### 14. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L83-L86` → after: `L494-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L494-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L494-L538) · [Before (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L83-L86)

```diff
-       get reads() {
-         const XX = qX.I6m5(this.__wbg_ptr);
-         var RX = TX(XX[0], XX[1]);
-         return qX.EmUT(XX[0], 4 * XX[1], 4), RX
+     }
+ 
+     function NC(CC, DC) {
+       let {
+         source: lC,
+         asked: oC
+       } = DC;
+       return oC || "default" === lC ? (0, BC.e)(oC, CC.defaultCompatibility) : void 0
+     }
+ 
+     function pC(CC) {
+       const DC = CC.override(),
+         lC = CC.webGpuSetting(),
+         oC = null === DC && !0 !== lC && CC.yQ(),
+         aC = null !== DC || null !== lC || oC ? null : CC.claimed(),
+         PC = null !== DC ? "override" : !0 === lC ? "setting" : oC ? "pack" : !1 === lC ? "setting" : null !== aC ? "claim" : "default",
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L88-L91` → after: `L540-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L540-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L540-L556) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L88-L91)

```diff
-       get validationModuleCodes() {
-         const XX = qX.Az87(this.__wbg_ptr);
-         var RX = TX(XX[0], XX[1]);
-         return qX.EmUT(XX[0], 4 * XX[1], 4), RX
+     }
+ 
+     function CD() {
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...mC(),
+           override: () => fC(!1)
+         },
+         DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hC.isWebKit,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tC;
+       try {
+         if (!DC()) return !1;
+         const oC = pC(CC);
+         if (!("gpu" in oC) || oC.heldBack) return !1;
+         const aC = "default" === oC.source ? HC(lC(), "apple", kC.siteUsed) : null;
+         return null === aC || !CC.gpuClassOnWebGl(aC)
+       } catch (oC) {
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L93-L96` → after: `L558-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L558-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L558-L566) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L93-L96)

```diff
-       get validationModuleKeys() {
-         const XX = qX.WVIh(this.__wbg_ptr);
-         var RX = uX(XX[0], XX[1]).slice();
-         return qX.EmUT(XX[0], 1 * XX[1], 1), RX
+     }
+     let DD = !1;
+     async function lD(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mC();
+       if (null === CC) return null;
+       const lC = await YC(DC);
+       return DD = !("missing" in lC) && "webgpu" === lC.backend && "claim" === lC.source, "missing" in lC ? lC : {
+         ...lC,
+         load: CC[lC.backend]
```

#### 17. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L98-L101` → after: `L568-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L568-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L568-L584) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L98-L101)

```diff
-       get variantFlags() {
-         const XX = qX.gQUp(this.__wbg_ptr);
-         var RX = uX(XX[0], XX[1]).slice();
-         return qX.EmUT(XX[0], 1 * XX[1], 1), RX
+     }
+     async function oD(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mC().gpu,
+         oC = arguments.length > 3 ? arguments[3] : void 0;
+       if ("webgpu" !== CC.backend) return !1;
+       const aC = cD(CC, DC, "indirectDraws", "off", "on");
+       if (null !== aC) return aC;
+       if (null !== CC.adapter && (0, iC.r)(CC.adapter, oC)) return !0;
+       if (null === lC) return !1;
+       try {
+         var PC;
+         const CC = await (0, uC.j)(lC.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async CC => (null !== CC && await (0, xC.g)(CC), CC))), nD, `the low-power requestAdapter didn't settle in ${nD/1e3} s`);
+         return (0, iC.r)(null !== (PC = null === CC || void 0 === CC ? void 0 : CC.info) && void 0 !== PC ? PC : {}, oC)
+       } catch (AC) {
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L105-L122` → after: `L588-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L588-L592) · [Before (L105-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L105-L122)

```diff
-     function nX(XX, RX, CX, fX, nX, AX, oX) {
-       const iX = UX(XX, qX.Moel),
-         LX = lX,
-         cX = UX(RX, qX.Moel),
-         dX = lX,
-         hX = UX(CX, qX.Moel),
-         PX = lX,
-         GX = MX(fX, qX.Moel),
-         NX = lX,
-         eX = UX(nX, qX.Moel),
-         bX = lX,
-         QX = UX(AX, qX.Moel),
-         TX = lX,
-         uX = UX(oX, qX.Moel),
-         jX = lX,
-         SX = qX.HswN(iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX);
- ... (2 more removed lines; see GitHub link above)
+     function aD(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, hC.pageOperatingSystem)();
+       if ("webgpu" !== CC.backend) return !1;
+       const aC = cD(CC, DC, "terrainFetch", "texture", "storage");
+       return null !== aC ? aC : null !== CC.adapter && ((0, iC.m)(CC.adapter, lC) || (0, iC.j)(CC.adapter, oC))
```

#### 19. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L125-L128` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L595-L598) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L125-L128)

```diff
-     function AX() {
-       const XX = qX.Peue();
-       var RX = TX(XX[0], XX[1]);
-       return qX.EmUT(XX[0], 4 * XX[1], 4), RX
+     function PD(CC, DC) {
+       if ("webgpu" !== CC.backend) return !1;
+       const lC = cD(CC, DC, "skyOrder", "early", "last");
+       return null !== lC ? lC : null !== CC.adapter && (0, PC.f)(CC.adapter.vendor, CC.adapter.architecture) === FC
```

#### 20. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L131-L134` → after: `L601-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L601-L604) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L131-L134)

```diff
-     function oX() {
-       const XX = qX.kIgV();
-       var RX = TX(XX[0], XX[1]);
-       return qX.EmUT(XX[0], 4 * XX[1], 4), RX
+     function AD(CC, DC) {
+       if ("webgpu" !== CC.backend) return !1;
+       const lC = cD(CC, DC, "uploadCopies", "off", "on");
+       return null !== lC ? lC : null !== CC.adapter && "powervr_rogue" === (0, PC.f)(CC.adapter.vendor, CC.adapter.architecture)
```

#### 21. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L137-L138` → after: `L607-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L607-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L607-L624) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L137-L138)

```diff
-     function iX() {
-       qX.mcwT()
+     function KD(CC, DC, lC) {
+       if ("webgpu" !== CC.backend) return !1;
+       const oC = cD(CC, DC, "sceneDepth", "off", "on");
+       return null !== oC ? oC : null !== CC.adapter && (0, iC.p)(CC.adapter, lC)
+     }
+ 
+     function LD(CC, DC) {
+       return "webgl" === CC.backend ? cD(CC, DC, "instancedTerrain", "1", "0") : null
+     }
+ 
+     function vD(CC, DC) {
+       return "webgpu" !== CC.backend || DC && (null === CC.adapter || !(0, yC.O)(CC.adapter))
+     }
+ 
+     function bD(CC, DC, lC, oC) {
+       const aC = new URLSearchParams(DC).get(lC),
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L142` → after: `L628-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L628-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L628-L663) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L142)

```diff
-       let nX, AX;
+       const PC = bD(CC, DC, lC, (CC => CC === oC || CC === aC));
+       return null === PC ? null : PC === oC
+     }
+ 
+     function hD(CC) {
+       return null !== CC && "missing" in CC
+     }
+ 
+     function kD(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !yD(),
+         lC = arguments.length > 2 ? arguments[2] : void 0;
+       return DC ? function(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AC.e,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const oC = "start_failed" === CC || "pipeline_failed" === CC,
+ ... (20 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L144-L163` → after: `L665-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L665-L667) · [Before (L144-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L144-L163)

```diff
-         const LX = UX(XX, qX.Moel),
-           cX = lX,
-           dX = MX(RX, qX.Moel),
-           hX = lX,
-           PX = UX(CX, qX.Moel),
-           GX = lX,
-           NX = MX(fX, qX.Moel),
-           eX = lX,
-           bX = function(XX, RX) {
-             const CX = RX(1 * XX.length, 1) >>> 0;
-             return JX().set(XX, CX / 1), lX = XX.length, CX
-           }(aX, qX.Moel),
-           QX = lX,
-           TX = qX.wMDM(LX, cX, dX, hX, PX, GX, NX, eX, bX, QX);
-         var oX = TX[0],
-           iX = TX[1];
- ... (4 more removed lines; see GitHub link above)
+         return "webgpu" === gC(new URLSearchParams(CC).get(bC.b))
+       } catch {
+         return !1
```

#### 24. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L167-L168` → after: `L671-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L671-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L671-L706) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L167-L168)

```diff
-     function cX() {
-       let XX, RX;
+     function iD(CC) {
+       return !!XD(CC) || CC instanceof Error && !(CC instanceof WebAssembly.RuntimeError) && CC.message.startsWith(`${nC.l.RenderSurfaceUnusable}:`)
+     }
+ 
+     function XD(CC) {
+       const {
+         name: DC,
+         message: lC
+       } = null !== CC && void 0 !== CC ? CC : {};
+       return "InvalidStateError" === DC && "string" === typeof lC && lC.startsWith("GPUDevice.")
+     }
+ 
+     function RD(CC) {
+       const DC = CC;
+       return "function" === typeof DC.maC && "function" === typeof DC.zaC ? DC : null
+     }
+ ... (20 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L170-L173` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L708-L710) · [Before (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L170-L173)

```diff
-         const CX = qX.cySS();
-         return XX = CX[0], RX = CX[1], zX(CX[0], CX[1])
-       } finally {
-         qX.EmUT(XX, RX, 1)
+         CC.EAC(AC)
+       } catch (KC) {
+         throw SD(AC), KC
```

#### 26. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L180-L186` → after: `L716-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L716-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L716-L759) · [Before (L180-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L180-L186)

```diff
-         const nX = qX.JY8p(XX);
-         var fX = nX[0],
-           aX = nX[1];
-         if (nX[3]) throw fX = 0, aX = 0, FX(nX[2]);
-         return RX = fX, CX = aX, zX(fX, aX)
-       } finally {
-         qX.EmUT(RX, CX, 1)
+         CC.free()
+       } catch {}
+     }
+   },
+   38363: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC
+     });
+     const oC = {
+       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
+       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
+       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
+       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
+       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
+       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
+       destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
+ ... (28 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L191` → after: `L764-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L764-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L764-L776) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L191)

```diff
-       return qX.Vv34() >>> 0
+       if (null === AC) {
+         const CC = PC();
+         AC = CC, CC.then((DC => {
+           AC === CC && (KC = DC)
+         }), (() => {
+           AC === CC && (AC = null)
+         }))
+       }
+       return AC
+     }
+ 
+     function cC() {
+       bC().catch((() => {}))
```

#### 28. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L195` → after: `L780-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L780-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L780-L808) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L195)

```diff
-       let XX, RX;
+       LC.resolve()
+     }
+ 
+     function kC(CC, DC, lC, oC) {
+       if (null === CC) return {
+         errorKind: DC,
+         fingerprint: aC,
+         dedupe: `${DC}|${oC}`
+       };
+       const {
+         fingerprint: PC
+       } = CC.clientErrorKey(DC, lC, oC);
+       return {
+         errorKind: DC,
+         fingerprint: PC,
+         dedupe: PC
+ ... (13 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L197-L198` → after: `L810-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L810-L812) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L197-L198)

```diff
-         const CX = qX.VBk1();
-         return XX = CX[0], RX = CX[1], zX(CX[0], CX[1])
+         return kC(await Promise.race([bC(), PC, LC.promise]), CC, DC, lC)
+       } catch {
+         return kC(null, CC, DC, lC)
```

#### 30. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L200` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L814) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L200)

```diff
-         qX.EmUT(XX, RX, 1)
+         clearTimeout(aC)
```

#### 31. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L205-L218` → after: `L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3317) · [Before (L205-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L205-L218)

```diff
-       let CX, fX;
-       try {
-         const AX = UX(XX, qX.Moel),
-           oX = lX,
-           iX = MX(RX, qX.Moel),
-           LX = lX,
-           cX = qX.zrhH(AX, oX, iX, LX);
-         var aX = cX[0],
-           nX = cX[1];
-         if (cX[3]) throw aX = 0, nX = 0, FX(cX[2]);
-         return CX = aX, fX = nX, zX(aX, nX)
-       } finally {
-         qX.EmUT(CX, fX, 1)
-       }
+       return CC === oC.l.RenderInternal && (DC >>> 8 & 255) === cC
```

#### 32. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L221-L231` → after: `L3320-L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3320-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3320-L3321) · [Before (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L221-L231)

```diff
-     function NX(XX) {
-       let RX, CX;
-       try {
-         const nX = qX.hld3(QX(XX));
-         var fX = nX[0],
-           aX = nX[1];
-         if (nX[3]) throw fX = 0, aX = 0, FX(nX[2]);
-         return RX = fX, CX = aX, zX(fX, aX)
-       } finally {
-         qX.EmUT(RX, CX, 1)
-       }
+     function wC(CC, DC) {
+       return CC === oC.l.RenderSerialLinks && void 0 !== EC[15 & DC]
```

#### 33. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L234-L295` → after: `L3332-L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3332-L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3332-L3334) · [Before (L234-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L234-L295)

```diff
-     function eX() {
-       return {
-         __proto__: null,
-         h2wl: {
-           __proto__: null,
-           ZcGF: function(XX, RX) {
-             return QX(Error(zX(XX, RX)))
-           },
-           kv0Z: function(XX) {
-             return null === pX(XX)
-           },
-           Pecu: function(XX) {
-             return "string" === typeof pX(XX)
-           },
-           Uf7N: function(XX, RX) {
-             const CX = pX(RX),
- ... (46 more removed lines; see GitHub link above)
+     function jC(CC, DC) {
+       var lC;
+       return null !== (lC = CC[DC]) && void 0 !== lC ? lC : (0, PC.d)(DC)
```

#### 34. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L303-L306` → after: `L3337-L3338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3337-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3337-L3338) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L303-L306)

```diff
-     function QX(XX) {
-       VX === BX.length && BX.push(BX.length + 1);
-       const RX = VX;
-       return VX = BX[RX], BX[RX] = XX, RX
+     function SC() {
+       return (0, PC.d)((0, aC.e)())
```

#### 35. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L310-L314` → after: `L3342-L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3342-L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3342-L3420) · [Before (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L310-L314)

```diff
-       XX >>>= 0;
-       const CX = SX(),
-         fX = [];
-       for (let aX = XX; aX < XX + 4 * RX; aX += 4) fX.push(FX(CX.getUint32(aX, !0)));
-       return fX
+       switch (CC) {
+         case oC.l.RenderSceneRowNotDrawn:
+           return {
+             words: ` ${jC(yC,DC)}`, instance: String(DC), group: String(CC)
+           };
+         case oC.l.RenderChunkMeshNotDrawn: {
+           const lC = 0 === (128 & DC) ? "" : " shortage",
+             oC = DC >>> 8;
+           return {
+             words: ` ${jC(iC,127&DC)}${lC}${0===oC?"":` kind ${(0,PC.d)(oC)}`}`,
+             instance: String(DC),
+             group: String(CC)
+           }
+         }
+         case oC.l.RenderInternal: {
+           const lC = jC(rC, 255 & DC),
+ ... (63 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L317-L318` → after: `L3425-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3425-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3425-L3430) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L317-L318)

```diff
-     function uX(XX, RX) {
-       return XX >>>= 0, JX().subarray(XX / 1, XX / 1 + RX)
+     function UC(CC) {
+       let {
+         group: DC,
+         instance: lC
+       } = CC, oC = ZC.get(DC);
+       return void 0 === oC && (oC = [], ZC.set(DC, oC)), !oC.includes(lC) && (oC.length >= sC || (oC.push(lC), !1))
```

#### 37. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L323` → after: `L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3434) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L323)

```diff
-       return null !== jX && jX.buffer === qX.memory.buffer || (jX = new DataView(qX.memory.buffer)), jX
+       return ZC.size > 0
```

#### 38. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L326-L333` → after: `L3437-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3437-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3437-L3438) · [Before (L326-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L326-L333)

```diff
-     function zX(XX, RX) {
-       return function(XX, RX) {
-         kX += RX, kX >= yX && (xX = new TextDecoder("utf-8", {
-           ignoreBOM: !0,
-           fatal: !0
-         }), xX.decode(), kX = RX);
-         return xX.decode(JX().subarray(XX, XX + RX))
-       }(XX >>> 0, RX)
+     function dC() {
+       ZC.clear()
```

#### 39. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L335` → after: `L3440-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3440-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3440-L3481) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L335)

```diff
-     let WX = null;
+   },
+   38254: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC,
+       c: () => PC
+     });
+     var oC = lC(38257);
+     const aC = new WeakSet;
+     const PC = {
+         webgpu: async () => (function() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
+           if (void 0 === CC || aC.has(CC.prototype)) return;
+           aC.add(CC.prototype);
+           const DC = CC.prototype.requestDevice;
+           CC.prototype.requestDevice = function(CC) {
+             var lC;
+ ... (26 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L339` → after: `L3485-L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3485-L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3485-L3506) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L339)

```diff
-       return null !== ZX && 0 !== ZX.byteLength || (ZX = new Uint8Array(qX.memory.buffer)), ZX
+       return KC ??= function() {
+         let CC = null;
+         try {
+           var DC, lC, aC;
+           const AC = document.createElement("canvas"),
+             KC = {
+               powerPreference: PC.e
+             };
+           if (CC = null !== (DC = AC.getContext("webgl2", KC)) && void 0 !== DC ? DC : AC.getContext("webgl", KC), !CC) return null;
+           const LC = CC.getExtension("WEBGL_debug_renderer_info");
+           if (!LC) return "unknown";
+           const vC = String(null !== (lC = CC.getParameter(LC.UNMASKED_RENDERER_WEBGL)) && void 0 !== lC ? lC : "");
+           return "" === vC ? "unknown" : (0, oC.j)(String(null !== (aC = CC.getParameter(LC.UNMASKED_VENDOR_WEBGL)) && void 0 !== aC ? aC : ""), vC)
+         } catch {
+           return null
+         } finally {
+ ... (6 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L343` → after: `L3510-L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3510-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3510-L3515) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L343)

```diff
-       return BX[XX]
+       const DC = (0, aC.pageOperatingSystem)();
+       return null === DC ? null : function(CC, DC, lC) {
+         const aC = "software_adapter" === CC.reason ? null : CC.adapter,
+           PC = null === aC || "" === aC.vendor ? null : (0, oC.f)(aC.vendor, aC.architecture);
+         return null !== PC && "other_intel" !== PC ? PC : AC.has(DC) ? null : lC()
+       }(CC, DC, LC)
```

#### 42. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L345-L347` → after: `L3517-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3517-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3517-L3529) · [Before (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L345-L347)

```diff
-     let BX = new Array(1024).fill(void 0);
-     BX.push(void 0, null, !0, !1);
-     let VX = BX.length;
+   },
+   38337: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => iC,
+       g: () => yC,
+       h: () => xC
+     });
+     var oC = lC(7874),
+       aC = lC(29),
+       PC = lC(5282),
+       AC = lC(5932),
+       KC = lC(7872),
+       LC = lC(38342);
```

#### 43. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L350-L351` → after: `L3532-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3532-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3532-L3533) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L350-L351)

```diff
-       const CX = RX(4 * XX.length, 4) >>> 0;
-       return (null !== WX && 0 !== WX.byteLength || (WX = new Uint32Array(qX.memory.buffer)), WX).set(XX, CX / 4), lX = XX.length, CX
+       const lC = (0, KC.b)(DC.variants);
+       return CC.setShaderPack(lC.variantFlags, lC.hooks, lC.moduleCodes, (0, LC.t)(DC.layers), LC.h[DC.policy], DC.keepCircleShadows)
```

#### 44. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L354-L358` → after: `L3542-L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3542-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3542-L3675) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L354-L358)

```diff
-     function UX(XX, RX) {
-       const CX = RX(4 * XX.length, 4) >>> 0,
-         fX = SX();
-       for (let aX = 0; aX < XX.length; aX++) fX.setUint32(CX + 4 * aX, QX(XX[aX]), !0);
-       return lX = XX.length, CX
+     function yC(CC, DC, lC) {
+       var oC;
+       const aC = null !== (oC = null === CC || void 0 === CC ? void 0 : CC.reason) && void 0 !== oC ? oC : "none";
+       return QC.has(aC) ? {
+         messageKey: DC ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
+         noAdapter: !0
+       } : "not_requested" === aC && "override" === (null === CC || void 0 === CC ? void 0 : CC.source) ? {
+         messageKey: "shaderPack:failedRendererOverride",
+         noAdapter: !1
+       } : {
+         messageKey: rC.has(aC) && !lC ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
+         noAdapter: !1
+       }
+     }
+     class iC extends Error {
+       constructor(CC) {
+ ... (118 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L361-L365` → after: `L3679-L3705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3679-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3679-L3705) · [Before (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L361-L365)

```diff
-     function FX(XX) {
-       const RX = pX(XX);
-       return function(XX) {
-         XX < 1028 || (BX[XX] = VX, VX = XX)
-       }(XX), RX
+     function xC(CC, DC, lC, oC) {
+       return aC.h.subscribe(EC, (CC => {
+         let {
+           translationKey: DC,
+           stillCurrent: lC,
+           reasonKey: oC
+         } = CC;
+         lC() && aC.h.zb("chat", (0, PC.j)(DC, oC))
+       })), new RC({
+         load: nC,
+         policyOf: wC,
+         core: CC,
+         previews: DC,
+         noWebGpu: lC,
+         notify: (CC, DC, lC) => {
+           const oC = {
+ ... (11 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L367-L379` → after: `L3707-L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3707-L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3707-L3721) · [Before (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L367-L379)

```diff
-     let xX = new TextDecoder("utf-8", {
-       ignoreBOM: !0,
-       fatal: !0
-     });
-     xX.decode();
-     const yX = 2146435072;
-     let kX = 0;
-     const mX = new TextEncoder;
-     "encodeInto" in mX || (mX.encodeInto = function(XX, RX) {
-       const CX = mX.encode(XX);
-       return RX.set(CX), {
-         read: XX.length,
-         written: CX.length
+     async function nC() {
+       const [{
+         shaderPackPage: CC,
+         harnessShaderPackMode: DC
+       }, {
+         shaderPackTextures: oC
+       }] = await Promise.all([lC.e(133).then((() => lC(41335))), lC.e(134).then((() => lC(7869)))]), aC = await CC.load();
+       return "active" !== aC.status ? aC : {
+         status: "active",
+         pack: {
+           variants: aC.pack.variants,
+           layers: oC().layers,
+           keepCircleShadows: aC.pack.keepCircleShadows
+         },
+         harnessPolicy: DC()
```

#### 47. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L382-L385` → after: `L3744-L3751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3744-L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3744-L3751) · [Before (L382-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L382-L385)

```diff
-     let vX, KX, qX, lX = 0;
- 
-     function YX(XX, RX) {
-       return KX = XX, qX = XX.exports, vX = RX, jX = null, WX = null, ZX = null, qX.wxKB(), qX
+     var oC = lC(38051),
+       aC = lC(38363);
+     const PC = "atlas:",
+       AC = 3e4;
+     class KC extends Error {
+       constructor(CC, DC) {
+         super(`fetching ${CC} answered HTTP ${DC}`), this.url = CC, this.status = DC, this.name = "TerrainTextureFetchError"
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L389-L395` → after: `L3755-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3755-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3755-L3767) · [Before (L389-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L389-L395)

```diff
-       if (void 0 !== qX) return qX;
-       void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
-         module: XX
-       } = XX) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
-       const RX = eX();
-       XX instanceof WebAssembly.Module || (XX = new WebAssembly.Module(XX));
-       return YX(new WebAssembly.Instance(XX, RX), XX)
+       if (!CC.startsWith(PC)) return null;
+       const DC = Number(CC.slice(PC.length));
+       return Number.isInteger(DC) && DC >= 0 ? DC : null
+     }
+     async function vC() {
+       const CC = await lC.e(239).then((() => lC(36008)));
+       return {
+         atlasSheets: CC.blockAtlasUrls,
+         texture: DC => {
+           var lC, oC, PC;
+           return null !== (lC = null !== (oC = null !== (PC = CC.animatedBlockTextures[DC]) && void 0 !== PC ? PC : CC.rotatedBlockTextures[DC]) && void 0 !== oC ? oC : aC.d[DC]) && void 0 !== lC ? lC : null
+         }
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L398-L403` → after: `L3770-L3796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3770-L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3770-L3796) · [Before (L398-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L398-L403)

```diff
-       if (void 0 !== qX) return qX;
-       void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
-         module_or_path: XX
-       } = XX) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
-       const RX = eX();
-       ("string" === typeof XX || "function" === typeof Request && XX instanceof Request || "function" === typeof URL && XX instanceof URL) && (XX = fetch(XX));
+       const DC = new AbortController,
+         lC = setTimeout((() => {
+           DC.abort(new DOMException(`${CC} took over ${AC} ms`, "TimeoutError"))
+         }), AC);
+       let oC;
+       try {
+         const lC = await fetch(CC, {
+           signal: DC.signal
+         });
+         if (!lC.ok) throw new KC(CC, lC.status);
+         oC = await lC.blob()
+       } finally {
+         clearTimeout(lC)
+       }
+       const aC = await createImageBitmap(oC, {
+         premultiplyAlpha: "none",
+ ... (11 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L405-L411` → after: `L3798-L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3798-L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3798-L3842) · [Before (L405-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L405-L411)

```diff
-         instance: CX,
-         module: fX
-       } = await async function(XX, RX) {
-         if ("function" === typeof Response && XX instanceof Response) {
-           if (!XX.ok) throw new Error(`failed to fetch Wasm: ${XX.status} ${XX.statusText} fetching '${XX.url}'`);
-           if ("function" === typeof WebAssembly.instantiateStreaming) try {
-             return await WebAssembly.instantiateStreaming(XX, RX)
+         width: DC,
+         height: lC
+       } = CC, aC = Math.max(1, Math.min(lC, cC)), PC = (0, oC.g)(DC, aC, {
+         willReadFrequently: !0
+       });
+       if (!PC) throw new Error("no 2D context to read the texture back");
+       PC.globalCompositeOperation = "copy";
+       const AC = new Uint8Array(DC * lC * 4);
+       for (let oC = 0; oC < lC; oC += aC) {
+         const KC = Math.min(aC, lC - oC);
+         PC.drawImage(CC, 0, oC, DC, KC, 0, 0, DC, KC), AC.set(PC.getImageData(0, 0, DC, KC).data, oC * DC * 4)
+       }
+       return {
+         width: DC,
+         height: lC,
+         pixels: AC
+ ... (29 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L413-L422` → after: `L3844-L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3844-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3844-L3848) · [Before (L413-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L413-L422)

```diff
-             if (! function(XX) {
-                 switch (XX) {
-                   case "basic":
-                   case "cors":
-                   case "default":
-                     return !0
-                 }
-                 return !1
-               }(XX.type) || "application/wasm" === XX.headers.get("Content-Type")) throw CX;
-             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", CX)
+             return oC.push({
+               name: CC,
+               url: vC,
+               error: cC
+             }), null
```

#### 52. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L424-L443` → after: `L3850-L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3850-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3850-L3875) · [Before (L424-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L424-L443)

```diff
-           const fX = await XX.arrayBuffer();
-           return await WebAssembly.instantiate(fX, RX)
-         } {
-           const CX = await WebAssembly.instantiate(XX, RX);
-           return CX instanceof WebAssembly.Instance ? {
-             instance: CX,
-             module: XX
-           } : CX
-         }
-       }(await XX, RX);
-       return YX(CX, fX)
-     }
-     var wX = CX(2480),
-       HX = CX(7590);
-     class sX extends Error {
-       stage;
- ... (4 more removed lines; see GitHub link above)
+         }))),
+         AC = aC.filter((CC => null !== CC)),
+         KC = new Uint32Array(2 * AC.length);
+       AC.forEach(((CC, DC) => {
+         let {
+           texture: lC
+         } = CC;
+         KC[2 * DC] = lC.width, KC[2 * DC + 1] = lC.height
+       }));
+       return {
+         handOver: {
+           names: AC.map((CC => {
+             let {
+               name: DC
+             } = CC;
+             return DC
+ ... (10 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L446-L447` → after: `L3878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3878) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L446-L447)

```diff
-     let OX = null,
-       gX = null;
+     const QC = [2e3, 1e4, 3e4, 6e4, 12e4];
```

#### 54. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L449-L455` → after: `L3880-L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3880-L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3880-L3939) · [Before (L449-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L449-L455)

```diff
-     function EX() {
-       return OX ? Promise.resolve(OX) : (gX || (gX = async function() {
-         let XX;
-         try {
-           XX = await (0, wX.G)(new CX.U(CX(7596)), (0, HX.c)("bloxd_wasm_shader_pack"))
-         } catch (RX) {
-           throw new sX((0, wX.J)(RX), RX)
+     function rC() {}
+     class yC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QC,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
+         this.core = CC, this.retryMs = DC, this.keepBelow = lC, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
+       }
+       async swap(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vC,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const oC = ++this.started,
+           aC = {
+             decode: lC.decode,
+             wholeAtlas: lC.wholeAtlas
+           };
+         return this.loadAndHandOver(DC, aC, CC, (() => {
+ ... (44 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L458-L460` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3953) · [Before (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L458-L460)

```diff
-           await IX({
-             module_or_path: XX
-           })
+           KC = await CC(), vC = await kC(PC, KC, DC.decode)
```

#### 56. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L462` → after: `L3955-L3959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3955-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3955-L3959) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L462)

```diff
-           throw new sX("instantiate", RX)
+           return oC() ? null : (lC({
+             name: null,
+             url: null,
+             error: yC
+           }), !1)
```

#### 57. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L464-L478` → after: `L3961-L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3961-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L3961-L4003) · [Before (L464-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L464-L478)

```diff
-         return OX = fX, OX
-       }(), gX.then(void 0, (() => {
-         gX = null
-       }))), gX)
-     }
-     var tX = CX(7611);
- 
-     function rX(XX) {
-       let [RX, CX, fX, aX] = XX;
-       const nX = {
-         file: RX,
-         line: CX,
-         message: fX
-       };
-       return aX && (nX.variants = aX.map(tX.j)), nX
+         if (oC() || this.stopped()) return null;
+         for (const LC of vC.failures) lC(LC);
+         const bC = aC.allOrNothingExcept;
+         if (void 0 !== bC && vC.failures.some((CC => {
+             let {
+               name: DC
+             } = CC;
+             return null === DC || !bC.has(DC)
+           })) || !0 === DC.wholeAtlas && vC.failures.some((CC => {
+             let {
+               name: DC
+             } = CC;
+             return null === DC || null !== LC(DC)
+           }))) return !1;
+         const {
+           handOver: cC
+ ... (27 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L481-L482` → after: `L4019-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4019-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4019-L4026) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L481-L482)

```diff
-     function XR(XX) {
-       return JSON.parse(XX).map(rX)
+     function vC() {
+       if (KC.e) return;
+       const CC = (0, aC.pageOperatingSystem)();
+       if ("android" !== CC && "windows" !== CC || (0, KC.c)("webgl_default")) return;
+       if ("windows" === CC) return CC => "qualcomm" === (0, aC.normaliseGpuVendor)((0, AC.c)(CC).vendor);
+       const DC = (0, PC.p)(),
+         lC = null === DC ? (0, oC.p)() : (0, oC.j)(DC.vendor, DC.renderer);
+       return null !== lC && LC.has(lC) ? CC => (0, oC.m)((0, AC.c)(CC).vendor, lC) : void 0
```

#### 59. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L486-L491` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4030) · [Before (L486-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L486-L491)

```diff
-       if (!Number.isInteger(XX) || XX < 0 || XX > 4294967295) throw new Error(`${RX} ${XX} is not a whole number from 0 to 4294967295`);
-       return XX
-     }
- 
-     function CR(XX) {
-       return [XX.named.map((XX => XX.name)), Uint32Array.from(XX.named, (XX => RR(XX.id, "Texture ID")))]
+       return CC ? () => !0 : DC()
```

#### 60. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L493-L498` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4032) · [Before (L493-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L493-L498)

```diff
-     const fR = new WeakMap;
-     const aR = new WeakMap,
-       nR = new WeakSet;
- 
-     function AR(XX, RX) {
-       if (nR.has(XX)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+     async function cC(CC) {
```

#### 61. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L500` → after: `L4034-L4041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4034-L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4034-L4041) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L500)

```diff
-         return RX()
+         const DC = bC(CC, vC),
+           lC = navigator.gpu;
+         if (void 0 === DC || void 0 === lC) return !1;
+         const oC = await (0, AC.m)(lC, {
+           seed: !1,
+           compatibility: DC
+         });
+         return "string" !== typeof oC && oC.compatibility && !(0, AC.h)(oC.adapter)
```

#### 62. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L502` → after: `L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4043) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L502)

```diff
-         throw CX instanceof WebAssembly.RuntimeError && nR.add(XX), CX
+         return console.error("WebGPU compatibility-mode adapter request failed.", DC), !1
```

#### 63. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L507-L568` → after: `L4057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4057) · [Before (L507-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L507-L568)

```diff
-       let RX = aR.get(XX);
-       if (!RX) {
-         let CX, fX;
-         RX = {
-           bXX: (RX, CX) => AR(XX, (() => function(XX, RX, CX) {
-             const fX = XX.bXX(RX.map((XX => XX.path)), RX.map((XX => XX.source)), ...CR(CX), CX.aliases.map((XX => XX.name)), CX.aliases.map((XX => XX.texture)), CX.aliases.map((XX => XX.kind)));
-             let aX = !1;
-             try {
-               const XX = fX.validationModuleCodes,
-                 RX = Array.from(fX.validationModuleKeys, ((RX, CX) => ({
-                   key: (0, tX.j)(RX),
-                   code: XX[CX]
-                 }))),
-                 CX = {
-                   errors: XR(fX.anX),
-                   offInStrict: XR(fX.nnX),
- ... (46 more removed lines; see GitHub link above)
+       return CC.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
```

#### 64. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L577-L591` → after: `L4062-L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4062-L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4062-L4068) · [Before (L577-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L577-L591)

```diff
-       return hR ??= async function() {
-         if ("undefined" === typeof WebAssembly) return GR("unsupported", "This browser has no WebAssembly"), null;
-         const XX = (0, cR.loadShaderPackTextures)().then((() => !0), (XX => (console.error("Could not load the shader pack textures, so shader packs can't run", XX), !1)));
-         try {
-           await (0, LR.j)();
-           const RX = await async function() {
-             let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EX;
-             return oR(await XX())
-           }();
-           return await XX ? RX : null
-         } catch (RX) {
-           const XX = RX instanceof Error ? RX.message : String(RX);
-           return GR(iR.d[RX instanceof sX ? RX.stage : "instantiate"], XX), null
-         }
-       }(), hR
+       if (null === KC) try {
+         CC = (0, oC.getBrowserName)(), DC = (0, oC.getBrowserVersion)(), lC = (0, oC.getOperatingSystem)(), aC = (0, oC.getOperatingSystemVersion)(), KC = `${CC.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===DC?"unknown":AC(DC)}-${lC}${void 0===aC?"":`_${AC(aC)}`}`
+       } catch (PC) {
+         console.warn("The user agent couldn't be read for its browser code", PC), KC = "unknown"
+       }
+       var CC, DC, lC, aC;
+       return KC
```

#### 65. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L594-L595` → after: `L4071-L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4071-L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4071-L4113) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L594-L595)

```diff
-     function GR(XX, RX) {
-       (0, iR.f)(dR, `Shader pack wasm ${XX}, so shader packs can't run: ${RX}`, RX, `shader_pack_${XX}`)
+     function vC() {
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const DC = `WGPU-${LC()}`,
+         oC = (CC, oC) => {
+           const {
+             reason: AC,
+             message: KC
+           } = oC, LC = String(KC);
+           if ((0, aC.A)(AC, LC)) return;
+           const vC = {
+             pipeline: null !== CC && void 0 !== CC ? CC : "",
+             reason: String(AC),
+             browserMessage: LC
+           };
+           Promise.resolve().then((() => lC(38257))).then((CC => {
+             let {
+ ... (27 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L598-L601` → after: `L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4116) · [Before (L598-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L598-L601)

```diff
-   7596: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/bloxd_wasm_shader_pack_bg.176c65a8b4511f1c0e24.wasm"
-   },
-   7590: (XX, RX, CX) => {
+   38210: (CC, DC, lC) => {
```

#### 67. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L603` → after: `L4118-L4119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4118-L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4118-L4119) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L603)

```diff
-       c: () => AX
+       d: () => KC,
+       f: () => LC
```
