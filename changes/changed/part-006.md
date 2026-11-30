# Changed — Bundle Modifications Report (Part 006 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `6 / 76` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 14. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L99-L100` → after: `L641-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L641-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L641-L653) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L99-L100)

```diff
-         of WW) OW += iW.encode(mW).byteLength;
-       return OW
+         return null
+       }(CC) : null) && void 0 !== lC ? lC : null === (oC = cD.d[CC]) || void 0 === oC ? void 0 : oC.listedVariations) && void 0 !== DC ? DC : null
+     }
+ 
+     function eD() {
+       const {
+         gameNameWithVariation: CC
+       } = (0, YC.z)();
+       if ((0, yC.useEffect)(SD.o, []), CC && (0, oD.r)(CC)) return (0, MC.jsx)(qD, {
+         urlId: CC
+       }, CC);
+       const DC = CC && (0, aD.l)(CC) ? CC : "firstParty";
+       return (0, MC.jsx)(FD, {}, DC)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L104-L107` → after: `L657-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L657-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L657-L693) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L104-L107)

```diff
-       if (!WW.toLowerCase().endsWith(".wgsl")) return `${WW} isn't a .wgsl file.`;
-       if (WW.length > cW) return `A file path is over ${cW} characters.`;
-       if (WW.includes("\\") || /[\u0000-\u001f]/.test(WW)) return `${WW} isn't a valid file path.`;
-       return WW.split("/").some((WW => "" === WW || "." === WW || ".." === WW)) ? `${WW} isn't a valid file path.` : null
+       let {
+         urlId: DC
+       } = CC;
+       const {
+         t: lC
+       } = (0, LC.E)(), {
+         userContext: oC,
+         isUserContextUpdating: aC
+       } = (0, xC.b)(), PC = (0, yC.useMemo)((() => (0, zC.j)(DC)), [DC]);
+       (0, yC.useMemo)((() => {
+         if (null === PC) return;
+         const CC = GC.userContextManager.peekCurrentUserContext();
+         (null !== CC ? sC.e.getGame(CC, PC.schematicId) : GC.userContextManager.getCurrentUserContext().then((CC => sC.e.getGame(CC, PC.schematicId)))).catch((CC => {
+           null === (0, sC.k)(CC) && console.error(`Failed to get the custom game ${PC.schematicId}`, CC), (0, zC.f)(DC)
+         }))
+       }), [PC, DC]);
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L112-L168` → after: `L697-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L697-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L697-L830) · [Before (L112-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L112-L168)

```diff
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const mW = new Map;
-       iW.forEach(((WW, iW) => {
-         let {
-           numAnimStates: OW,
-           animStartIdx: EW
-         } = WW;
-         for (let NW = 1; NW < OW; NW++) mW.set(EW + NW - 1, iW)
-       }));
-       const EW = Object.entries(WW),
-         NW = new Map;
-       for (const [bW, jW] of EW) {
-         const WW = AW.exec(bW);
-         "1" === WW?.[2] && NW.set(WW[1], jW + 1)
-       }
-       const PW = WW => {
- ... (41 more removed lines; see GitHub link above)
+       (0, NC.navigateToHomePage)(), (0, sD.f)(CC, DC)
+     }
+ 
+     function FD(CC) {
+       var DC, lC, AC, kC, BC, ZC, UC, dC;
+       let {
+         gameNameWithVariation: IC,
+         knownCustomGame: eC = null
+       } = CC;
+       const {
+         t: tC
+       } = (0, LC.E)();
+       (0, bD.m)();
+       const JC = (0, bD.p)(),
+         {
+           userContext: OC,
+ ... (118 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L170` → after: `L832-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L832-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L832-L885) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L170)

```diff
-           continue
+           return CC.length > 0 ? {
+             target: CC,
+             label: oC("general:join"),
+             reserveLabel: aC
+           } : {
+             target: DC,
+             label: null !== aC && void 0 !== aC ? aC : oC("general:join"),
+             reserveLabel: null
+           }
+         }(QD, Al, !Kl, tC),
+         kl = (0, MC.jsx)(cC.f, {
+           tooltipInner: (0, MC.jsx)("div", {
+             children: tC("homePage:quickPlayInfo")
+           }),
+           hoverOnly: !0,
+           children: (0, MC.jsx)(cl, {
+ ... (38 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L172-L186` → after: `L887-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L887-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L887-L932) · [Before (L172-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L172-L186)

```diff
-         const OW = wW.get(bW),
-           EW = WW?.root ?? AW;
-         if (OW !== EW && lW.set(EW, {
-             name: EW,
-             texture: OW,
-             kind: "frame"
-           }), WW) {
-           const iW = NW.get(WW.root);
-           ZW[bW] = {
-             id: iW,
-             rotation: WW.rotation
-           }, xW.set(OW, iW), lW.set(AW, {
-             name: AW,
-             texture: OW,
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L188-L194` → after: `L934-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L934-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L934-L1531) · [Before (L188-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L188-L194)

```diff
-         } else xW.set(OW, bW + 1)
-       }
-       for (const AW of xW.keys()) lW.delete(AW);
-       for (const [AW, bW] of OW) {
-         const WW = xW.get(bW);
-         void 0 === WW || xW.has(AW) || (xW.set(AW, WW), lW.delete(AW))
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L196-L203` → after: `L1533-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1533-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L1533-L1583) · [Before (L196-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L196-L203)

```diff
-         named: [...xW].sort(((WW, iW) => {
-           let [OW] = WW, [mW] = iW;
-           return OW < mW ? -1 : OW > mW ? 1 : 0
-         })).map((WW => {
-           let [iW, OW] = WW;
-           return {
-             name: iW,
-             id: OW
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L205-L207` → after: `L1585-L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1585-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L1585-L1683) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L205-L207)

```diff
-         })),
-         aliases: [...lW.values()],
-         layers: ZW
+         }
+       }
+     }
+ 
+     function KC(CC) {
+       return null === CC.manualOverride && CC.rows.some((CC => "reportHold" === CC.kind && !CC.passed))
+     }
+   },
+   35905: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => PC
+     });
+     var oC = lC(81),
+       aC = lC(4928);
+ 
+     function PC() {
+ ... (83 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5-L19185` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L12) · [Before (L5-L19185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L5-L19185)

```diff
-   7182: function(WW, iW, OW) {
-     var mW;
-     ! function() {
-       var EW, NW = 1e9,
-         PW = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         LW = !0,
-         cW = "[DecimalError] ",
-         wW = cW + "Invalid argument: ",
-         tW = cW + "Exponent out of range: ",
-         ZW = Math.floor,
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19187` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L14) · [Before (L19187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19187)

```diff
-   7098: (WW, iW, OW) => {
+   38638: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19192-L19200` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L19) · [Before (L19192-L19200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19192-L19200)

```diff
-     var mW = OW(6940);
- 
-     function EW(WW) {
-       return EW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(WW) {
-         return typeof WW
-       } : function(WW) {
-         return WW && "function" == typeof Symbol && WW.constructor === Symbol && WW !== Symbol.prototype ? "symbol" : typeof WW
-       }, EW(WW)
-     }
+     let oC = !1;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19202-L19209` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L21) · [Before (L19202-L19209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19202-L19209)

```diff
-     function NW(WW, iW) {
-       var OW = Object.keys(WW);
-       if (Object.getOwnPropertySymbols) {
-         var mW = Object.getOwnPropertySymbols(WW);
-         iW && (mW = mW.filter((function(iW) {
-           return Object.getOwnPropertyDescriptor(WW, iW).enumerable
-         }))), OW.push.apply(OW, mW)
-       }
+     function aC() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19214-L19243` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L26) · [Before (L19214-L19243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19214-L19243)

```diff
-       for (var iW = 1; iW < arguments.length; iW++) {
-         var OW = null != arguments[iW] ? arguments[iW] : {};
-         iW % 2 ? NW(Object(OW), !0).forEach((function(iW) {
-           LW(WW, iW, OW[iW])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(WW, Object.getOwnPropertyDescriptors(OW)) : NW(Object(OW)).forEach((function(iW) {
-           Object.defineProperty(WW, iW, Object.getOwnPropertyDescriptor(OW, iW))
-         }))
-       }
-       return WW
-     }
- 
-     function LW(WW, iW, OW) {
-       return (iW = function(WW) {
-         var iW = function(WW, iW) {
-           if ("object" != EW(WW) || !WW) return WW;
-           var OW = WW[Symbol.toPrimitive];
- ... (14 more removed lines; see GitHub link above)
+       return oC !== CC && (oC = CC, !0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19301` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L29) · [Before (L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19301)

```diff
-   6107: (WW, iW, OW) => {
+   42034: (CC, DC, lC) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19303-L19315` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L31) · [Before (L19303-L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19303-L19315)

```diff
-       B: () => sW,
-       d: () => JW,
-       f: () => yW,
-       i: () => KW,
-       l: () => TW,
-       m: () => MW,
-       n: () => SW,
-       o: () => YW,
-       q: () => jW,
-       u: () => UW,
-       v: () => bW,
-       w: () => AW,
-       y: () => lW
+       e: () => oC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19317-L19395` → after: `L33-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L33-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L33-L65) · [Before (L19317-L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19317-L19395)

```diff
-     var mW = OW(6115),
-       EW = OW.n(mW),
-       NW = OW(6124),
-       PW = OW.n(NW),
-       LW = OW(6135),
-       cW = OW.n(LW),
-       wW = OW(6133),
-       tW = OW.n(wW),
-       ZW = OW(6382),
-       xW = OW.n(ZW),
-       lW = function(WW) {
-         return 0 === WW ? 0 : WW > 0 ? 1 : -1
-       },
-       AW = function(WW) {
-         return EW()(WW) && WW.indexOf("%") === WW.length - 1
-       },
- ... (63 more removed lines; see GitHub link above)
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
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19397-L19413` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L67-L70) · [Before (L19397-L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19397-L19413)

```diff
-   },
-   6940: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => mW
-     });
-     var mW = {
-       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
-       get: function(WW) {
-         return mW[WW]
-       },
-       set: function(WW, iW) {
-         if ("string" === typeof WW) mW[WW] = iW;
-         else {
-           var OW = Object.keys(WW);
-           OW && OW.length && OW.forEach((function(iW) {
-             mW[iW] = WW[iW]
- ... (1 more removed lines; see GitHub link above)
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: aC(this.minWindowAvg),
+           fps_avg_bucket: aC(this.sampleSum / this.sampleCount)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19445-L19460` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L76) · [Before (L19445-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19445-L19460)

```diff
-       return mW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(WW) {
-         return typeof WW
-       } : function(WW) {
-         return WW && "function" == typeof Symbol && WW.constructor === Symbol && WW !== Symbol.prototype ? "symbol" : typeof WW
-       }, mW(WW)
-     }
- 
-     function EW(WW, iW) {
-       var OW = Object.keys(WW);
-       if (Object.getOwnPropertySymbols) {
-         var mW = Object.getOwnPropertySymbols(WW);
-         iW && (mW = mW.filter((function(iW) {
-           return Object.getOwnPropertyDescriptor(WW, iW).enumerable
-         }))), OW.push.apply(OW, mW)
-       }
-       return OW
+       return CC < 15 ? "<15" : CC < 30 ? "15-30" : CC < 50 ? "30-50" : "50+"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19464-L19493` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L80) · [Before (L19464-L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19464-L19493)

```diff
-       for (var iW = 1; iW < arguments.length; iW++) {
-         var OW = null != arguments[iW] ? arguments[iW] : {};
-         iW % 2 ? EW(Object(OW), !0).forEach((function(iW) {
-           PW(WW, iW, OW[iW])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(WW, Object.getOwnPropertyDescriptors(OW)) : EW(Object(OW)).forEach((function(iW) {
-           Object.defineProperty(WW, iW, Object.getOwnPropertyDescriptor(OW, iW))
-         }))
-       }
-       return WW
-     }
- 
-     function PW(WW, iW, OW) {
-       return (iW = function(WW) {
-         var iW = function(WW, iW) {
-           if ("object" != mW(WW) || !WW) return WW;
-           var OW = WW[Symbol.toPrimitive];
- ... (14 more removed lines; see GitHub link above)
+       return Math.round(10 * CC) / 10
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19583` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L83) · [Before (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19583)

```diff
-   6390: (WW, iW, OW) => {
+   42021: (CC, DC, lC) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19585-L19594` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L85) · [Before (L19585-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19585-L19594)

```diff
-       B: () => pW,
-       C: () => DW,
-       D: () => nW,
-       e: () => eW,
-       h: () => hW,
-       l: () => HW,
-       p: () => YW,
-       r: () => VW,
-       v: () => dW,
-       z: () => vW
+       e: () => aC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19596-L19630` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L87) · [Before (L19596-L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19596-L19630)

```diff
-     var mW = OW(6135),
-       EW = OW.n(mW),
-       NW = OW(6382),
-       PW = OW.n(NW),
-       LW = OW(6115),
-       cW = OW.n(LW),
-       wW = OW(6223),
-       tW = OW.n(wW),
-       ZW = OW(6034),
-       xW = OW.n(ZW),
-       lW = OW(62),
-       AW = OW(6398),
-       bW = OW(6107),
-       jW = OW(6408),
-       UW = OW(6415),
-       kW = ["children"],
- ... (19 more removed lines; see GitHub link above)
+     var oC = lC(1464);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19633-L19759` → after: `L90-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L90-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L90-L95) · [Before (L19633-L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19633-L19759)

```diff
-       return KW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(WW) {
-         return typeof WW
-       } : function(WW) {
-         return WW && "function" == typeof Symbol && WW.constructor === Symbol && WW !== Symbol.prototype ? "symbol" : typeof WW
-       }, KW(WW)
-     }
-     var SW = {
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19761-L19768` → after: `L97-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L97-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L97-L103) · [Before (L19761-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19761-L19768)

```diff
-   },
-   6408: (WW, iW, OW) => {
-     function mW(WW, iW) {
-       for (var OW in WW)
-         if ({}.hasOwnProperty.call(WW, OW) && (!{}.hasOwnProperty.call(iW, OW) || WW[OW] !== iW[OW])) return !1;
-       for (var mW in iW)
-         if ({}.hasOwnProperty.call(iW, mW) && !{}.hasOwnProperty.call(WW, mW)) return !1;
-       return !0
+       const DC = CC.reason;
+       if (DC instanceof Error) {
+         var lC;
+         const CC = `${DC.name}: ${DC.message}`;
+         return !(0, oC.n)(null !== (lC = DC.stack) && void 0 !== lC ? lC : "") && !(0, oC.h)(CC) && !(0, oC.k)(CC)
+       }
+       return "string" === typeof DC && !(0, oC.h)(DC)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19774` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L106) · [Before (L19774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19774)

```diff
-   7196: (WW, iW, OW) => {
+   42023: (CC, DC, lC) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19776` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L108) · [Before (L19776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19776)

```diff
-       c: () => tW
+       b: () => SC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19778-L19796` → after: `L110-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L110-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L110-L147) · [Before (L19778-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19778-L19796)

```diff
-     var mW = OW(6992),
-       EW = OW(7101),
-       NW = OW(6390);
- 
-     function PW(WW) {
-       return PW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(WW) {
-         return typeof WW
-       } : function(WW) {
-         return WW && "function" == typeof Symbol && WW.constructor === Symbol && WW !== Symbol.prototype ? "symbol" : typeof WW
-       }, PW(WW)
-     }
- 
-     function LW(WW, iW) {
-       var OW = Object.keys(WW);
-       if (Object.getOwnPropertySymbols) {
-         var mW = Object.getOwnPropertySymbols(WW);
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19798-L19807` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L149-L154) · [Before (L19798-L19807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19798-L19807)

```diff
-       return OW
-     }
- 
-     function cW(WW) {
-       for (var iW = 1; iW < arguments.length; iW++) {
-         var OW = null != arguments[iW] ? arguments[iW] : {};
-         iW % 2 ? LW(Object(OW), !0).forEach((function(iW) {
-           wW(WW, iW, OW[iW])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(WW, Object.getOwnPropertyDescriptors(OW)) : LW(Object(OW)).forEach((function(iW) {
-           Object.defineProperty(WW, iW, Object.getOwnPropertyDescriptor(OW, iW))
+       onKey(CC) {
+         return xC(this.keyListeners, CC)
+       }
+       onUnboundKey(CC) {
+         return this.onKey(((DC, lC, oC, aC, PC, AC) => {
+           lC && aC && !oC && CC(DC, AC)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19810-L19821` → after: `L157-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L157-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L157-L255) · [Before (L19810-L19821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19810-L19821)

```diff
-       return WW
-     }
- 
-     function wW(WW, iW, OW) {
-       return (iW = function(WW) {
-         var iW = function(WW, iW) {
-           if ("object" != PW(WW) || !WW) return WW;
-           var OW = WW[Symbol.toPrimitive];
-           if (void 0 !== OW) {
-             var mW = OW.call(WW, iW || "default");
-             if ("object" != PW(mW)) return mW;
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

#### 22. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19848-L19851` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L258-L259) · [Before (L19848-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19848-L19851)

```diff
-             type: wW.props.iconType || OW.props.legendType,
-             value: WW.name,
-             color: WW.fill,
-             payload: WW
+             bound: lC,
+             actionBits: oC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19853-L19885` → after: `L261-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L261-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L261-L270) · [Before (L19853-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19853-L19885)

```diff
-         })))
-       }), []) : (OW || []).map((function(WW) {
-         var iW = WW.item,
-           OW = iW.type.defaultProps,
-           mW = void 0 !== OW ? cW(cW({}, OW), iW.props) : {},
-           NW = mW.dataKey,
-           PW = mW.name,
-           LW = mW.legendType;
-         return {
-           inactive: mW.hide,
-           dataKey: NW,
-           type: xW.iconType || LW || "square",
-           color: (0, EW.O)(iW),
-           value: PW || NW,
-           payload: mW
-         }
- ... (17 more removed lines; see GitHub link above)
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       setTyping(CC) {
+         CC && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = CC
+       }
+       emit(CC, DC, lC, oC, aC) {
+         const PC = rC.d[CC],
+           AC = this.source.now();
+         for (const KC of this.keyListeners) KC(PC, DC, lC, oC, aC, AC)
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19901-L19905` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L274-L275) · [Before (L19901-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19901-L19905)

```diff
-       return PW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(WW) {
-         return typeof WW
-       } : function(WW) {
-         return WW && "function" == typeof Symbol && WW.constructor === Symbol && WW !== Symbol.prototype ? "symbol" : typeof WW
-       }, PW(WW)
+       var DC;
+       return null !== (DC = CC.composedPath()[0]) && void 0 !== DC ? DC : CC.target
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19955-L19982` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L278-L280) · [Before (L19955-L19982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19955-L19982)

```diff
-     function UW(WW) {
-       if ("object" === typeof WW && null !== WW) {
-         var iW = WW.$$typeof;
-         switch (iW) {
-           case mW:
-             switch (WW = WW.type) {
-               case NW:
-               case LW:
-               case PW:
-               case xW:
-               case lW:
-                 return WW;
-               default:
-                 switch (WW = WW && WW.$$typeof) {
-                   case tW:
-                   case wW:
- ... (12 more removed lines; see GitHub link above)
+     function xC(CC, DC) {
+       return CC.push(DC), () => {
+         const lC = CC.indexOf(DC); - 1 !== lC && CC.splice(lC, 1)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19985-L20002` → after: `L283-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L283-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L283-L289) · [Before (L19985-L20002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L19985-L20002)

```diff
-     OW = Symbol.for("react.module.reference"), iW.isFragment = function(WW) {
-       return UW(WW) === NW
-     }
-   },
-   6398: (WW, iW, OW) => {
-     WW.exports = OW(6406)
-   },
-   6021: (WW, iW, OW) => {
-     function mW(WW) {
-       var iW, OW, EW = "";
-       if ("string" == typeof WW || "number" == typeof WW) EW += WW;
-       else if ("object" == typeof WW)
-         if (Array.isArray(WW)) {
-           var NW = WW.length;
-           for (iW = 0; iW < NW; iW++) WW[iW] && (OW = mW(WW[iW])) && (EW && (EW += " "), EW += OW)
-         } else
- ... (2 more removed lines; see GitHub link above)
+     const nC = "replayInput",
+       wC = new Set([...cC.G, ...cC.j].filter((CC => "replayViewerOpen" !== CC && "toggleFreeCam" !== CC)));
+     let uC = null;
+ 
+     function jC() {
+       var CC;
+       return (null !== (CC = aC.d.get("customButtons")) && void 0 !== CC ? CC : []).filter(vC.e).map((CC => CC.keycode))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20004-L20009` → after: `L291-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L291-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L291-L306) · [Before (L20004-L20009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20004-L20009)

```diff
-     OW.d(iW, {
-       d: () => EW
-     });
-     const EW = function() {
-       for (var WW, iW, OW = 0, EW = "", NW = arguments.length; OW < NW; OW++)(WW = arguments[OW]) && (iW = mW(WW)) && (EW && (EW += " "), EW += iW);
-       return EW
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
+           AC.h.subscribe("customBindingsChanged", CC), aC.d.subscribe("customButtons", CC), aC.d.subscribeReset(CC), (0, LC.f)(CC)
+         },
+         now: kC.d
+       }), uC.listen(window, document)), uC
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20012` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L309) · [Before (L20012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20012)

```diff
-   7108: (WW, iW, OW) => {
+   41740: (CC, DC, lC) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20015` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L313) · [Before (L20015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20015)

```diff
-       g: () => LW
+       f: () => LC
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20017-L20018` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L315-L316) · [Before (L20017-L20018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20017-L20018)

```diff
-     var mW = OW(7116),
-       EW = OW(7125);
+     const oC = new Map,
+       aC = [];
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20021-L20068` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L319) · [Before (L20021-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20021-L20068)

```diff
-       var WW, iW, OW = (0, EW.d)().unknown(void 0),
-         PW = OW.domain,
-         LW = OW.range,
-         cW = 0,
-         wW = 1,
-         tW = !1,
-         ZW = 0,
-         xW = 0,
-         lW = .5;
- 
-       function AW() {
-         var OW = PW().length,
-           mW = wW < cW,
-           EW = mW ? wW : cW,
-           NW = mW ? cW : wW;
-         WW = (NW - EW) / Math.max(1, OW - ZW + 2 * xW), tW && (WW = Math.floor(WW)), EW += (NW - EW - WW * (OW - ZW)) * lW, iW = WW * (1 - ZW), tW && (EW = Math.round(EW), iW = Math.round(iW));
- ... (32 more removed lines; see GitHub link above)
+       for (const CC of aC) CC()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20072-L20075` → after: `L323-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L323-L327) · [Before (L20072-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20072-L20075)

```diff
-       var iW = WW.copy;
-       return WW.padding = WW.paddingOuter, delete WW.paddingInner, delete WW.paddingOuter, WW.copy = function() {
-         return PW(iW())
-       }, WW
+       var DC;
+       return oC.set(CC, (null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : 0) + 1), PC(), () => {
+         const DC = oC.get(CC) - 1;
+         0 === DC ? oC.delete(CC) : oC.set(CC, DC), PC()
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20079-L20093` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L331) · [Before (L20079-L20093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20079-L20093)

```diff
-       return PW(NW.apply(null, arguments).paddingInner(1))
-     }
-   },
-   7116: (WW, iW, OW) => {
-     function mW(WW, iW) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(WW);
-           break;
-         default:
-           this.range(iW).domain(WW)
-       }
-       return this
+       return [...oC.keys()]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20096-L20106` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L334-L335) · [Before (L20096-L20106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20096-L20106)

```diff
-     function EW(WW, iW) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof WW ? this.interpolator(WW) : this.range(WW);
-           break;
-         default:
-           this.domain(WW), "function" === typeof iW ? this.interpolator(iW) : this.range(iW)
-       }
-       return this
+     function LC(CC) {
+       aC.push(CC)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20113` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L338) · [Before (L20113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20113)

```diff
-   7125: (WW, iW, OW) => {
+   7713: (CC, DC, lC) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20116` → after: `L341-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L341-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L341-L345) · [Before (L20116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20116)

```diff
-       g: () => wW
+       f: () => PC,
+       g: () => aC,
+       k: () => AC,
+       l: () => LC,
+       p: () => KC
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20118-L20171` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L347-L350) · [Before (L20118-L20171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20118-L20171)

```diff
-     class mW extends Map {
-       constructor(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LW;
-         if (super(), Object.defineProperties(this, {
-             _intern: {
-               value: new Map
-             },
-             _key: {
-               value: iW
-             }
-           }), null != WW)
-           for (const [OW, mW] of WW) this.set(OW, mW)
-       }
-       get(WW) {
-         return super.get(EW(this, WW))
-       }
- ... (38 more removed lines; see GitHub link above)
+     const oC = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       aC = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       PC = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       AC = 3;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20174` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L353) · [Before (L20174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20174)

```diff
-       return null !== WW && "object" === typeof WW ? WW.valueOf() : WW
+       return void 0 === CC ? -1 : aC.indexOf(CC)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20185-L20204` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L356-L357) · [Before (L20185-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20185-L20204)

```diff
-       function NW(mW) {
-         let NW = WW.get(mW);
-         if (void 0 === NW) {
-           if (EW !== wW) return EW;
-           WW.set(mW, NW = iW.push(mW) - 1)
-         }
-         return OW[NW % OW.length]
-       }
-       return NW.domain = function(OW) {
-         if (!arguments.length) return iW.slice();
-         iW = [], WW = new mW;
-         for (const mW of OW) WW.has(mW) || WW.set(mW, iW.push(mW) - 1);
-         return NW
-       }, NW.range = function(WW) {
-         return arguments.length ? (OW = Array.from(WW), NW) : OW.slice()
-       }, NW.unknown = function(WW) {
- ... (4 more removed lines; see GitHub link above)
+     function LC(CC, DC) {
+       return KC(DC) > KC(CC) ? DC : CC
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20207` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L360) · [Before (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20207)

```diff
-   7202: (WW, iW, OW) => {
+   7730: (CC, DC, lC) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20209` → after: `L362-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L362-L365) · [Before (L20209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20209)

```diff
-       e: () => mW
+       d: () => oC,
+       f: () => PC,
+       h: () => KC,
+       j: () => vC
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20211` → after: `L367-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L367-L374) · [Before (L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20211)

```diff
-     Array.prototype.slice;
+     const oC = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((CC => `Key${CC}`)), ...Array.from({
+         length: 10
+       }, ((CC, DC) => `Digit${DC}`)), ...Array.from({
+         length: 12
+       }, ((CC, DC) => `F${DC+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((CC, DC) => `Numpad${DC}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       aC = new Map(oC.map(((CC, DC) => [CC, DC])));
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20214-L20221` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L377-L378) · [Before (L20214-L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20214-L20221)

```diff
-       return "object" === typeof WW && "length" in WW ? WW : Array.from(WW)
-     }
-   },
-   7059: (WW, iW, OW) => {
-     function mW(WW) {
-       return function() {
-         return WW
-       }
+       var DC;
+       return null !== (DC = aC.get(CC)) && void 0 !== DC ? DC : 0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20223-L20234` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L380) · [Before (L20223-L20234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20223-L20234)

```diff
-     OW.d(iW, {
-       d: () => mW
-     })
-   },
-   7063: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => wW
-     });
-     const mW = Math.PI,
-       EW = 2 * mW,
-       NW = 1e-6,
-       PW = EW - NW;
+     const AC = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20237-L20308` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L383) · [Before (L20237-L20308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20237-L20308)

```diff
-       this._ += WW[0];
-       for (let iW = 1, OW = WW.length; iW < OW; ++iW) this._ += arguments[iW] + WW[iW]
-     }
-     class cW {
-       constructor(WW) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == WW ? LW : function(WW) {
-           let iW = Math.floor(WW);
-           if (!(iW >= 0)) throw new Error(`invalid digits: ${WW}`);
-           if (iW > 15) return LW;
-           const OW = 10 ** iW;
-           return function(WW) {
-             this._ += WW[0];
-             for (let iW = 1, mW = WW.length; iW < mW; ++iW) this._ += Math.round(arguments[iW] * OW) / OW + WW[iW]
-           }
-         }(WW)
-       }
- ... (56 more removed lines; see GitHub link above)
+       return /^Key[A-Z]$/.test(CC) ? "letter" : /^(Digit|Numpad)\d$/.test(CC) ? "digit" : AC.has(CC) ? "symbol" : null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20312-L20339` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/140.js#L388) · [Before (L20312-L20339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/140.js#L20312-L20339)

```diff
-       let iW = 3;
-       return WW.digits = function(OW) {
-         if (!arguments.length) return iW;
-         if (null == OW) iW = null;
-         else {
-           const WW = Math.floor(OW);
-           if (!(WW >= 0)) throw new RangeError(`invalid digits: ${OW}`);
-           iW = WW
-         }
-         return WW
-       }, () => new cW(iW)
-     }
-     cW.prototype
-   },
-   6919: (WW, iW, OW) => {
-     OW.d(iW, {
- ... (12 more removed lines; see GitHub link above)
+       return 1 << LC.indexOf(CC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L3)

```diff
- export const ids = [141];
+ export const ids = [141, 142];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L5-L30)

```diff
-   7416: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       Graph: () => fW,
-       debug: () => oO,
-       default: () => eO,
-       graphlib: () => NW,
-       layout: () => bO,
-       util: () => dO,
-       version: () => Ni
-     });
-     var mW = Object.defineProperty,
-       EW = (WW, iW, OW) => ((WW, iW, OW) => iW in WW ? mW(WW, iW, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: OW
- ... (10 more removed lines; see GitHub link above)
+   7759: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L32-L300` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L8) · [Before (L32-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L32-L300)

```diff
-     var PW = Object.defineProperty,
-       LW = (WW, iW) => {
-         for (var OW in iW) PW(WW, OW, {
-           get: iW[OW],
-           enumerable: !0
-         })
-       },
-       cW = class {
-         constructor(WW) {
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L303-L312` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L11-L24) · [Before (L303-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L303-L312)

```diff
-       let iW = new cW(WW.options);
-       return void 0 !== WW.value && iW.setGraph(WW.value), WW.nodes.forEach((WW => {
-         iW.setNode(WW.v, WW.value), WW.parent && iW.setParent(WW.v, WW.parent)
-       })), WW.edges.forEach((WW => {
-         iW.setEdge({
-           v: WW.v,
-           w: WW.w,
-           name: WW.name
-         }, WW.value)
-       })), iW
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L314-L333` → after: `L26-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L26-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L26-L33) · [Before (L314-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L314-L333)

```diff
-     LW({}, {
-       read: () => jW,
-       write: () => lW
-     });
-     var UW = {};
-     LW(UW, {
-       CycleException: () => nW,
-       bellmanFord: () => sW,
-       components: () => MW,
-       dijkstra: () => YW,
-       dijkstraAll: () => yW,
-       findCycles: () => JW,
-       floydWarshall: () => HW,
-       isAcyclic: () => oW,
-       postorder: () => gW,
-       preorder: () => DW,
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L335-L377` → after: `L35-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L35-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L35-L50) · [Before (L335-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L335-L377)

```diff
-     var kW = () => 1;
- 
-     function sW(WW, iW, OW, mW) {
-       return function(WW, iW, OW, mW) {
-         let EW, NW = {},
-           PW = 0,
-           LW = WW.nodes(),
-           cW = function(WW) {
-             let iW = NW[WW.v],
-               mW = NW[WW.w];
-             if (!iW || !mW) return;
-             let PW = OW(WW);
-             iW.distance + PW < mW.distance && (NW[WW.w] = {
-               distance: iW.distance + PW,
-               predecessor: WW.v
-             }, EW = !0)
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L381-L490` → after: `L54-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L54-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L54-L65) · [Before (L381-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L381-L490)

```diff
-     function MW(WW) {
-       let iW, OW = {},
-         mW = [];
- 
-       function EW(mW) {
-         var NW, PW;
-         mW in OW || (OW[mW] = !0, iW.push(mW), null == (NW = WW.successors(mW)) || NW.forEach(EW), null == (PW = WW.predecessors(mW)) || PW.forEach(EW))
-       }
-       return WW.nodes().forEach((function(WW) {
-         iW = [], EW(WW), iW.length && mW.push(iW)
-       })), mW
-     }
-     var KW = class {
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L493-L535` → after: `L68-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L68-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L68-L84) · [Before (L493-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L493-L535)

```diff
- 
-     function yW(WW, iW, OW) {
-       return WW.nodes().reduce((function(mW, EW) {
-         return mW[EW] = YW(WW, EW, iW, OW), mW
-       }), {})
-     }
- 
-     function TW(WW) {
-       let iW = 0,
-         OW = [],
-         mW = {},
-         EW = [];
- 
-       function NW(PW) {
-         var LW;
-         let cW = mW[PW] = {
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L538-L585` → after: `L87-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L87-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L87-L201) · [Before (L538-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L538-L585)

```diff
-       return TW(WW).filter((function(iW) {
-         var OW;
-         let mW = iW[0];
-         return !!mW && (iW.length > 1 || 1 === iW.length && (null != (OW = WW.outEdges(mW, mW)) ? OW : []).length > 0)
-       }))
-     }
-     var hW = () => 1;
- 
-     function HW(WW, iW, OW) {
-       return function(WW, iW, OW) {
-         let mW = {},
-           EW = WW.nodes();
-         return EW.forEach((function(WW) {
-           let NW = {};
-           mW[WW] = NW, NW[WW] = {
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L607-L704` → after: `L206-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L206-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L206-L557) · [Before (L607-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L607-L704)

```diff
-       try {
-         uW(WW)
-       } catch (iW) {
-         if (iW instanceof nW) return !1;
-         throw iW
-       }
-       return !0
-     }
- 
-     function dW(WW, iW, OW, mW, EW) {
-       Array.isArray(iW) || (iW = [iW]);
-       let NW = iW => {
-           var OW;
-           return null != (OW = WW.isDirected() ? WW.successors(iW) : WW.neighbors(iW)) ? OW : []
-         },
-         PW = {};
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

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L847-L1307` → after: `L562-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L562-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L562-L990) · [Before (L847-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L847-L1307)

```diff
-       WW._prev._next = WW._next, WW._next._prev = WW._prev, delete WW._next, delete WW._prev
-     }
- 
-     function Li(WW, iW) {
-       if ("_next" !== WW && "_prev" !== WW) return iW
-     }
-     var ci = class {
-         constructor() {
-           EW(this, "_sentinel");
-           let WW = {};
-           WW._next = WW._prev = WW, this._sentinel = WW
-         }
-         dequeue() {
-           let WW = this._sentinel,
-             iW = WW._prev;
-           if (iW !== WW) return Pi(iW), iW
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1310-L1316` → after: `L993-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L993-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L993-L1168) · [Before (L1310-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L1310-L1316)

```diff
-     var Xi = function(WW) {
-       WW.children(mi).forEach((function iW(OW) {
-         let mW = WW.children(OW),
-           EW = WW.node(OW);
-         if (mW.length && mW.forEach(iW), EW && Object.hasOwn(EW, "minRank")) {
-           EW.borderLeft = [], EW.borderRight = [];
-           for (let iW = EW.minRank, mW = EW.maxRank + 1; iW < mW; ++iW) Bi(WW, "borderLeft", "_bl", OW, EW, iW), Bi(WW, "borderRight", "_br", OW, EW, iW)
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1318-L1496` → after: `L1170-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1170-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1170-L1426) · [Before (L1318-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L1318-L1496)

```diff
-       }))
-     };
- 
-     function Bi(WW, iW, OW, mW, EW, NW) {
-       let PW = {
-           width: 0,
-           height: 0,
-           rank: NW,
-           borderType: iW
-         },
-         LW = EW[iW][NW - 1],
-         cW = CW(WW, "border", PW, OW);
-       EW[iW][NW] = cW, WW.setParent(cW, mW), LW && WW.setEdge(LW, cW, {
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1509-L1700` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1429) · [Before (L1509-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L1509-L1700)

```diff
-       return AW && (jW.barycenter = lW / AW, jW.weight = AW), jW
-     }
- 
-     function iO(WW, iW, OW) {
-       let mW;
-       for (; iW.length && (mW = iW[iW.length - 1]).i <= OW;) iW.pop(), WW.push(mW.vs), OW++;
-       return OW
-     }
- 
-     function OO(WW, iW, OW, mW, EW) {
-       var NW, PW, LW, cW, wW, tW, ZW, xW, lW, AW, bW;
-       let jW = null,
-         UW = EW;
-       "boolean" == typeof mW ? (UW = mW, jW = null) : void 0 !== mW && (jW = mW);
-       let kW = WW.children(iW),
-         sW = WW.node(iW),
- ... (176 more removed lines; see GitHub link above)
+     new Set;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1703-L2015` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1432) · [Before (L1703-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L1703-L2015)

```diff
-       Object.values(iW).forEach((iW => iW.forEach(((iW, OW) => WW.node(iW).order = OW))))
-     }
- 
-     function cO(WW, iW, OW) {
-       if (iW > OW) {
-         let WW = iW;
-         iW = OW, OW = WW
-       }
-       let mW = WW[iW];
-       mW || (WW[iW] = mW = {}), mW[OW] = !0
-     }
- 
-     function wO(WW, iW, OW) {
-       if (iW > OW) {
-         let WW = iW;
-         iW = OW, OW = WW
- ... (297 more removed lines; see GitHub link above)
+       return CC.replace(/^the /, "").localeCompare(DC.replace(/^the /, ""))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2018-L2114` → after: `L1438-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1438-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1438-L1443) · [Before (L2018-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2018-L2114)

```diff
-     function UO(WW, iW, OW) {
-       var mW;
-       let EW = WW.nodes().filter((iW => WW.children(iW).length)),
-         NW = {};
-       EW.forEach((mW => {
-         let EW = WW.node(mW);
-         if (EW && EW.rankdir) {
-           let PW = new fW({
-             multigraph: !0,
-             compound: !0
-           });
-           PW.setGraph({
-             rankdir: EW.rankdir
-           });
-           let LW = WW.children(mW);
-           LW.forEach((iW => {
- ... (81 more removed lines; see GitHub link above)
+     function nC() {
+       const {
+         countries: CC,
+         subdivisions: DC
+       } = function(CC) {
+         const DC = [],
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2116-L2148` → after: `L1445-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1445-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1445-L1458) · [Before (L2116-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2116-L2148)

```diff
-         iW.forEach((iW => {
-           let OW = WW.node(iW);
-           OW && (EW.push({
-             id: iW,
-             node: OW,
-             parent: lW.get(iW)
-           }), WW.removeNode(iW))
-         }));
-         let LW = xW.filter((WW => {
-             let {
-               edge: OW
-             } = WW;
-             return iW.includes(OW.v) || iW.includes(OW.w)
-           })),
-           cW = NW[OW];
-         mW && (PW.push({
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2150-L2152` → after: `L1460-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1460-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1460-L1464) · [Before (L2150-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2150-L2152)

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

#### 19. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2154-L2162` → after: `L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1466) · [Before (L2154-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2154-L2162)

```diff
-       }));
-       let bW = HO(WW),
-         jW = kO(bW, iW, OW, null != (mW = AO.get(WW)) ? mW : null);
-       AO.set(WW, jW), sO(WW, bW), AW.forEach((iW => {
-         let OW = iW.indexOf("\0"),
-           mW = iW.slice(0, OW),
-           EW = iW.slice(OW + 1);
-         WW.hasEdge(mW, EW) && WW.removeEdge(mW, EW)
-       })), PW.forEach((iW => {
+       }((CC => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2164-L2168` → after: `L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1468) · [Before (L2164-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2164-L2168)

```diff
-           clusterId: OW,
-           subgraph: mW,
-           bounds: EW,
-           removedNodes: NW,
-           removedEdges: PW
+           status: DC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2170-L2183` → after: `L1470-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1470-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1470-L1475) · [Before (L2170-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2170-L2183)

```diff
-         var LW, cW;
-         let wW = WW.node(OW),
-           tW = null != (LW = null == wW ? void 0 : wW.x) ? LW : 0,
-           ZW = null != (cW = null == wW ? void 0 : wW.y) ? cW : 0,
-           xW = (EW.minX + EW.maxX) / 2,
-           lW = (EW.Am + EW.bm) / 2;
-         NW.forEach((iW => {
-           let {
-             id: OW,
-             node: mW,
-             parent: EW
-           } = iW;
-           WW.setNode(OW, mW), void 0 !== EW && WW.setParent(OW, EW)
-         })), PW.forEach((iW => {
+         return "off" === DC
+       }));
+       return (0, QC.jsxs)("ul", {
+         children: [(0, QC.jsxs)("li", {
+           children: ["Countries and territories: ", xC.format(CC), "."]
+         }), DC.map((CC => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2185-L2186` → after: `L1477-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1477-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1477-L1478) · [Before (L2185-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2185-L2186)

```diff
-             edge: OW,
-             label: mW
+             country: DC,
+             names: lC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2188-L2216` → after: `L1480-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1480-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1480-L1484) · [Before (L2188-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2188-L2216)

```diff
-           WW.setEdge(OW, mW)
-         })), mW.nodes().forEach((iW => {
-           if (iW === OW) return;
-           let EW = mW.node(iW),
-             NW = WW.node(iW);
-           NW && EW && "number" == typeof EW.x && "number" == typeof EW.y && (NW.x = tW + (EW.x - xW), NW.y = ZW + (EW.y - lW))
-         })), delete wW._dagreClusterSubgraph
-       })), EW.forEach((iW => {
-         var OW, mW;
-         let EW = WW.node(iW),
-           PW = NW[iW];
-         if (EW && EW.rankdir && EW._dagreClusterSubgraph && PW) {
-           let NW = EW._dagreClusterSubgraph,
-             LW = null != (OW = EW.x) ? OW : 0,
-             cW = null != (mW = EW.y) ? mW : 0,
-             wW = (PW.minX + PW.maxX) / 2,
- ... (13 more removed lines; see GitHub link above)
+           return (0, QC.jsxs)("li", {
+             children: ["In ", DC, ": ", xC.format(lC), "."]
+           }, DC)
+         }))]
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2219-L2494` → after: `L1487-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1487-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1487-L1517) · [Before (L2219-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2219-L2494)

```diff
-     function kO(WW, iW, OW) {
-       let mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       var EW, NW;
-       let PW = !1 !== (null == OW ? void 0 : OW.useDynamic),
-         LW = PW && null != (EW = null == mW ? void 0 : mW.graph) ? EW : null,
-         cW = PW && null != (NW = null == mW ? void 0 : mW.rawNodes) ? NW : null;
-       iW("    makeSpaceForEdgeLabels", (() => function(WW) {
-         let iW = WW.graph();
-         iW.ranksep /= 2, WW.edges().forEach((OW => {
-           var mW;
-           let EW = WW.edge(OW);
-           EW.minlen *= 2, "c" !== (null != (mW = EW.labelpos) ? mW : "r").toLowerCase() && ("TB" === iW.rankdir || "BT" === iW.rankdir ? EW.width += EW.labeloffset : EW.height += EW.labeloffset)
-         }))
-       }(WW))), iW("    removeSelfEdges", (() => function(WW) {
-         WW.edges().forEach((iW => {
-           if (iW.v === iW.w) {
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

#### 25. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2497-L2506` → after: `L1520-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1520-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1520-L1529) · [Before (L2497-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2497-L2506)

```diff
-     function sO(WW, iW) {
-       WW.nodes().forEach((OW => {
-         let mW = WW.node(OW),
-           EW = iW.node(OW);
-         mW && (mW.x = EW.x, mW.y = EW.y, mW.order = EW.order, mW.rank = EW.rank, iW.children(OW).length && (mW.width = EW.width, mW.height = EW.height))
-       })), WW.edges().forEach((OW => {
-         let mW = WW.edge(OW),
-           EW = iW.edge(OW);
-         mW.points = EW.points, Object.hasOwn(EW, "x") && (mW.x = EW.x, mW.y = EW.y)
-       })), WW.graph().width = iW.graph().width, WW.graph().height = iW.graph().height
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2533-L2549` → after: `L1532-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1532-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1532-L1612) · [Before (L2533-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2533-L2549)

```diff
-     function HO(WW) {
-       let iW = new fW({
-           multigraph: !0,
-           compound: !0
-         }),
-         OW = uO(WW.graph());
-       return iW.setGraph(Object.assign({}, KO, nO(OW, MO), ii(OW, SO))), WW.nodes().forEach((OW => {
-         let mW = nO(uO(WW.node(OW)), YO);
-         Object.keys(yO).forEach((WW => {
-           void 0 === mW[WW] && (mW[WW] = yO[WW])
-         })), iW.setNode(OW, mW);
-         let EW = WW.parent(OW);
-         void 0 !== EW && iW.setParent(OW, EW)
-       })), WW.edges().forEach((OW => {
-         let mW = uO(WW.edge(OW));
-         iW.setEdge(OW, Object.assign({}, JO, nO(mW, TO), ii(mW, hO)))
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

#### 27. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2551-L2553` → after: `L1614-L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1614-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1614-L1844) · [Before (L2551-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2551-L2553)

```diff
- 
-     function nO(WW, iW) {
-       return Oi(ii(WW, iW), Number)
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

#### 28. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2556-L2561` → after: `L1847-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1847-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1847-L1864) · [Before (L2556-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2556-L2561)

```diff
-     function uO(WW) {
-       let iW = {};
-       return WW && Object.entries(WW).forEach((WW => {
-         let [OW, mW] = WW;
-         "string" == typeof OW && (OW = OW.toLowerCase()), iW[OW] = mW
-       })), iW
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

#### 29. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2564-L2581` → after: `L1867-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1867-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/141.js#L1867-L1884) · [Before (L2564-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/141.js#L2564-L2581)

```diff
-     function oO(WW) {
-       let iW = qW(WW),
-         OW = new fW({
-           compound: !0,
-           multigraph: !0
-         }).setGraph({});
-       return WW.nodes().forEach((iW => {
-         OW.setNode(iW, {
-           label: iW
-         }), OW.setParent(iW, "layer" + WW.node(iW).rank)
-       })), WW.edges().forEach((WW => OW.setEdge(WW.v, WW.w, {}, WW.name))), iW.forEach(((WW, iW) => {
-         let mW = "layer" + iW;
-         OW.setNode(mW, {
-           rank: "same"
-         }), WW.reduce(((WW, iW) => (OW.setEdge(WW, iW, {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L22` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/142.js#L4) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L22)

```diff
-   37898: (WW, iW, OW) => {
-     function mW(WW, iW, OW, mW) {
-       return !(OW && !WW.aimable) && (!iW || WW.gun && "head" !== mW)
-     }
- 
-     function EW(WW) {
-       return Math.max(.1 * WW, 1)
-     }
- 
-     function NW(WW, iW) {
-       return !WW && iW
-     }
-     OW.d(iW, {
-       d: () => NW,
-       f: () => EW,
-       i: () => mW
- ... (3 more removed lines; see GitHub link above)
+   7750: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L27-L60` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/142.js#L12-L17) · [Before (L27-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/142.js#L27-L60)

```diff
-     let mW = null;
-     const EW = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       NW = {
-         crosshairAccuracy: WW => {
-           const iW = EW.crosshairAccuracy.at(-1);
-           iW ? iW.hook(WW) : mW = WW
-         },
-         turnDamageIndicators: WW => {
-           var iW;
-           null === (iW = EW.turnDamageIndicators.at(-1)) || void 0 === iW || iW.hook(WW)
-         },
-         turnSoundCues: WW => {
- ... (18 more removed lines; see GitHub link above)
+     var oC = lC(1312),
+       aC = lC(7759),
+       PC = lC(1431);
+     const AC = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       KC = "https://openai.com/policies/terms-of-use/",
+       LC = "https://openai.com/policies/privacy-policy/";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4005-L4026` → after: `L21-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/142.js#L21-L28) · [Before (L4005-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/142.js#L4005-L4026)

```diff
-         rootId: LW,
-         rot: wW
-       } = mW.j[PW].meta, ZW = (iW, OW) => {
-         let mW = iW,
-           EW = 1;
-         for (let NW = MW(WW, mW, OW, LW, wW); NW && EW < tW; NW = MW(WW, mW, OW, LW, wW)) mW = NW, EW++;
-         return {
-           end: mW,
-           cells: EW
-         }
-       }, jW = ZW(ZW([iW, OW, NW], xW).end, AW).end, UW = ZW(jW, lW).cells, [kW, , sW] = EW.y[wW][lW];
-       let KW = 1;
-       WW: for (; KW < tW; KW++)
-         for (let iW = 0; iW < UW; iW++)
-           if (!MW(WW, [jW[0] + kW * iW, jW[1] - KW + 1, jW[2] + sW * iW], bW, LW, wW)) break WW;
-       return {
- ... (6 more removed lines; see GitHub link above)
+         t: CC
+       } = (0, oC.E)();
+       return (0, PC.jsxs)(PC.Fragment, {
+         children: [CC("superBotXd:deepSeekNotice"), " ", (0, PC.jsx)(aC.c, {
+           href: AC,
+           children: CC("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4029-L4048` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/142.js#L31) · [Before (L4029-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/142.js#L4029-L4048)

```diff
-     function SW(WW, iW) {
-       for (const OW of function(WW) {
-           let {
-             anchor: iW,
-             rot: OW,
-             width: mW,
-             height: NW
-           } = WW;
-           const [PW, , LW] = EW.y[OW][lW], cW = [];
-           for (let EW = 0; EW < NW; EW++)
-             for (let WW = 0; WW < mW; WW++) cW.push([iW[0] + PW * WW, iW[1] - EW, iW[2] + LW * WW]);
-           return cW
-         }(WW))
-         if (jW(iW(OW[0], OW[1], OW[2]))) return OW;
-       return null
-     }
- ... (4 more removed lines; see GitHub link above)
+     function bC() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4050-L4573` → after: `L33-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L33-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/142.js#L33-L43) · [Before (L4050-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/142.js#L4050-L4573)

```diff
-         rootId: LW,
-         rot: wW
-       } = mW.j[PW].meta, tW = [
-         [OW, EW, NW]
-       ], xW = new Set([tW[0].join()]);
-       let lW = tW[0],
-         AW = null;
-       for (let mW = 0; mW < tW.length; mW++) {
-         const OW = tW[mW];
-         if (sW(wW, OW, lW) < 0 && (lW = OW), jW(iW(OW[0], OW[1], OW[2]))) {
-           const iW = KW(WW, OW[0], OW[1], OW[2]);
-           (!AW || sW(wW, iW.anchor, AW.anchor) < 0) && (AW = iW)
-         }
-         for (let iW = 0; iW < 4 && tW.length < ZW; iW++) {
-           const mW = MW(WW, OW, iW, LW, wW);
-           mW && !xW.has(mW.join()) && (xW.add(mW.join()), tW.push(mW))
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L6)

```diff
-   7459: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => mW
+   7761: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => PC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L8-L172` → after: `L8-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L8-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/143.js#L8-L226) · [Before (L8-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/143.js#L8-L172)

```diff
-     const mW = {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L2)

```diff
- export const ids = [144, 714];
+ export const ids = [144];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L4)

```diff
-   37468: (WW, iW, OW) => {
+   7768: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L557` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L8-L17) · [Before (L8-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L8-L557)

```diff
-     var mW = OW(327),
-       EW = OW(4746),
-       NW = OW(4787),
-       PW = OW(4779),
-       LW = OW(4776),
-       cW = OW(1172),
-       wW = OW(39),
-       tW = OW(1856),
-       ZW = OW(1434),
-       xW = OW(1532),
-       lW = OW(1089),
-       AW = OW.n(lW),
-       bW = OW(1782),
-       jW = OW(62),
-       UW = OW(80),
-       kW = OW(3245),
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L561-L564` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L21-L25) · [Before (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L561-L564)

```diff
-         customLobbies: iW,
-         favouriteLobbies: OW,
-         toggleLikeLobby: mW,
-         showReport: EW
+         iconName: DC,
+         iconCountPerGroup: lC,
+         animation: oC,
+         midShowerStart: aC = !1,
+         customClass: PC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L566` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L27) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L566)

```diff
-       const [NW, PW] = (0, jW.useState)(Mi);
+       const [AC, KC] = (0, bC.useState)({});
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L568-L846` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L29-L34) · [Before (L568-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L568-L846)

```diff
-         if (NW >= iW.length) return;
-         let WW = !0;
-         return (0, si.c)().then((() => {
-           WW && PW(NW + Ki)
-         })), () => {
-           WW = !1
-         }
-       }), [NW, iW.length]), (0, eW.jsx)(eW.Fragment, {
-         children: iW.slice(0, NW).map((WW => (0, eW.jsx)(ki.f, {
-           customLobby: WW,
-           favouriteLobbies: OW,
-           toggleLikeLobby: mW,
-           showReport: EW
-         }, WW.name)))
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L872-L917` → after: `L37-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L37-L47) · [Before (L872-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L872-L917)

```diff
-       }), [Ji, XW, mi.gameNameWithVariation, NO, CW]), (0, jW.useEffect)((() => {
-         null !== Di && fi(VW, Di.ownGame)
-       }), [Di, VW]);
-       const AO = !Ji && null === ni;
- 
-       function bO(WW) {
-         (0, Hi.g)(), IW((0, sW.e)(mi.gameNameWithVariation, WW))
-       }(0, jW.useEffect)((() => {
-         AO && (0, FW.navigateToHomePage)()
-       }), [AO]), (0, jW.useEffect)((() => {
-         if (!1 === qi.canCreateCustomLobbies) return;
-         let WW = !0;
-         return null !== qi.showWorldsInsteadOfCustomLobbies && !1 === XW && (zi(!0), HW.e.getFavouriteLobbies(CW).then((WW => {
-           iO(WW)
-         })), HW.e.getOpenCustomLobbies(CW, {
-           gameNameWithVariation: qi.showWorldsInsteadOfCustomLobbies ? "classic" : mi.gameNameWithVariation,
- ... (30 more removed lines; see GitHub link above)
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L919-L1390` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L49) · [Before (L919-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L919-L1390)

```diff
-         });
-       return (0, eW.jsx)(eW.Fragment, {
-         children: (0, eW.jsxs)("article", {
-           className: AW()("GameInformation", {
-             GameInformationFadeIn: Ri,
-             GameInformationReleaseCountdown: "releaseCountdown" === (null === (lW = qi.countdownInformation) || void 0 === lW ? void 0 : lW.type)
-           }),
-           children: [kO && (0, eW.jsx)(MW.c, {
-             meta: kO
-           }), (0, eW.jsxs)("div", {
-             className: "GameInformationInner",
-             children: [(0, eW.jsxs)("div", {
-               className: "GameInformationTop",
-               children: [(0, eW.jsxs)("div", {
-                 className: "GameInformationTopBackgroundContainer",
-                 children: [(0, eW.jsx)("div", {
- ... (456 more removed lines; see GitHub link above)
+         }, lC.left)))))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1394-L1399` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L55-L56) · [Before (L1394-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L1394-L1399)

```diff
-     function sW(WW) {
-       let {
-         schematicId: iW,
-         canOverride: OW,
-         onApprovalChanged: ZW
-       } = WW;
+     function yC() {
+       var CC;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1402` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L59-L61) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L1402)

```diff
-       } = (0, jW.B)(), {
+       } = (0, QC.E)(), {
+         pack: lC
+       } = (0, oC.z)(), {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1404-L1422` → after: `L63-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L63-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L63-L78) · [Before (L1404-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L1404-L1422)

```diff
-       } = (0, LW.e)(), UW = (0, PW.c)(), [kW, sW] = (0, mW.useState)(null), [MW, KW] = (0, mW.useState)(null), [SW, YW] = (0, mW.useState)(!1), yW = (0, mW.useCallback)((() => {
-         KW(null), NW.e.getGameApprovalInfo(lW, iW).then((WW => {
-           UW.current && sW(WW)
-         })).catch((WW => {
-           console.error("Failed to get game approval info", WW), UW.current && KW(xW("studio:approvalLoadFailed"))
-         }))
-       }), [lW, iW, UW, xW]);
-       (0, mW.useEffect)((() => {
-         yW()
-       }), [yW]);
-       const TW = WW => {
-         SW || (YW(!0), NW.e.setGameApproval(lW, iW, WW).then((() => {
-           null === ZW || void 0 === ZW || ZW(), UW.current && yW()
-         })).catch((WW => {
-           console.error("Failed to set game approval", WW)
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1424-L1432` → after: `L80-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L80-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L80-L88) · [Before (L1424-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L1424-L1432)

```diff
-         className: "ApprovalInfoPopupBody",
-         children: [(0, AW.jsx)("h1", {
-           className: "ApprovalInfoPopupTitle",
-           children: xW("studio:approvalTitle")
-         }), !kW && !MW && (0, AW.jsx)("div", {
-           className: "ApprovalInfoPopupLoader",
-           children: (0, AW.jsx)(cW.d, {})
-         }), MW && (0, AW.jsx)("div", {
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
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1434-L1481` → after: `L90-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L90-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/144.js#L90-L98) · [Before (L1434-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/144.js#L1434-L1481)

```diff
-         }), kW && (0, AW.jsxs)(AW.Fragment, {
-           children: [(0, AW.jsx)(bW, {
-             info: kW
-           }), OW && (0, AW.jsxs)("div", {
-             className: "ApprovalInfoPopupActions",
-             children: [!0 !== kW.manualOverride && (0, AW.jsx)(wW.f, {
-               tooltipInner: (0, AW.jsx)("div", {
-                 children: xW("studio:approvalApproveTooltip")
-               }),
-               children: (0, AW.jsxs)(EW.n, {
-                 className: "ApprovalInfoPopupActionButton",
-                 onClick: () => {
-                   TW(!0)
-                 },
-                 disabled: SW,
-                 children: [(0, AW.jsx)(tW.c, {
- ... (32 more removed lines; see GitHub link above)
+         }), (0, hC.jsx)("div", {
+           className: "PurchaseWelcomeText",
+           children: nC
+         }), wC && (0, hC.jsxs)("div", {
+           className: "PurchaseWelcomeWarning",
+           children: [(0, hC.jsx)(cC.b, {
+             name: "circle-info"
+           }), (0, hC.jsx)("div", {
+             children: uC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L7)

```diff
-   9972: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW,
-       e: () => NW
+   7777: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => hC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L9-L19` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/145.js#L8-L16) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/145.js#L9-L19)

```diff
-     var mW = OW(2095);
-     const EW = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       NW = WW => "string" === typeof WW.icon && "" !== WW.icon && "string" === typeof WW.keycode && EW.test(WW.keycode),
-       PW = WW => "Space" === WW ? "_" : mW.h[WW]
-   },
-   37735: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => EW,
-       g: () => NW
-     });
-     let mW = !1;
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L22-L64` → after: `L19-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/145.js#L19-L39) · [Before (L22-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/145.js#L22-L64)

```diff
-       return mW
-     }
- 
-     function NW(WW) {
-       return mW !== WW && (mW = WW, !0)
-     }
-   },
-   41091: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => mW
-     });
-     class mW {
-       constructor(WW) {
-         this.events = WW, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(WW, iW) {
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L66-L388` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/145.js#L41) · [Before (L66-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/145.js#L66-L388)

```diff
-       }
-       getTags() {
-         return null === this.minWindowAvg ? null : {
-           fps_min_bucket: EW(this.minWindowAvg),
-           fps_avg_bucket: EW(this.sampleSum / this.sampleCount)
-         }
-       }
-     }
- 
-     function EW(WW) {
-       return WW < 15 ? "<15" : WW < 30 ? "15-30" : WW < 50 ? "30-50" : "50+"
-     }
- 
-     function NW(WW) {
-       return Math.round(10 * WW) / 10
-     }
- ... (307 more removed lines; see GitHub link above)
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L2)

```diff
- export const ids = [146, 147];
+ export const ids = [146];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L69` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L4) · [Before (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L4-L69)

```diff
-   7532: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => EW
-     });
-     var mW = OW(1283);
- 
-     function EW(WW) {
-       let {
-         href: iW,
-         children: OW
-       } = WW;
-       return (0, mW.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: iW,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (50 more removed lines; see GitHub link above)
+   7785: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L73-L84` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L8-L32) · [Before (L73-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L73-L84)

```diff
-     var mW = OW(62),
-       EW = OW(1172),
-       NW = OW(136),
-       PW = OW(212),
-       LW = OW(1532),
-       cW = OW(1339),
-       wW = OW(25),
-       tW = OW(1787),
-       ZW = OW(4588),
-       xW = OW(4582),
-       lW = OW(4287),
-       AW = OW(1283);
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L88` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L36-L39) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L88)

```diff
-         allowsPersonalizedAds: iW
+         pack: DC,
+         view: lC,
+         favourite: oC,
+         notice: aC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L90-L184` → after: `L41-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L41-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L41-L91) · [Before (L90-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L90-L184)

```diff
-       return (0, AW.jsxs)(AW.Fragment, {
-         children: [(0, AW.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, AW.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, AW.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, AW.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, AW.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, AW.jsxs)("table", {
-           children: [(0, AW.jsxs)("tr", {
-             children: [(0, AW.jsx)("td", {
-               children: (0, AW.jsx)("p", {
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L187-L201` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L94) · [Before (L187-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L187-L201)

```diff
-         }), (0, AW.jsx)("h3", {
-           children: "4.3 Managing Cookies"
-         }), (0, AW.jsx)("p", {
-           children: "You can control cookie settings through your browser. Below are links to guides on how to manage cookies for common browsers:"
-         }), (0, AW.jsxs)("ul", {
-           children: [(0, AW.jsx)("li", {
-             children: "Google Chrome: Go to Settings > Privacy and Security > Clear browsing data > Cookies and other site data."
-           }), (0, AW.jsx)("li", {
-             children: "Mozilla Firefox: Go to Options > Privacy & Security > Cookies and Site Data > Clear Data."
-           }), (0, AW.jsx)("li", {
-             children: "Safari: Go to Preferences > Privacy > Manage Website Data > Remove All."
-           }), (0, AW.jsx)("li", {
-             children: "Microsoft Edge: Go to Settings > Cookies and site permissions > Manage and delete cookies and site data."
-           })]
-         })]
+         })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L207` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L101-L106) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L207)

```diff
-         allowsPersonalizedAds: iW
+         results: DC,
+         loading: lC,
+         failed: oC,
+         onRetry: aC,
+         view: PC,
+         previewView: KC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L209-L553` → after: `L108-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L108-L122) · [Before (L209-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L209-L553)

```diff
-       return (0, AW.jsxs)(AW.Fragment, {
-         children: [(0, AW.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, AW.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, AW.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, AW.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, AW.jsxs)("table", {
-           children: [(0, AW.jsxs)("tr", {
-             children: [(0, AW.jsx)("td", {
-               children: (0, AW.jsx)("p", {
-                 children: "Type of Information"
-               })
-             }), (0, AW.jsx)("td", {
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L555-L556` → after: `L124-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L124-L152) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L555-L556)

```diff
-         }), (0, AW.jsx)("p", {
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L562-L957` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L158) · [Before (L562-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L562-L957)

```diff
-       let {
-         allowsPersonalizedAds: iW
-       } = WW;
-       return (0, AW.jsxs)(AW.Fragment, {
-         children: [(0, AW.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, AW.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security of your i … [truncated]
-         }), (0, AW.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, AW.jsxs)("table", {
-           children: [(0, AW.jsxs)("tr", {
-             children: [(0, AW.jsx)("td", {
-               children: (0, AW.jsx)("p", {
-                 children: "Service Provider"
-               })
- ... (380 more removed lines; see GitHub link above)
+       return "mine" === CC.section ? "shaderPackListing:noOwnPacks" : (0, jC.t)(CC) ? "general:noResults" : "favourites" === CC.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L959-L1136` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L160-L161) · [Before (L959-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L959-L1136)

```diff
-     const kW = {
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1138-L1393` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L163-L164) · [Before (L1138-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L1138-L1393)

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

#### 13. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1406-L1484` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L170-L180) · [Before (L1406-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L1406-L1484)

```diff
-         countries: WW,
-         subdivisions: iW
-       } = function(WW) {
-         const iW = [],
-           OW = [];
-         for (const [mW, EW] of Object.entries(kW))
-           if ("bySubdivision" === EW.status) {
-             const iW = Object.entries(sW).filter((iW => {
-               let [OW, EW] = iW;
-               return OW.startsWith(`${mW}-`) && WW(EW)
-             })).map((WW => {
-               let [, iW] = WW;
-               return iW.name
-             }));
-             iW.length > 0 && OW.push({
-               country: EW.name,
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1486-L1496` → after: `L182-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L182-L187) · [Before (L1486-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L1486-L1496)

```diff
-     function yW() {
-       return (0, AW.jsxs)(AW.Fragment, {
-         children: [(0, AW.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, AW.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, AW.jsx)("p", {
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

#### 15. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1498-L1580` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L189-L197) · [Before (L1498-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L1498-L1580)

```diff
-     function TW() {
-       return (0, AW.jsxs)(AW.Fragment, {
-         children: [(0, AW.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, AW.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, AW.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, AW.jsxs)("ul", {
-           children: [(0, AW.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, AW.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, AW.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, AW.jsx)("li", {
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1582-L1585` → after: `L199-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L199-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L199-L251) · [Before (L1582-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L1582-L1585)

```diff
-     function hW() {
-       const {
-         t: WW
-       } = (0, EW.B)(), iW = !(0, PW.shouldUseUkPrivacyPolicy)(), OW = xW.e ? "2.7" : "2.5";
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

#### 17. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1587-L1691` → after: `L253-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L253-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L253-L283) · [Before (L1587-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L1587-L1691)

```diff
-         className: "LegalText",
-         children: [(0, AW.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: WW("homePage:privacyPolicy")
-         }), (0, AW.jsx)("p", {
-           children: (0, AW.jsxs)("em", {
-             children: ["Last updated: ", ZW.f.toLocaleDateString()]
-           })
-         }), (0, AW.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, AW.jsx)("h2", {
-           children: "1. Who We Are"
-         }), (0, AW.jsx)("p", {
-           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
-         }), (0, AW.jsx)("p", {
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1693-L1700` → after: `L285-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L285-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L285-L391) · [Before (L1693-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L1693-L1700)

```diff
-               })
-             }), (0, AW.jsx)("td", {
-               children: (0, AW.jsxs)("p", {
-                 children: ["AI Helper questions, game code and chats, as section ", OW, " describes"]
-               })
-             }), (0, AW.jsx)("td", {
-               children: (0, AW.jsx)("p", {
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1704-L1717` → after: `L395-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L395-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L395-L401) · [Before (L1704-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L1704-L1717)

```diff
-         }), (0, AW.jsx)("h3", {
-           children: "3.4 YouTube API Services"
-         }), (0, AW.jsxs)("p", {
-           children: ["Bloxd.io uses YouTube API Services to show YouTube videos, livestreams and Shorts from Bloxd creators on our homepage, and to find the YouTube channel that a creator links to their Bloxd profile. By using these features, you agree to be bound by the", " ", ( … [truncated]
-             href: "https://www.youtube.com/t/terms",
-             children: "YouTube Terms of Service"
-           }), "."]
-         }), (0, AW.jsxs)("p", {
-           children: ["YouTube API Services are provided by Google. Google\u2019s use of information is described in the Google Privacy Policy at", " ", (0, AW.jsx)("a", {
-             href: "http://www.google.com/policies/privacy",
-             children: "http://www.google.com/policies/privacy"
-           }), "."]
-         }), (0, AW.jsx)("p", {
-           children: "We only retrieve publicly available YouTube data: video titles, thumbnails, publish dates, view and live viewer counts and live status, and the channel ID for a YouTube handle a creator adds to their profile. We do not ask you to sign in with YouTube or Googl … [truncated]
+         }), (!hD || null !== vD) && (0, BC.jsx)("div", {
+           className: "ShaderPackBrowseScenes",
+           children: (0, BC.jsx)(dC.c, {
+             selected: eC,
+             onSelect: qC,
+             imageUrl: CC => null === vD ? null : (0, LC.q)(EC.clientSideServerUrls.s3Url, vD, CC, "thumb")
+           })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1719-L1808` → after: `L403-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L403-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/146.js#L403-L425) · [Before (L1719-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/146.js#L1719-L1808)

```diff
-           allowsPersonalizedAds: iW
-         }), (0, AW.jsx)("h2", {
-           children: "5. Security Measures"
-         }), (0, AW.jsx)("p", {
-           children: "We take the security of your data seriously. We implement various measures to ensure your personal information is protected and manage it according to applicable data protection laws."
-         }), (0, AW.jsx)("h3", {
-           children: "5.1 Technologies and Procedures"
-         }), (0, AW.jsxs)("ul", {
-           children: [(0, AW.jsx)("li", {
-             children: "We use encryption\xa0and other security technologies to safeguard your personal information during transmission and storage."
-           }), (0, AW.jsx)("li", {
-             children: "Our servers are hosted by trusted partners who apply high security standards to protect the data we store."
-           }), (0, AW.jsx)("li", {
-             children: "We regularly monitor our systems for potential vulnerabilities and use firewalls and anti-virus software to prevent unauthorized access."
-           })]
-         }), (0, AW.jsx)("h3", {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L19` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L17) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L19)

```diff
-   7525: (WW, iW, OW) => {
-     OW.d(iW, {
-       WorldCodeAiChatGptNotice: () => tW,
-       WorldCodeAiDeepSeekNotice: () => wW,
-       d: () => PW,
-       f: () => cW,
-       i: () => LW
-     });
-     var mW = OW(1172),
-       EW = OW(7532),
-       NW = OW(1283);
-     const PW = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       LW = "https://openai.com/policies/terms-of-use/",
-       cW = "https://openai.com/policies/privacy-policy/";
- 
-     function wW() {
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L22-L31` → after: `L20-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L20-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/147.js#L20-L45) · [Before (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/147.js#L22-L31)

```diff
-       } = (0, mW.B)();
-       return (0, NW.jsxs)(NW.Fragment, {
-         children: [WW("superBotXd:deepSeekNotice"), " ", (0, NW.jsx)(EW.d, {
-           href: PW,
-           children: WW("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
-     }
- 
-     function tW() {
+       } = (0, PC.E)();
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
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L34-L42` → after: `L48-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L48-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/147.js#L48-L72) · [Before (L34-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/147.js#L34-L42)

```diff
-       } = (0, mW.B)();
-       return (0, NW.jsxs)(NW.Fragment, {
-         children: [WW("aiHelperChatGpt:notice"), " ", (0, NW.jsx)(EW.d, {
-           href: LW,
-           children: WW("aiHelperChatGpt:terms")
-         }), " ", (0, NW.jsx)(EW.d, {
-           href: cW,
-           children: WW("aiHelperChatGpt:privacyPolicy")
-         })]
+       } = (0, AC.E)();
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
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/148.js#L4)

```diff
-   7541: (WW, iW, OW) => {
+   43405: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/148.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/148.js#L6)

```diff
-       default: () => NW
+       ShaderPackCategory: () => TC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L11` → after: `L8-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L8-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/148.js#L8-L105) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/148.js#L8-L11)

```diff
-     var mW = OW(1172),
-       EW = OW(1283);
- 
-     function NW() {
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L14-L16` → after: `L108-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L108-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/148.js#L108-L150) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/148.js#L14-L16)

```diff
-       } = (0, mW.B)();
-       return (0, EW.jsxs)("div", {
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L18-L22` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/148.js#L152-L159) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/148.js#L18-L22)

```diff
-           className: "BloxdInformationHeader FullyFancyText",
-           children: WW("homePage:termsOfService")
-         }), (0, EW.jsx)("p", {
-           children: (0, EW.jsx)("em", {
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L24-L45` → after: `L161-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L161-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/148.js#L161-L196) · [Before (L24-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/148.js#L24-L45)

```diff
-         }), (0, EW.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these Terms … [truncated]
-         }), (0, EW.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, EW.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, EW.jsx)("h3", {
-           children: "2. Definitions"
-         }), (0, EW.jsx)("p", {
-           children: (0, EW.jsxs)("ul", {
-             children: [(0, EW.jsx)("li", {
-               children: '"Account" means the account you create to access the Services on Bloxd.io.'
-             }), (0, EW.jsx)("li", {
-               children: '"Company" refers to Bloxd LTD and its affiliates, subsidiaries, and associated entities.'
-             }), (0, EW.jsx)("li", {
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L47-L96` → after: `L198-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/148.js#L198-L204) · [Before (L47-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/148.js#L47-L96)

```diff
-           })
-         }), (0, EW.jsx)("h3", {
-           children: "3. Age Requirements"
-         }), (0, EW.jsx)("p", {
-           children: "To use Bloxd.io, you must be at least 13 years old. If you are under 13, you need permission from a parent or guardian. By using our Services, you confirm that you meet this age or permission requirement."
-         }), (0, EW.jsx)("h3", {
-           children: "4. Account Creation and Security"
-         }), (0, EW.jsx)("p", {
-           children: (0, EW.jsxs)("ul", {
-             children: [(0, EW.jsx)("li", {
-               children: "Account Information: You agree to provide accurate and complete information when creating your account. You are responsible for keeping your account information secure and confidential."
-             }), (0, EW.jsx)("li", {
-               children: "Account Security: Notify us immediately if you suspect unauthorized access to your account. We are not liable for any loss or damage arising from your failure to secure your account."
-             })]
-           })
-         }), (0, EW.jsx)("h3", {
- ... (34 more removed lines; see GitHub link above)
+           }), (0, BC.jsx)(UC, {
+             stored: aC,
+             checking: SC,
+             webGpuUsable: EC,
+             changePending: (0, kC.isShaderPackChangePending)(),
+             compiler: vC,
+             t: lC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L98-L219` → after: `L206-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/148.js#L206-L209) · [Before (L98-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/148.js#L98-L219)

```diff
-         }), (0, EW.jsx)("h4", {
-           children: "Cheating and Unfair Play"
-         }), (0, EW.jsxs)("p", {
-           children: ["You may not make, use, share, or promote any cheats, hacks, bots, scripts, or other tools that change how the game works or give players an unfair advantage.", (0, EW.jsxs)("ul", {
-             children: [(0, EW.jsx)("li", {
-               children: "This includes trying to bypass any form of security - including, but not limited to, protections related to client integrity or gameplay action security."
-             }), (0, EW.jsx)("li", {
-               children: "It also includes trying to reverse engineer our game's code in any way, or trying to gain unauthorised access to our systems."
-             }), (0, EW.jsx)("li", {
-               children: "If you do any of these things, we may suspend or ban your account, and we reserve the right to take civil and/or criminal legal action for your actions harming our game, our players, and our business."
-             }), (0, EW.jsx)("li", {
-               children: "If you break these rules - like hacking, cheating, or trying to mess with our game or servers - you agree to pay us \xa325,000 for each violation. This is because it's hard to measure exactly how much damage those actions cause, and this amount is a fair  … [truncated]
-             }), (0, EW.jsx)("li", {
-               children: "These rules apply to everyone, whether or not you have a game account, and even if you used a bot or other automated tool to do it."
-             })]
-           })]
- ... (106 more removed lines; see GitHub link above)
+         }), (0, BC.jsx)(RC.b, {
+           busy: uC || ZC || SC,
+           disabled: uC || ZC || SC || !0 !== EC,
+           onFiles: IC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149];
+ export const ids = [149, 155, 156];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L6)

```diff
-   7545: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       default: () => jW
+   43027: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => cC,
+       installListedShaderPack: () => bC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L8-L35` → after: `L9-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L9-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/149.js#L9-L44) · [Before (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/149.js#L8-L35)

```diff
-     var mW = OW(1616),
-       EW = OW(1653),
-       NW = OW(4058),
-       PW = OW(3147),
-       LW = OW(1532),
-       cW = OW(1605),
-       wW = OW(1107),
-       tW = OW(62),
-       ZW = OW(1391),
-       xW = OW(1283);
- 
-     function lW(WW) {
-       let {
-         iconName: iW,
-         iconCountPerGroup: OW,
-         animation: mW,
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L37-L67` → after: `L46-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L46-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/149.js#L46-L79) · [Before (L37-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/149.js#L37-L67)

```diff
-         LW(WW)
-       }), [OW, EW]), (0, xW.jsx)("div", {
-         className: `IconShower IconShowerAnimation${mW} ${null!==NW&&void 0!==NW?NW:""}`,
-         children: Object.keys(PW).map((WW => PW[WW].map((OW => (0, xW.jsx)("div", {
-           className: `Icon IconGroup${WW}`,
-           style: {
-             left: OW.left,
-             animationDelay: OW.animationDelay
-           },
-           children: (0, xW.jsx)(ZW.c, {
-             name: iW
-           })
-         }, OW.left)))))
-       })
-     }
-     var AW = OW(1172),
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L70-L107` → after: `L82-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L82-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/149.js#L82-L497) · [Before (L70-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/149.js#L70-L107)

```diff
-       const jW = OW ? EW.e[OW] : null,
-         UW = OW ? NW.m[(0, PW.j)(OW)] : null,
-         kW = void 0 !== (null === jW || void 0 === jW ? void 0 : jW.characterSet) || null !== jW && void 0 !== jW && jW.singleItem ? jW.displayName : `${null!==(WW=null===jW||void 0===jW?void 0:jW.displayName)&&void 0!==WW?WW:OW} Pack`,
-         sW = Date.now(),
-         MW = iW((0, bW.o)(sW).nameKey),
-         KW = jW ? `Your ${kW} is Ready!` : `Welcome To ${MW}!`,
-         SW = jW ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
-         YW = jW ? !tW.getOwnedCosmeticPacks().includes(OW) : !(0, bW.h)(tW.getPlayerRanks(), sW),
-         yW = jW ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${MW} instantly, but it could take up to an hour to apply. If you don't have ${MW} after an hour,  … [truncated]
-       return (0, xW.jsxs)("div", {
-         className: "PurchaseWelcome AnimFadeInScaleUp",
-         children: [UW && (0, xW.jsx)(UW, {}), !jW && (0, xW.jsx)(lW, {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L89) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/150.js#L4)

```diff
-   7551: (WW, iW, OW) => {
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L6` → after: `L91-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L91-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/150.js#L91-L104) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/150.js#L6)

```diff
-       default: () => xW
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L16` → after: `L106-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L106-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/150.js#L106-L152) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/150.js#L8-L16)

```diff
-     var mW = OW(1383),
-       EW = OW(62),
-       NW = OW(109),
-       PW = OW(1616),
-       LW = OW(1220),
-       cW = OW(327),
-       wW = OW(671);
-     const tW = new URL(LW.m[cW.c.PRODUCTION]).origin;
-     var ZW = OW(1283);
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L19-L25` → after: `L155-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L155-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/150.js#L155-L290) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/150.js#L19-L25)

```diff
-       const WW = (0, PW.z)();
-       return (0, EW.useEffect)((() => {
-         const iW = NW.currentUrl.getSearchParam("code");
-         NW.currentUrl.removeSearchParam("code"), null === iW && (console.error("No authorization code found in the URL"), window.close());
-         const OW = {
-           type: `oauth_authentication_${WW.providerName}`,
-           code: iW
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L27-L41` → after: `L292-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L292-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/150.js#L292-L381) · [Before (L27-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/150.js#L27-L41)

```diff
-         for (const WW of (EW = window.location.origin) === tW ? [EW, `https://${wW.e}`] : [EW]) {
-           var mW;
-           null === (mW = window.opener) || void 0 === mW || mW.postMessage(OW, WW)
-         }
-         var EW;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, ZW.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, ZW.jsx)(mW.d, {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [151];
+ export const ids = [151, 223, 224];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L4-L6)

```diff
-   7560: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       default: () => gW
+   35825: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L8-L32` → after: `L8-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L8-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L8-L366) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L8-L32)

```diff
-     var mW = OW(62),
-       EW = OW(1616),
-       NW = OW(1089),
-       PW = OW.n(NW),
-       LW = OW(327),
-       cW = OW(7570),
-       wW = OW(1391),
-       tW = OW(1605),
-       ZW = OW(5268),
-       xW = OW(1532),
-       lW = OW(4292),
-       AW = OW(5271),
-       bW = OW(1782),
-       jW = OW(5261),
-       UW = OW(1107),
-       kW = OW(25),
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L36-L39` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L370) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L36-L39)

```diff
-         pack: iW,
-         view: OW,
-         favourite: mW,
-         notice: EW
+         text: DC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L42-L45` → after: `L373-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L373-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L373-L402) · [Before (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L42-L45)

```diff
-         width: NW,
-         height: LW
-       } = cW.n.thumb, {
-         live: ZW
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L47-L48` → after: `L404-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L404-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L404-L416) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L47-L48)

```diff
-       return (0, hW.jsx)("div", {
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L50-L79` → after: `L418-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L418-L429) · [Before (L50-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L50-L79)

```diff
-           className: "ShaderPackCardTile",
-           children: [(0, hW.jsxs)(tW.LinkPreserveSearch, {
-             to: (0, TW.$)(iW.packId),
-             className: "ShaderPackCardLink",
-             children: [ZW && (0, hW.jsx)("img", {
-               className: "ShaderPackCardImage",
-               src: (0, cW.q)(MW.clientSideServerUrls.s3Url, ZW, OW, "thumb"),
-               width: NW,
-               height: LW,
-               loading: "lazy",
-               alt: "",
-               draggable: !1
-             }), ZW && (0, hW.jsx)(JW.c, {
-               item: ZW
-             }), !ZW && (0, hW.jsx)("div", {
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L81-L93` → after: `L431-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L431-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L431-L629) · [Before (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L81-L93)

```diff
-           }), ZW && (0, hW.jsxs)("div", {
-             className: "ShaderPackCardStats",
-             children: [(0, hW.jsxs)("div", {
-               className: "ShaderPackCardUses SmallTextBold",
-               children: [(0, hW.jsx)(wW.c, {
-                 name: "download"
-               }), (0, yW.V)(ZW.downloads)]
-             }), mW && (0, hW.jsx)(xW.y, {
-               onClick: mW.onToggle,
-               isLiked: !0 === mW.isFavourite,
-               isLoading: null === mW.isFavourite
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L97` → after: `L633-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L633-L637) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L97)

```diff
-     var nW = OW(7577);
+ 
+     function qC() {
+       const CC = (0, PC.h)("matchReplay");
+       return null !== CC && (0, hC.b)(CC.key) ? null : CC
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L101-L106` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L641-L643) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L101-L106)

```diff
-         results: iW,
-         loading: OW,
-         failed: mW,
-         onRetry: EW,
-         view: NW,
-         previewView: LW
+         offer: DC,
+         close: lC,
+         escHint: oC = !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L110` → after: `L647-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L647-L649) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L110)

```diff
-       } = (0, SW.B)(), wW = (0, nW.j)(), tW = Date.now(), ZW = null === iW ? 0 : "owned" === iW.kind ? iW.packs.length : iW.page.results.length;
+       } = (0, LC.E)(), PC = (0, iC.k)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
+         isTouchScreen: bC
+       } = (0, vC.n)(["isTouchScreen"]);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L112-L122` → after: `L651-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L651-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L651-L661) · [Before (L112-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L112-L122)

```diff
-         className: PW()("ShaderPackBrowseResults", {
-           Loading: OW && null !== iW
-         }),
-         children: [OW && null === iW && (0, hW.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, hW.jsx)(YW.d, {})
-         }), mW && (0, hW.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [cW("shaderPackListing:loadFailed"), (0, hW.jsx)(xW.f, {
-             onClick: EW,
-             children: cW("general:tryAgain")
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L124-L152` → after: `L663-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L663-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L663-L681) · [Before (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L124-L152)

```diff
-         }), "listing" === (null === iW || void 0 === iW ? void 0 : iW.kind) && ZW > 0 && (0, hW.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: iW.page.results.map((WW => (0, hW.jsx)(HW, {
-             pack: {
-               packId: WW.packId,
-               name: WW.name,
-               live: WW
-             },
-             view: LW,
-             favourite: {
-               isFavourite: wW.isFavourite(WW.packId),
-               onToggle: () => {
-                 wW.toggle(WW.packId)
-               }
-             }
-           }, WW.packId)))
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L158` → after: `L702-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L702-L704) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L158)

```diff
-       return "mine" === WW.section ? "shaderPackListing:noOwnPacks" : (0, TW.u)(WW) ? "general:noResults" : "favourites" === WW.section ? "shaderPackListing:noFavourites" : "general:noResults"
+       CC !== PC && (PC = CC, AC.forEach((DC => {
+         DC(CC)
+       })))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L160-L165` → after: `L706-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L706-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L706-L715) · [Before (L160-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L160-L165)

```diff
-     var dW = OW(7591);
-     const eW = 24,
-       vW = {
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L167-L175` → after: `L717-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L717-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L717-L726) · [Before (L167-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L167-L175)

```diff
-     function gW() {
-       var WW, iW, OW, NW;
-       const {
-         t: YW
-       } = (0, SW.B)(), yW = (0, tW.useNavigatePreserveSearch)(), JW = (0, EW.u)(), {
-         userContext: HW,
-         isUserContextUpdating: oW
-       } = (0, UW.e)(), [gW, DW] = (0, nW.f)(), [VW, pW] = (0, nW.c)(), fW = (0, mW.useRef)(!1), [CW, XW] = (0, ZW.q)(), BW = (0, TW.G)(CW), [qW, RW] = (0, mW.useState)(null !== (WW = BW.searchQuery) && void 0 !== WW ? WW : ""), GW = (0, mW.useRef)(null), {
-         searchQuery: IW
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

#### 17. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L177-L180` → after: `L728-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L728-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L728-L773) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L177-L180)

```diff
-       (0, mW.useEffect)((() => {
-         RW(null !== IW && void 0 !== IW ? IW : ""), GW.current && (GW.current.value = null !== IW && void 0 !== IW ? IW : "")
-       }), [IW]);
-       const [aW, rW] = (0, mW.useState)(null), [zW, FW] = (0, mW.useState)(!1), [QW, Wi] = (0, mW.useState)(!1), [ii, Oi] = (0, mW.useState)(0), mi = (0, mW.useRef)(0), Ei = JSON.stringify(BW), Ni = (0, TW.l)();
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L182-L187` → after: `L775-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L775-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L775-L782) · [Before (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L182-L187)

```diff
-       function Pi() {
-         null !== Ni ? (yW(Ni), kW.d.set({
-           openEverythingMenuName: LW.m.SETTINGS,
-           openSettingsCategory: "kA"
-         })) : yW("/")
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L189-L191` → after: `L784-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L784-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L784-L978) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L189-L191)

```diff
-       function Li(WW) {
-         XW((iW => {
-           (0, TW.kb)(iW, {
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L193-L195` → after: `L980-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L980-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L980-L997) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L193-L195)

```diff
-             pageNumber: 1,
-             ...WW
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L199-L205` → after: `L1032-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L1032-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L1032-L1108) · [Before (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L199-L205)

```diff
-       function ci() {
-         const WW = qW.trim() || null;
-         Li({
-           searchQuery: WW,
-           ...null !== WW && !fW.current && (0, TW.p)(BW) && {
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

#### 22. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L208-L215` → after: `L1161-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L1161-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L1161-L1250) · [Before (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L208-L215)

```diff
-       }(0, jW.c)(Pi), (0, nW.b)(), (0, mW.useEffect)((() => {
-         if (oW) return;
-         const WW = ++mi.current,
-           iW = JSON.parse(Ei);
-         FW(!0), Wi(!1), async function(WW) {
-           if ("mine" === WW.section) return {
-             kind: "owned",
-             packs: await sW.e.getOwnedShaderPacks(HW)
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

#### 23. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L217-L228` → after: `L1252-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L1252-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L1252-L1450) · [Before (L217-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L217-L228)

```diff
-           const iW = "favourites" === WW.section,
-             OW = iW && (0, TW.p)(WW),
-             mW = await sW.e.getShaderPacks(HW, {
-               sort: iW ? TW.e : WW.sort,
-               features: OW ? [] : WW.withFeatures,
-               withoutFeatures: OW ? [] : WW.withoutFeatures,
-               searchQuery: WW.searchQuery,
-               pageNumber: WW.pageNumber,
-               pageSize: eW,
-               onlyFavourites: iW,
-               banned: (0, TW.q)(HW) ? (0, TW.d)(WW.banned) : void 0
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

#### 24. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L230-L231` → after: `L1452-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L1452-L1453) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L230-L231)

```diff
-             kind: "listing",
-             page: mW
+             outcome: "refused",
+             blanks: lC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L233-L234` → after: `L1455-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L1455-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L1455-L1482) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L233-L234)

```diff
-         }(iW).then((iW => {
-           mi.current === WW && rW(iW)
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L236-L238` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L1484) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L236-L238)

```diff
-           mi.current === WW && (console.error("Failed to get shader packs", iW), rW(null), Wi(!0))
-         })).finally((() => {
-           mi.current === WW && FW(!1)
+           console.warn("Screenshot mode: couldn't report a blank photo", CC)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L240-L424` → after: `L1486-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L1486-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L1486-L1546) · [Before (L240-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L240-L424)

```diff
-       }), [Ei, HW, oW, ii]);
-       const [wi, ti] = (0, mW.useState)(null), Zi = null !== (OW = null === (NW = ("listing" === (null === aW || void 0 === aW ? void 0 : aW.kind) ? aW.page.results : (null !== (iW = null === aW || void 0 === aW ? void 0 : aW.packs) && void 0 !== iW ? iW : []).flatMap((WW => WW.l … [truncated]
-       (0, mW.useEffect)((() => {
-         null !== Zi && ti(Zi)
-       }), [Zi]);
-       const xi = "mine" === BW.section,
-         li = (0, TW.q)(HW),
-         Ai = WW => {
-           "explore" !== BW.section && (WW.stopPropagation(), WW.preventDefault(), Li({
-             section: "explore"
-           }))
-         };
-       return (0, hW.jsxs)("div", {
-         className: "ShaderPackBrowse AnimFadeIn",
-         children: [(0, hW.jsx)(xW.b, {
-           onClick: Pi,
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

#### 28. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L426-L427` → after: `L1548-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L1548-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/151.js#L1548-L1869) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/151.js#L426-L427)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152];
+ export const ids = [152, 155, 156];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L4)

```diff
-   7574: (WW, iW, OW) => {
+   7841: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L6)

```diff
-       c: () => LW
+       e: () => AC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L8` → after: `L8-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L8-L58) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L8)

```diff
-     var mW = OW(1089),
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L10-L11` → after: `L60-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L60-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L60-L189) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L10-L11)

```diff
-       NW = OW(1172),
-       PW = OW(1283);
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L15-L16` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L193-L195) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L15-L16)

```diff
-         item: iW,
-         className: OW
+         busy: DC,
+         disabled: lC,
+         onFiles: oC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20-L45` → after: `L199-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L199-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L199-L240) · [Before (L20-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L20-L45)

```diff
-       } = (0, NW.B)();
-       return null === iW.renderId || iW.previewsOutdated ? (0, PW.jsx)("div", {
-         className: EW()("ShaderPackPreviewsNotice", OW),
-         children: (0, PW.jsx)("span", {
-           children: mW(null === iW.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
-     }
-   },
-   7591: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => wW
-     });
-     var mW = OW(1089),
-       EW = OW.n(mW),
-       NW = OW(7570),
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L48-L73` → after: `L243-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L243-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L243-L260) · [Before (L48-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L48-L73)

```diff
-       } = (0, PW.B)();
-       return (0, cW.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: NW.F.map((WW => {
-           const NW = mW(WW);
-           return (0, cW.jsxs)("button", {
-             type: "button",
-             "aria-pressed": WW === iW,
-             className: EW()("ShaderPackViewOption", {
-               Selected: WW === iW
-             }),
-             onClick: () => {
-               OW(WW)
-             },
-             children: [null !== NW && (0, cW.jsx)("img", {
-               src: NW,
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L76-L81` → after: `L263-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L263-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L263-L278) · [Before (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L76-L81)

```diff
-   7577: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => xW,
-       c: () => lW,
-       f: () => ZW,
-       j: () => AW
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L83-L90` → after: `L280-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L280-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L280-L326) · [Before (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L83-L90)

```diff
-     var mW = OW(62),
-       EW = OW(7570),
-       NW = OW(1584),
-       PW = OW(7567),
-       LW = OW(7583),
-       cW = OW(1107);
-     const wW = "shaderPackListingView",
-       tW = "shaderPackListingFilterOpen";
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

#### 11. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L93-L206` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L329-L330) · [Before (L93-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L93-L206)

```diff
-       var WW;
-       const [iW, OW] = (0, LW.d)(wW, EW.F[0]);
-       return [null !== (WW = EW.F.find((WW => WW === iW))) && void 0 !== WW ? WW : EW.F[0], OW]
-     }
- 
-     function xW() {
-       (0, mW.useEffect)((() => () => {
-         window.location.pathname.startsWith(PW.W) || (0, PW.j)()
-       }), [])
-     }
- 
-     function lW() {
-       return (0, LW.d)(tW, !1)
-     }
- 
-     function AW() {
- ... (98 more removed lines; see GitHub link above)
+       return QC(XC)
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L209-L249` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L333) · [Before (L209-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L209-L249)

```diff
-       return WW.withFeatures.includes(iW) ? "with" : WW.withoutFeatures.includes(iW) ? "without" : null
-     }
- 
-     function UW(WW) {
-       return null === WW ? "with" : "with" === WW ? "without" : null
-     }
- 
-     function kW(WW) {
-       return "with" === WW ? "only" : null === WW ? "include" : void 0
-     }
- 
-     function sW(WW, iW) {
-       const OW = jW(WW, iW),
-         mW = WW => WW.filter((WW => WW !== iW));
-       return {
-         withFeatures: null === OW ? [...WW.withFeatures, iW] : mW(WW.withFeatures),
- ... (25 more removed lines; see GitHub link above)
+       return "active" === xC(CC, DC).kind
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L254-L353` → after: `L338-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L338-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L338-L375) · [Before (L254-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L254-L353)

```diff
-       const mW = dW(iW);
-       (0, NW.j)(WW, MW, "explore" === iW.section ? null : iW.section), (0, NW.j)(WW, KW, iW.sort === TW ? null : iW.sort), (0, NW.j)(WW, SW, mW === JW ? null : mW), (0, NW.j)(WW, YW, iW.searchQuery), (0, NW.j)(WW, yW, null !== (OW = kW(iW.banned)) && void 0 !== OW ? OW : null), ( … [truncated]
-     }
- 
-     function nW(WW) {
-       const iW = new URLSearchParams;
-       return HW(iW, {
-         section: "explore",
-         sort: TW,
-         withFeatures: "strict" === WW ? [WW] : [WW, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${PW}?${iW.toString()}`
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L357-L360` → after: `L379-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L379-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L379-L395) · [Before (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L357-L360)

```diff
-       const [NW, PW] = (0, mW.useState)(null !== (OW = EW.i.getItem(WW)) && void 0 !== OW ? OW : iW);
-       return [NW, iW => {
-         EW.i.setItem(WW, iW), PW(iW)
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

#### 15. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L363` → after: `L398-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L398-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L398-L423) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L363)

```diff
-   7570: (WW, iW, OW) => {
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L375-L382` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L426) · [Before (L375-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L375-L382)

```diff
-       f: () => lW,
-       g: () => sW,
-       i: () => SW,
-       j: () => cW,
-       n: () => EW,
-       q: () => KW,
-       u: () => NW,
-       x: () => LW
+       i: () => KC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L384-L396` → after: `L428-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L428-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L428-L443) · [Before (L384-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L384-L396)

```diff
-     const mW = ["forest", "desert", "water", "night", "cave"];
-     const EW = {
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L398-L425` → after: `L445-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L445-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L445-L478) · [Before (L398-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L398-L425)

```diff
-       },
-       NW = ["popular", "updated", "newest"],
-       PW = 3,
-       LW = 32,
-       cW = 300;
- 
-     function wW(WW, iW) {
-       return WW.slice(0, iW).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const tW = 64,
-       ZW = 512,
-       xW = 18e5;
- 
-     function lW(WW) {
-       const iW = WW,
-         OW = null === iW || void 0 === iW ? void 0 : iW.files;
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L427-L439` → after: `L480-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L480-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/152.js#L480-L501) · [Before (L427-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/152.js#L427-L439)

```diff
-       return WW === UW || null !== (iW = null === WW || void 0 === WW ? void 0 : WW.startsWith(kW)) && void 0 !== iW && iW
-     }
- 
-     function MW(WW, iW) {
-       return `shaderPacks/${WW}/${iW}.json`
-     }
- 
-     function KW(WW, iW, OW, mW) {
-       return null === iW.renderId ? SW(WW, iW.baselineVersion, OW, mW) : `${WW}/${function(WW,iW,OW,mW){return`shaderPacks/${WW}/${iW}/${OW}-${mW}.webp`}(iW.packId,iW.renderId,OW,mW)}`
-     }
- 
-     function SW(WW, iW, OW, mW) {
-       return `${WW}/${function(WW,iW,OW){return`shaderPacks/baseline/${WW}/${iW}-${OW}.webp`}(iW,OW,mW)}`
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/153.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/153.js#L4)

```diff
-   42556: (WW, iW, OW) => {
+   7851: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/153.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/153.js#L6)

```diff
-       ShaderPackCategory: () => oW
+       loadPageShaderPackCompiler: () => kD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L36` → after: `L8-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L8-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L605) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L36)

```diff
-     var mW = OW(62),
-       EW = OW(1616),
-       NW = OW(1532),
-       PW = OW(1605),
-       LW = OW(1172),
-       cW = OW(100),
-       wW = OW(25),
-       tW = OW(1729),
-       ZW = OW(7621),
-       xW = OW(315),
-       lW = OW(7656),
-       AW = OW(7648),
-       bW = OW(7659),
-       jW = OW(7567),
-       UW = OW(5910),
-       kW = OW(5952),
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L38-L47` → after: `L607-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L607-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/153.js#L607-L618) · [Before (L38-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/153.js#L38-L47)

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

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L49-L234` → after: `L620-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L620-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/153.js#L620-L628) · [Before (L49-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/153.js#L49-L234)

```diff
- 
-     function nW(WW, iW) {
-       return "failedRecheck" === WW && iW.listing ? "shaderPack:statusFailedRecheckListed" : HW[WW]
-     }
- 
-     function uW(WW) {
-       let {
-         stored: iW,
-         checking: OW,
-         webGpuUsable: mW,
-         changePending: EW,
-         compiler: NW,
-         t: PW
-       } = WW;
-       const LW = function(WW, iW, OW, mW, EW) {
-           const NW = (0, lW.storedPackOutcome)(WW, EW);
- ... (170 more removed lines; see GitHub link above)
+     var PC = lC(5801);
+ 
+     function AC(CC) {
+       const DC = Object.prototype.hasOwnProperty.call(aC, CC) ? aC[CC]() : void 0;
+       if (void 0 !== DC) return {
+         sha256: DC,
+         onMismatch: PC.z
+       };
+       throw new oC.j(`${CC} has no release digest, so this build refuses it`)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L237` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/153.js#L631) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/153.js#L237)

```diff
-   7567: (WW, iW, OW) => {
+   7872: (CC, DC, lC) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L239-L448` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/153.js#L633) · [Before (L239-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/153.js#L239-L448)

```diff
-       $: () => cW,
-       B: () => AW,
-       E: () => UW,
-       G: () => hW,
-       K: () => tW,
-       M: () => nW,
-       N: () => bW,
-       Q: () => VW,
-       S: () => gW,
-       W: () => PW,
-       _: () => DW,
-       bb: () => LW,
-       cb: () => eW,
-       d: () => kW,
-       e: () => TW,
-       f: () => jW,
- ... (194 more removed lines; see GitHub link above)
+       b: () => EC,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L451-L452` → after: `L636-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L636-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/153.js#L636-L727) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/153.js#L451-L452)

```diff
-       e: () => bW,
-       f: () => lW,
+       f: () => iC
+     });
+     var oC = lC(7874);
+     const aC = 6,
+       PC = 3,
+       AC = 1,
+       KC = 2,
+       LC = 4,
+       vC = 8,
+       bC = 16,
+       cC = 32,
+       hC = 64,
+       kC = 128,
+       QC = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];
+ 
+     function rC(CC) {
+ ... (76 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L456-L459` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/153.js#L730-L731) · [Before (L456-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/153.js#L456-L459)

```diff
-       n: () => EW,
-       q: () => KW,
-       u: () => NW,
-       x: () => LW
+       l: () => aC,
+       m: () => PC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L461-L516` → after: `L733-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L733-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/153.js#L733-L754) · [Before (L461-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/153.js#L461-L516)

```diff
-     const mW = ["forest", "desert", "water", "night", "cave"];
-     const EW = {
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
-         }
-       },
-       NW = ["popular", "updated", "newest"],
- ... (40 more removed lines; see GitHub link above)
+     const oC = ["terrain", "liquid", "model"];
+ 
+     function aC() {
+       const CC = [];
+       for (const DC of [!1, !0])
+         for (const lC of oC) CC.push({
+           strict: DC,
+           program: lC
+         });
+       return CC
+     }
+ 
+     function PC(CC) {
+       return `${CC.strict?"strict":"allow"}.${CC.program}`
+     }
+ 
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154, 159, 160];
+ export const ids = [154];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L340` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/154.js#L4) · [Before (L4-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L340)

```diff
-   42022: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => ZW,
-       installListedShaderPack: () => tW
-     });
-     var mW = OW(7570),
-       EW = OW(5970),
-       NW = OW(1185),
-       PW = OW(7621),
-       LW = OW(5961),
-       cW = OW(7656),
-       wW = OW(7648);
-     async function tW(WW) {
-       const iW = await (0, PW.loadPageShaderPackCompiler)();
-       if (null === iW) return {
-         kind: "failed",
- ... (321 more removed lines; see GitHub link above)
+   38019: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L437-L440` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/154.js#L10-L11) · [Before (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/154.js#L437-L440)

```diff
-       n: () => EW,
-       q: () => KW,
-       u: () => NW,
-       x: () => LW
+       k: () => YC,
+       l: () => NC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L442` → after: `L13-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L13-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/154.js#L13-L535) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/154.js#L442)

```diff
-     const mW = ["forest", "desert", "water", "night", "cave"];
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
+ ... (507 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L444-L497` → after: `L537-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L537-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/154.js#L537-L558) · [Before (L444-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/154.js#L444-L497)

```diff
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
-         }
-       },
-       NW = ["popular", "updated", "newest"],
-       PW = 3,
-       LW = 32,
- ... (38 more removed lines; see GitHub link above)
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
+     };
+     var PC = lC(5801);
+ 
+     function AC(CC) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L6)

```diff
-   53928: (WW, iW, OW) => {
-     OW.d(iW, {
-       startHarnessShaderPack: () => ZW
+   7869: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       loadShaderPackTextures: () => AC,
+       shaderPackTextures: () => KC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L8-L113` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/155.js#L9-L11) · [Before (L8-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/155.js#L8-L113)

```diff
-     var mW = OW(7570),
-       EW = OW(5970),
-       NW = OW(7646),
-       PW = OW(7621),
-       LW = OW(5961),
-       cW = OW(40448),
-       wW = OW(7637),
-       tW = OW(7648);
-     async function ZW(WW, iW) {
-       const {
-         stored: OW,
-         info: ZW
-       } = await async function(WW, iW) {
-         const OW = await async function(WW) {
-           const iW = await fetch(WW);
-           if (!iW.ok) throw new Error(`Couldn't fetch the shader pack at ${WW}: HTTP ${iW.status}`);
- ... (90 more removed lines; see GitHub link above)
+     var oC = lC(6206);
+     let aC = null,
+       PC = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L115-L151` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/155.js#L13-L21) · [Before (L115-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/155.js#L115-L151)

```diff
-     function ZW(WW, iW, OW) {
-       return {
-         manifest: WW.manifest,
-         files: (0, mW.A)(WW.files),
-         validation: iW,
-         ...OW && {
-           listing: OW
-         }
-       }
-     }
- 
-     function xW(WW) {
-       return Object.keys(WW.files).map((iW => ({
-         path: iW,
-         source: WW.files[iW]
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L155-L381` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/155.js#L25-L26) · [Before (L155-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/155.js#L155-L381)

```diff
-       return AW(kW)
-     }
- 
-     function MW(WW, iW) {
-       return "active" === KW(WW, iW).kind
-     }
- 
-     function KW(WW, iW) {
-       var OW;
-       return null === WW ? {
-         kind: "none",
-         reason: "nothingStored"
-       } : yW(WW) ? {
-         kind: "none",
-         reason: "otherApiVersion"
-       } : !1 !== (null === (OW = WW.validation) || void 0 === OW ? void 0 : OW.ok) || WW.validation.fromRecheck ? null === iW ? {
- ... (211 more removed lines; see GitHub link above)
+       if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return aC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 159, 160];
+ export const ids = [155, 156];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L263` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L4) · [Before (L4-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L263)

```diff
-   7609: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
-     });
-     var mW = OW(5952),
-       EW = OW(1283);
-     const NW = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel"
-     };
- 
-     function PW(WW) {
-       let {
- ... (244 more removed lines; see GitHub link above)
+   7886: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L280-L285` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L21-L26) · [Before (L280-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L280-L285)

```diff
-     var mW = OW(5970),
-       EW = OW(5961),
-       NW = OW(39),
-       PW = OW(4666),
-       LW = OW(7659),
-       cW = OW(7637);
+     var oC = lC(6206),
+       aC = lC(6198),
+       PC = lC(46),
+       AC = lC(4965),
+       KC = lC(7893),
+       LC = lC(7869);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L318` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L59) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L318)

```diff
-       return AW((async () => JSON.stringify(await (0, LW.g)()) === JSON.stringify(WW) && (null === iW ? (await kW(), !0) : UW(iW, OW))))
+       return QC((async () => JSON.stringify(await (0, KC.h)()) === JSON.stringify(CC) && (null === DC ? (await XC(), !0) : iC(DC, lC))))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L321` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L62) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L321)

```diff
-       const OW = await NW.f.setItem(LW.c, WW);
+       const lC = await PC.h.setItem(KC.d, CC);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L325` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L66) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L325)

```diff
-       await NW.f.removeItem(LW.c), NW.i.removeItem(PW.b)
+       await PC.h.removeItem(KC.d), PC.i.removeItem(AC.e)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L362` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L103) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L362)

```diff
-       NW.j.setItem(wW, performance.timeOrigin)
+       PC.m.setItem(vC, performance.timeOrigin)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L366` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L107) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L366)

```diff
-       return NW.j.getItem(wW) === performance.timeOrigin
+       return PC.m.getItem(vC) === performance.timeOrigin
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L370` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L111) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L370)

```diff
-       return !(0, EW.g)(WW.manifest.apiVersion)
+       return !(0, aC.i)(CC.manifest.apiVersion)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L374` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L115) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L374)

```diff
-       return tW ??= WW.IH((0, cW.shaderPackTextures)()), tW
+       return bC ??= CC.tV((0, LC.shaderPackTextures)()), bC
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L384` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L125) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L384)

```diff
-         nW(await (0, LW.g)(!0), WW)
+         ZC(await (0, KC.h)(!0), CC)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L390` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L131) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L390)

```diff
-         NW.i.removeItem(PW.b)
+         PC.i.removeItem(AC.e)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L395` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L136) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L395)

```diff
-       MW(WW, iW) ? NW.i.setItem(PW.b, !0) : NW.i.removeItem(PW.b)
+       EC(CC, DC) ? PC.i.setItem(AC.e, !0) : PC.i.removeItem(AC.e)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L398` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L139) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L398)

```diff
-   7637: (WW, iW, OW) => {
+   7869: (CC, DC, lC) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L403` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L144) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L403)

```diff
-     var mW = OW(5970);
+     var oC = lC(6206);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L408` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L149) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L408)

```diff
-       return NW ??= Promise.all([OW.e(85), OW.e(126)]).then((() => OW(42015))).then((WW => {
+       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L414` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/156.js#L155) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/156.js#L414)

```diff
-         return EW ??= (0, mW.o)(OW, NW, iW), EW
+         return aC ??= (0, oC.m)(lC, PC, DC), aC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L818) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L4)

```diff
-   7621: (WW, iW, OW) => {
+   35648: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => KC,
+       g: () => AC
+     });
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
+ ... (799 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6` → after: `L820-L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L820-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L820-L2466) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L6)

```diff
-       loadPageShaderPackCompiler: () => li
+       BUILT_IN_ANIMATIONS_SITE: () => DD,
+       CAMERA_DIRECTOR_SITE: () => KD,
+       CORE_ERRORS_SITE: () => WC,
+       EVENT_OVERFLOW_SITE: () => CD,
+       FIRST_VIEW_SITE: () => aD,
+       GraphicsLostError: () => Pl,
+       JOIN_SITE: () => fC,
+       LEAVE_SITE: () => GC,
+       MAIN_THREAD_SITE: () => PD,
+       MODEL_FEED_SITE: () => gC,
+       MODEL_POOL_SITE: () => zC,
+       NON_FATAL_LOKI_REPORTS_PER_PAGE: () => bD,
+       NON_FATAL_REPORTS_PER_SESSION: () => ZD,
+       PREVIEW_ANIMATIONS_SITE: () => pC,
+       RENDER_RELOAD_SITE: () => NC,
+       REQUEST_DEVICE_SITE: () => AD,
+ ... (1631 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8-L23` → after: `L2468-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2468-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2468-L2504) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L8-L23)

```diff
-     var mW = {};
-     OW.r(mW), OW.d(mW, {
-       mNW: () => EW,
-       dWW: () => NW,
-       default: () => qW,
-       ENW: () => PW,
-       NNW: () => LW,
-       initSync: () => BW,
-       qt: () => cW,
-       smW: () => wW,
-       PNW: () => tW,
-       LNW: () => ZW,
-       fn: () => xW,
-       cNW: () => lW,
-       IH: () => AW,
-       wNW: () => bW
+     var oC = lC(3907),
+       aC = lC(2641),
+       PC = lC(38326),
+       AC = lC(38277),
+       KC = lC(38334),
+       LC = lC(38320),
+       vC = lC(38337);
+     const bC = "seat reservation expired.",
+       cC = "early_leave";
+ 
+     function hC(CC) {
+       if (CC instanceof AC.d) return "expected";
+       if (CC instanceof LC.y) return CC.networkLost ? "expected" : "unrecognised";
+       if (CC instanceof LC.e) {
+         if ("closed" === CC.stage && (0 === CC.code || (0, aC.e)(CC.code))) return "expected";
+         if ("roomError" === CC.stage && (CC.serverText === bC || CC.serverText === cC)) return "expected"
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L26-L28` → after: `L2525-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2525-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2525-L2529) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L26-L28)

```diff
-       static __wrap(WW) {
-         const iW = Object.create(EW.prototype);
-         return iW.__wbg_ptr = WW, UW.register(iW, iW.__wbg_ptr, iW), iW
+       constructor(CC, DC, lC) {
+         var oC, aC, AC, KC;
+         let LC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         this.files = CC, this.build = DC, this.onFailure = lC, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.pb = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFi … [truncated]
+         for (const PC of CC.startup) this.request(PC)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L30-L32` → after: `L2531-L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2531-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2531-L2532) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L30-L32)

```diff
-       __destroy_into_raw() {
-         const WW = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, UW.unregister(this), WW
+       get startupDone() {
+         return 0 === this.startupLeft.size
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L34-L36` → after: `L2534-L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2534-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2534-L2535) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L34-L36)

```diff
-       free() {
-         const WW = this.__destroy_into_raw();
-         fW.iYZ0(WW, 0)
+       get waiting() {
+         return this.ready.length
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L38-L39` → after: `L2537-L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2537-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2537-L2567) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L38-L39)

```diff
-       get tNW() {
-         let WW, iW;
+       get asking() {
+         return this.pending.size
+       }
+       get inFlight() {
+         return this.pending.size - this.ready.length
+       }
+       get unanswered() {
+         return this.written.size
+       }
+       get keptBytes() {
+         return this.keptTotal
+       }
+       drawnUrl(CC) {
+         return this.drawn.get(CC)
+       }
+       request(CC) {
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L41-L44` → after: `L2569-L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2569-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2569-L2571) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L41-L44)

```diff
-           const OW = fW.sXz4(this.__wbg_ptr);
-           return WW = OW[0], iW = OW[1], YW(OW[0], OW[1])
-         } finally {
-           fW.mMWd(WW, iW, 1)
+           oC = await Promise.all(lC.map((CC => this.wanted(CC))))
+         } catch {
+           return null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L47-L50` → after: `L2595-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2595-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2595-L2599) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L47-L50)

```diff
-       get features() {
-         const WW = fW.Nz1o(this.__wbg_ptr);
-         var iW = sW(WW[0], WW[1]);
-         return fW.mMWd(WW[0], 4 * WW[1], 4), iW
+       taken(CC, DC) {
+         const lC = new Set,
+           oC = new Set;
+         for (const aC of Array.from(DC)) 0 === (aC & vC) ? lC.add(aC) : oC.add((aC & ~vC) >>> 0);
+         for (const [aC, PC] of this.written) PC.seq > CC || (this.written.delete(aC), lC.has(PC.seq) ? this.refusedFile(aC, PC) : this.takenFile(aC, PC, !PC.empty && !oC.has(PC.seq)))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L52-L55` → after: `L2601-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2601-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2601-L2617) · [Before (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L52-L55)

```diff
-       get hooks() {
-         const WW = fW.Gap1(this.__wbg_ptr);
-         var iW = MW(WW[0], WW[1]).slice();
-         return fW.mMWd(WW[0], 1 * WW[1], 1), iW
+       takenFile(CC, DC, lC) {
+         const {
+           attempt: oC
+         } = DC;
+         if (lC) {
+           var aC;
+           this.drawn.set(CC, DC.url), this.undrawn.delete(CC), void 0 !== oC.inPlaceOf ? this.refusedPack.set(CC, oC.inPlaceOf) : oC.eK || this.refusedPack.delete(CC), null === (aC = this.onTaken) || void 0 === aC || aC.call(this, CC, !0);
+           const lC = this.pending.get(CC);
+           if (!0 === (null === lC || void 0 === lC ? void 0 : lC.eK) && lC.url !== DC.url) {
+             const lC = this.rc(CC, !0);
+             lC.eK = !0, lC.recheck = !0, this.fetch(CC, lC, DC.url)
+           }
+         } else {
+           var PC;
+           this.drawn.has(CC) || this.undrawn.add(CC), null === (PC = this.onTaken) || void 0 === PC || PC.call(this, CC, !1)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L57-L58` → after: `L2619-L2627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2619-L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2619-L2627) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L57-L58)

```diff
-       mapValidationMessage(WW, iW, OW, mW, EW) {
-         let NW, PW;
+       refusedFile(CC, DC) {
+         var lC, oC;
+         if (null === (lC = this.onTaken) || void 0 === lC || lC.call(this, CC, !1), this.refusedPack.set(CC, DC.url), this.pending.has(CC)) return void(null === (oC = this.onPackFileFailed) || void 0 === oC || oC.call(this, CC, QC(DC.url)));
+         const aC = this.rc(CC, DC.attempt.ask);
+         aC.recheck = DC.attempt.recheck, this.afterRefusal(CC, aC, DC.url)
+       }
+       async afterRefusal(CC, DC, lC) {
+         var oC;
+         let aC;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L60-L66` → after: `L2629-L2631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2629-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2629-L2631) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L60-L66)

```diff
-           const wW = fW.cNpm(this.__wbg_ptr, WW, iW, OW, kW(mW), kW(EW));
-           var LW = wW[0],
-             cW = wW[1];
-           if (wW[3]) throw LW = 0, cW = 0, dW(wW[2]);
-           return NW = LW, PW = cW, YW(LW, cW)
-         } finally {
-           fW.mMWd(NW, PW, 1)
+           aC = await this.wanted(CC)
+         } catch (PC) {
+           return void(this.pending.get(CC) === DC && this.giveUp(CC, DC, lC, PC))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L69-L72` → after: `L2635-L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2635-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2635-L2645) · [Before (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L69-L72)

```diff
-       get moduleCodes() {
-         const WW = fW.LkJH(this.__wbg_ptr);
-         var iW = sW(WW[0], WW[1]);
-         return fW.mMWd(WW[0], 4 * WW[1], 4), iW
+       rc(CC, DC) {
+         const lC = {
+           url: void 0,
+           ask: DC,
+           eK: !1,
+           recheck: !1,
+           inPlaceOf: void 0
+         };
+         this.pending.set(CC, lC);
+         for (let oC = this.ready.length - 1; oC >= 0; oC--) this.ready[oC].file === CC && this.ready.splice(oC, 1);
+         return lC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L74-L75` → after: `L2647-L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2647-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2647-L2709) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L74-L75)

```diff
-       get ZNW() {
-         let WW, iW;
+       async wanted(CC) {
+         const DC = await this.files.url(CC);
+         return null !== DC && this.refusedPack.get(CC) === DC ? {
+           url: await this.files.shippedUrl(CC),
+           inPlaceOf: DC
+         } : {
+           url: DC,
+           inPlaceOf: void 0
+         }
+       }
+       fetchWanted(CC, DC) {
+         const lC = this.files.url(CC);
+         lC instanceof Promise ? lC.then((lC => {
+           this.fetchFound(CC, DC, lC)
+         }), (lC => {
+           this.pending.get(CC) === DC && this.giveUp(CC, DC, "", lC)
+ ... (47 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L77-L80` → after: `L2711-L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2711-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2711-L2713) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L77-L80)

```diff
-           const OW = fW.vBWS(this.__wbg_ptr);
-           return WW = OW[0], iW = OW[1], YW(OW[0], OW[1])
-         } finally {
-           fW.mMWd(WW, iW, 1)
+           PC = await this.files.shippedUrl(CC)
+         } catch (KC) {
+           AC = KC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L83-L86` → after: `L2721-L2728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2721-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2721-L2728) · [Before (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L83-L86)

```diff
-       get reads() {
-         const WW = fW.LjCS(this.__wbg_ptr);
-         var iW = sW(WW[0], WW[1]);
-         return fW.mMWd(WW[0], 4 * WW[1], 4), iW
+       giveUp(CC, DC, lC, aC) {
+         let PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         this.onFailure({
+           file: CC,
+           url: rC(lC),
+           error: aC,
+           startup: this.startupLeft.has(CC)
+         }), DC.ask || !this.drawn.has(CC) ? (0, oC.ab)(aC) ? this.queueRecord(CC, DC, lC, bC, Promise.resolve((0, AC.h)(CC, (0, KC.l)(aC))), PC) : this.buildFile(CC, DC, lC, bC, PC) : this.pending.delete(CC)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L88-L91` → after: `L2730-L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2730-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2730-L2772) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L88-L91)

```diff
-       get validationModuleCodes() {
-         const WW = fW.Dqas(this.__wbg_ptr);
-         var iW = sW(WW[0], WW[1]);
-         return fW.mMWd(WW[0], 4 * WW[1], 4), iW
+       async resendIfChanged(CC) {
+         var DC;
+         if (0 !== (CC & PC.h)) return;
+         let lC;
+         try {
+           lC = await this.wanted(CC)
+         } catch {
+           return
+         }(null !== (DC = lC.url) && void 0 !== DC ? DC : void 0) === this.drawn.get(CC) || this.pending.has(CC) || this.written.has(CC) || this.fetch(CC, this.rc(CC, !1), lC.url, lC.inPlaceOf)
+       }
+       drain(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (null === CC) return;
+         let lC = 0,
+           oC = 0;
+         for (; oC < this.ready.length && lC < 262144;) {
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L93-L96` → after: `L2774-L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2774-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2774-L2823) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L93-L96)

```diff
-       get validationModuleKeys() {
-         const WW = fW.zCLh(this.__wbg_ptr);
-         var iW = MW(WW[0], WW[1]).slice();
-         return fW.mMWd(WW[0], 1 * WW[1], 1), iW
+     }
+ 
+     function QC(CC) {
+       return new hC(`presentation refused ${rC(CC)}`)
+     }
+ 
+     function rC(CC) {
+       return CC.startsWith("data:") ? `${CC.slice(0,Math.min(Math.max(CC.indexOf(","),5),64))},...` : CC
+     }
+   },
+   38353: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC,
+       h: () => PC,
+       k: () => bC,
+       n: () => KC,
+ ... (34 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L98-L101` → after: `L2825-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2825-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2825-L2896) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L98-L101)

```diff
-       get variantFlags() {
-         const WW = fW.u89O(this.__wbg_ptr);
-         var iW = MW(WW[0], WW[1]).slice();
-         return fW.mMWd(WW[0], 1 * WW[1], 1), iW
+     }
+ 
+     function vC() {
+       return lC.e(51).then((() => lC(44257)))
+     }
+     async function bC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+       return CC.startsWith("data:") ? (0, aC.b)(CC.slice(CC.indexOf(",") + 1), DC) : (0, oC.R)(CC, {
+         spare: DC
+       })
+     }
+   },
+   38355: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => LC,
+       e: () => vC,
+ ... (56 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L105-L122` → after: `L2909-L3013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2909-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L2909-L3013) · [Before (L105-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L105-L122)

```diff
-     function NW(WW, iW, OW, mW, NW, PW, LW) {
-       const cW = oW(WW, fW.sECv),
-         wW = CW,
-         tW = oW(iW, fW.sECv),
-         ZW = CW,
-         xW = oW(OW, fW.sECv),
-         lW = CW,
-         AW = uW(mW, fW.sECv),
-         bW = CW,
-         jW = oW(NW, fW.sECv),
-         UW = CW,
-         kW = oW(PW, fW.sECv),
-         sW = CW,
-         MW = oW(LW, fW.sECv),
-         KW = CW,
-         SW = fW.bEs3(cW, wW, tW, ZW, xW, lW, AW, bW, jW, UW, kW, sW, MW, KW);
- ... (2 more removed lines; see GitHub link above)
+     function LC(CC, DC) {
+       return !!(0, oC.j)(DC) && (KC(CC, DC), !0)
+     }
+     const vC = [
+       ["error", CC => CC.error],
+       ["unhandledrejection", CC => CC.reason]
+     ];
+ 
+     function bC(CC, DC, lC) {
+       let AC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
+       return PC.has(CC) ? Promise.reject(new aC(DC, PC.get(CC), !0)) : new Promise(((PC, LC) => {
+         const bC = lC => {
+             KC(CC, lC), kC(), LC(new aC(DC, lC))
+           },
+           cC = CC => {
+             CC instanceof WebAssembly.RuntimeError ? bC(CC) : (kC(), LC(CC))
+ ... (89 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L126-L128` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3018) · [Before (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L126-L128)

```diff
-       const WW = fW.ym2B();
-       var iW = sW(WW[0], WW[1]);
-       return fW.mMWd(WW[0], 4 * WW[1], 4), iW
+       TC = !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L132-L134` → after: `L3022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3022) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L132-L134)

```diff
-       const WW = fW.uCk0();
-       var iW = sW(WW[0], WW[1]);
-       return fW.mMWd(WW[0], 4 * WW[1], 4), iW
+       return TC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L138` → after: `L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3027) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L138)

```diff
-       fW.Q4LW()
+       IC = !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L141-L164` → after: `L3030-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3030-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3030-L3031) · [Before (L141-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L141-L164)

```diff
-     function wW(WW, iW, OW, mW, EW) {
-       let NW, PW;
-       try {
-         const wW = oW(WW, fW.sECv),
-           tW = CW,
-           ZW = uW(iW, fW.sECv),
-           xW = CW,
-           lW = oW(OW, fW.sECv),
-           AW = CW,
-           bW = uW(mW, fW.sECv),
-           jW = CW,
-           UW = function(WW, iW) {
-             const OW = iW(1 * WW.length, 1) >>> 0;
-             return JW().set(WW, OW / 1), CW = WW.length, OW
-           }(EW, fW.sECv),
-           kW = CW,
- ... (8 more removed lines; see GitHub link above)
+     function qC() {
+       return IC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L168-L174` → after: `L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3035) · [Before (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L168-L174)

```diff
-       let WW, iW;
-       try {
-         const OW = fW.fPkj();
-         return WW = OW[0], iW = OW[1], YW(OW[0], OW[1])
-       } finally {
-         fW.mMWd(WW, iW, 1)
-       }
+       return ZC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L178-L186` → after: `L3040-L3061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3040-L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3040-L3061) · [Before (L178-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L178-L186)

```diff
-       let iW, OW;
-       try {
-         const NW = fW.RXAC(WW);
-         var mW = NW[0],
-           EW = NW[1];
-         if (NW[3]) throw mW = 0, EW = 0, dW(NW[2]);
-         return iW = mW, OW = EW, YW(mW, EW)
-       } finally {
-         fW.mMWd(iW, OW, 1)
+       FC = CC, (0, KC.e)(CC)
+     }
+     const OC = "wasmClientRenderLost";
+ 
+     function VC() {
+       LC.m.setItem(OC, !0)
+     }
+ 
+     function HC() {
+       return !0 === LC.m.getItem(OC)
+     }
+ 
+     function WC() {
+       return FC
+     }
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L191` → after: `L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3123) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L191)

```diff
-       return fW.ZWh1() >>> 0
+       return CD
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L195` → after: `L3127-L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3127-L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3127-L3151) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L195)

```diff
-       let WW, iW;
+       return DD
+     }
+     async function PD() {
+       const CC = null === BC ? null : await BC;
+       return null !== CC && (0, bC.u)(CC) && (BC = null, pC = null, CD = null, DD = null), mC()
+     }
+   },
+   38207: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC,
+       e: () => PC
+     });
+     var oC = lC(299);
+     const aC = "provokingVertex";
+ 
+     function PC(CC, DC) {
+ ... (9 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L197-L200` → after: `L3153-L3195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3153-L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3153-L3195) · [Before (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L197-L200)

```diff
-         const OW = fW.iA7j();
-         return WW = OW[0], iW = OW[1], YW(OW[0], OW[1])
-       } finally {
-         fW.mMWd(WW, iW, 1)
+         !1 === DC || AC.has(CC) || (AC.add(CC), CC.addEventListener("webglcontextrestored", (() => {
+           KC(CC, DC, PC)
+         })));
+         const lC = CC.getContext("webgl2");
+         if (null === lC || lC.isContextLost()) return !1;
+         if (!(null !== DC && void 0 !== DC ? DC : function(CC, DC) {
+             var lC, aC;
+             const PC = CC.getExtension("WEBGL_debug_renderer_info");
+             if (null === PC) return !1;
+             return function(CC, DC, lC) {
+               return lC.includes("Windows") && "adreno_6" === (0, oC.j)(CC, DC)
+             }(String(null !== (lC = CC.getParameter(PC.UNMASKED_VENDOR_WEBGL)) && void 0 !== lC ? lC : ""), String(null !== (aC = CC.getParameter(PC.UNMASKED_RENDERER_WEBGL)) && void 0 !== aC ? aC : ""), DC)
+           }(lC, PC))) return !1;
+         const aC = lC.getExtension("WEBGL_provoking_vertex");
+         return null !== aC && (aC.provokingVertexWEBGL(aC.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
+       } catch (LC) {
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L205-L218` → after: `L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3317) · [Before (L205-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L205-L218)

```diff
-       let OW, mW;
-       try {
-         const PW = oW(WW, fW.sECv),
-           LW = CW,
-           cW = uW(iW, fW.sECv),
-           wW = CW,
-           tW = fW.Szsq(PW, LW, cW, wW);
-         var EW = tW[0],
-           NW = tW[1];
-         if (tW[3]) throw EW = 0, NW = 0, dW(tW[2]);
-         return OW = EW, mW = NW, YW(EW, NW)
-       } finally {
-         fW.mMWd(OW, mW, 1)
-       }
+       return CC === oC.l.RenderInternal && (DC >>> 8 & 255) === cC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L221-L231` → after: `L3320-L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3320-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3320-L3321) · [Before (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L221-L231)

```diff
-     function bW(WW) {
-       let iW, OW;
-       try {
-         const NW = fW.bEVV(kW(WW));
-         var mW = NW[0],
-           EW = NW[1];
-         if (NW[3]) throw mW = 0, EW = 0, dW(NW[2]);
-         return iW = mW, OW = EW, YW(mW, EW)
-       } finally {
-         fW.mMWd(iW, OW, 1)
-       }
+     function wC(CC, DC) {
+       return CC === oC.l.RenderSerialLinks && void 0 !== EC[15 & DC]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L234-L295` → after: `L3332-L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3332-L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3332-L3334) · [Before (L234-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L234-L295)

```diff
-     function jW() {
-       return {
-         __proto__: null,
-         wuvB: {
-           __proto__: null,
-           xaAu: function(WW, iW) {
-             return kW(Error(YW(WW, iW)))
-           },
-           HvYL: function(WW) {
-             return null === hW(WW)
-           },
-           q2F2: function(WW) {
-             return "string" === typeof hW(WW)
-           },
-           r81f: function(WW, iW) {
-             const OW = hW(iW),
- ... (46 more removed lines; see GitHub link above)
+     function jC(CC, DC) {
+       var lC;
+       return null !== (lC = CC[DC]) && void 0 !== lC ? lC : (0, PC.d)(DC)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L303-L306` → after: `L3337-L3338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3337-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3337-L3338) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L303-L306)

```diff
-     function kW(WW) {
-       nW === HW.length && HW.push(HW.length + 1);
-       const iW = nW;
-       return nW = HW[iW], HW[iW] = WW, iW
+     function SC() {
+       return (0, PC.d)((0, aC.e)())
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L310-L314` → after: `L3342-L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3342-L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3342-L3420) · [Before (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L310-L314)

```diff
-       WW >>>= 0;
-       const OW = SW(),
-         mW = [];
-       for (let EW = WW; EW < WW + 4 * iW; EW += 4) mW.push(dW(OW.getUint32(EW, !0)));
-       return mW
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

#### 35. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L317-L318` → after: `L3425-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3425-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3425-L3430) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L317-L318)

```diff
-     function MW(WW, iW) {
-       return WW >>>= 0, JW().subarray(WW / 1, WW / 1 + iW)
+     function UC(CC) {
+       let {
+         group: DC,
+         instance: lC
+       } = CC, oC = ZC.get(DC);
+       return void 0 === oC && (oC = [], ZC.set(DC, oC)), !oC.includes(lC) && (oC.length >= sC || (oC.push(lC), !1))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L323` → after: `L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3434) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L323)

```diff
-       return null !== KW && KW.buffer === fW.memory.buffer || (KW = new DataView(fW.memory.buffer)), KW
+       return ZC.size > 0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L326-L333` → after: `L3437-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3437-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3437-L3438) · [Before (L326-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L326-L333)

```diff
-     function YW(WW, iW) {
-       return function(WW, iW) {
-         gW += iW, gW >= vW && (eW = new TextDecoder("utf-8", {
-           ignoreBOM: !0,
-           fatal: !0
-         }), eW.decode(), gW = iW);
-         return eW.decode(JW().subarray(WW, WW + iW))
-       }(WW >>> 0, iW)
+     function dC() {
+       ZC.clear()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L335` → after: `L3440-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3440-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3440-L3481) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L335)

```diff
-     let yW = null;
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

#### 39. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L339` → after: `L3485-L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3485-L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3485-L3506) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L339)

```diff
-       return null !== TW && 0 !== TW.byteLength || (TW = new Uint8Array(fW.memory.buffer)), TW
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

#### 40. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L343` → after: `L3510-L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3510-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3510-L3515) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L343)

```diff
-       return HW[WW]
+       const DC = (0, aC.pageOperatingSystem)();
+       return null === DC ? null : function(CC, DC, lC) {
+         const aC = "software_adapter" === CC.reason ? null : CC.adapter,
+           PC = null === aC || "" === aC.vendor ? null : (0, oC.f)(aC.vendor, aC.architecture);
+         return null !== PC && "other_intel" !== PC ? PC : AC.has(DC) ? null : lC()
+       }(CC, DC, LC)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L345-L347` → after: `L3517-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3517-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3517-L3529) · [Before (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L345-L347)

```diff
-     let HW = new Array(1024).fill(void 0);
-     HW.push(void 0, null, !0, !1);
-     let nW = HW.length;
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

#### 42. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L350-L351` → after: `L3532-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3532-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3532-L3533) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L350-L351)

```diff
-       const OW = iW(4 * WW.length, 4) >>> 0;
-       return (null !== yW && 0 !== yW.byteLength || (yW = new Uint32Array(fW.memory.buffer)), yW).set(WW, OW / 4), CW = WW.length, OW
+       const lC = (0, KC.b)(DC.variants);
+       return CC.setShaderPack(lC.variantFlags, lC.hooks, lC.moduleCodes, (0, LC.t)(DC.layers), LC.h[DC.policy], DC.keepCircleShadows)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L354-L358` → after: `L3542-L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3542-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3542-L3675) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L354-L358)

```diff
-     function oW(WW, iW) {
-       const OW = iW(4 * WW.length, 4) >>> 0,
-         mW = SW();
-       for (let EW = 0; EW < WW.length; EW++) mW.setUint32(OW + 4 * EW, kW(WW[EW]), !0);
-       return CW = WW.length, OW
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

#### 44. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L361-L365` → after: `L3679-L3705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3679-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3679-L3705) · [Before (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L361-L365)

```diff
-     function dW(WW) {
-       const iW = hW(WW);
-       return function(WW) {
-         WW < 1028 || (HW[WW] = nW, nW = WW)
-       }(WW), iW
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

#### 45. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L367-L379` → after: `L3707-L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3707-L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3707-L3721) · [Before (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L367-L379)

```diff
-     let eW = new TextDecoder("utf-8", {
-       ignoreBOM: !0,
-       fatal: !0
-     });
-     eW.decode();
-     const vW = 2146435072;
-     let gW = 0;
-     const DW = new TextEncoder;
-     "encodeInto" in DW || (DW.encodeInto = function(WW, iW) {
-       const OW = DW.encode(WW);
-       return iW.set(OW), {
-         read: WW.length,
-         written: OW.length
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

#### 46. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L382-L385` → after: `L3744-L3751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3744-L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3744-L3751) · [Before (L382-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L382-L385)

```diff
-     let VW, pW, fW, CW = 0;
- 
-     function XW(WW, iW) {
-       return pW = WW, fW = WW.exports, VW = iW, KW = null, yW = null, TW = null, fW.UcQe(), fW
+     var oC = lC(38051),
+       aC = lC(38363);
+     const PC = "atlas:",
+       AC = 3e4;
+     class KC extends Error {
+       constructor(CC, DC) {
+         super(`fetching ${CC} answered HTTP ${DC}`), this.url = CC, this.status = DC, this.name = "TerrainTextureFetchError"
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L389-L395` → after: `L3755-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3755-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3755-L3767) · [Before (L389-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L389-L395)

```diff
-       if (void 0 !== fW) return fW;
-       void 0 !== WW && (Object.getPrototypeOf(WW) === Object.prototype ? ({
-         module: WW
-       } = WW) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
-       const iW = jW();
-       WW instanceof WebAssembly.Module || (WW = new WebAssembly.Module(WW));
-       return XW(new WebAssembly.Instance(WW, iW), WW)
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

#### 48. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L398-L403` → after: `L3770-L3796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3770-L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3770-L3796) · [Before (L398-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L398-L403)

```diff
-       if (void 0 !== fW) return fW;
-       void 0 !== WW && (Object.getPrototypeOf(WW) === Object.prototype ? ({
-         module_or_path: WW
-       } = WW) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
-       const iW = jW();
-       ("string" === typeof WW || "function" === typeof Request && WW instanceof Request || "function" === typeof URL && WW instanceof URL) && (WW = fetch(WW));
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

#### 49. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L405-L411` → after: `L3798-L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3798-L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3798-L3842) · [Before (L405-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L405-L411)

```diff
-         instance: OW,
-         module: mW
-       } = await async function(WW, iW) {
-         if ("function" === typeof Response && WW instanceof Response) {
-           if (!WW.ok) throw new Error(`failed to fetch Wasm: ${WW.status} ${WW.statusText} fetching '${WW.url}'`);
-           if ("function" === typeof WebAssembly.instantiateStreaming) try {
-             return await WebAssembly.instantiateStreaming(WW, iW)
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

#### 50. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L413-L422` → after: `L3844-L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3844-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3844-L3848) · [Before (L413-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L413-L422)

```diff
-             if (! function(WW) {
-                 switch (WW) {
-                   case "basic":
-                   case "cors":
-                   case "default":
-                     return !0
-                 }
-                 return !1
-               }(WW.type) || "application/wasm" === WW.headers.get("Content-Type")) throw OW;
-             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", OW)
+             return oC.push({
+               name: CC,
+               url: vC,
+               error: cC
+             }), null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L424-L443` → after: `L3850-L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3850-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3850-L3875) · [Before (L424-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L424-L443)

```diff
-           const mW = await WW.arrayBuffer();
-           return await WebAssembly.instantiate(mW, iW)
-         } {
-           const OW = await WebAssembly.instantiate(WW, iW);
-           return OW instanceof WebAssembly.Instance ? {
-             instance: OW,
-             module: WW
-           } : OW
-         }
-       }(await WW, iW);
-       return XW(OW, mW)
-     }
-     var RW = OW(2388),
-       GW = OW(7625);
-     class IW extends Error {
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

#### 52. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L446-L447` → after: `L3878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3878) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L446-L447)

```diff
-     let aW = null,
-       rW = null;
+     const QC = [2e3, 1e4, 3e4, 6e4, 12e4];
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L449-L455` → after: `L3880-L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3880-L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3880-L3939) · [Before (L449-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L449-L455)

```diff
-     function zW() {
-       return aW ? Promise.resolve(aW) : (rW || (rW = async function() {
-         let WW;
-         try {
-           WW = await (0, RW.B)(new OW.U(OW(7629)), (0, GW.c)("bloxd_wasm_shader_pack"))
-         } catch (iW) {
-           throw new IW((0, RW.E)(iW), iW)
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

#### 54. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L458-L460` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3953) · [Before (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L458-L460)

```diff
-           await qW({
-             module_or_path: WW
-           })
+           KC = await CC(), vC = await kC(PC, KC, DC.decode)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L462` → after: `L3955-L3959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3955-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3955-L3959) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L462)

```diff
-           throw new IW("instantiate", iW)
+           return oC() ? null : (lC({
+             name: null,
+             url: null,
+             error: yC
+           }), !1)
```
