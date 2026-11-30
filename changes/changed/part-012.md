# Changed — Bundle Modifications Report (Part 012 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `12 / 76` (**284** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 7. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L64-L75` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L62-L63) · [Before (L64-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L64-L75)

```diff
-     function dW(WW) {
-       let {
-         status: iW
-       } = WW;
-       return (0, oW.jsx)("span", {
-         className: xW()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !iW.ok
-         }),
-         children: (0, oW.jsx)(nW.d, {
-           text: iW.text
-         })
-       })
+     function hC(CC, DC, lC, oC) {
+       return DC ? DC.length > PC.e ? (oC(`particleStops:${lC}`, `GPU particles use the first 2 and last ${PC.e-2} of more than ${PC.e} ${lC} gradient stops (${CC.name})`), PC.e) : DC.length : 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L78-L115` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L66-L67) · [Before (L78-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L78-L115)

```diff
-     function eW(WW) {
-       let {
-         names: iW,
-         cap: OW,
-         filterFrom: EW,
-         moreLabel: NW,
-         reveal: PW = null,
-         renderRow: LW
-       } = WW;
-       const {
-         t: cW
-       } = (0, lW.B)(), [wW, tW] = (0, mW.useState)(!1), [ZW, xW] = (0, mW.useState)(""), bW = wW || null !== PW && iW.indexOf(PW) >= OW, UW = (bW || iW.length <= OW) && null !== EW && iW.length > EW, kW = ZW.trim().toLowerCase();
-       let sW = bW ? iW : iW.slice(0, OW);
-       return UW && "" !== kW && (sW = sW.filter((WW => WW.toLowerCase().includes(kW)))), (0, oW.jsxs)(oW.Fragment, {
-         children: [UW && (0, oW.jsx)(uW.b, {
-           className: "LobbyManageFilter",
- ... (22 more removed lines; see GitHub link above)
+     function kC(CC, DC) {
+       return DC < 2 || CC.length <= PC.e ? DC : CC.length - PC.e + DC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L118-L163` → after: `L72-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L72-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L72-L108) · [Before (L118-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L118-L163)

```diff
-     function vW(WW) {
-       let {
-         value: iW,
-         placeholder: OW,
-         ariaLabel: EW,
-         maxLength: NW,
-         wide: PW = !1,
-         onSave: LW
-       } = WW;
-       const cW = (0, mW.useRef)(null),
-         [wW, tW] = (0, mW.useState)(0),
-         ZW = (0, mW.useRef)(!0),
-         lW = (0, mW.useRef)(null),
-         AW = (0, mW.useRef)({
-           value: iW,
-           onSave: LW
- ... (30 more removed lines; see GitHub link above)
+     function yC(CC, DC, lC) {
+       return AC(CC, QC, rC, lC), DC && iC(rC, DC) ? null : rC.slice()
+     }
+ 
+     function iC(CC, DC) {
+       if (CC.length !== DC.length) return !1;
+       for (let lC = 0; lC < CC.length; lC++)
+         if (CC[lC] !== DC[lC]) return !1;
+       return !0
+     }
+ 
+     function XC(CC, DC, lC) {
+       var oC;
+       CC[DC] = lC.gradient, CC[DC + 1] = lC.factor1, CC[DC + 2] = null !== (oC = lC.factor2) && void 0 !== oC ? oC : lC.factor1
+     }
+   },
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L165` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L110-L111) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L165)

```diff
-       })
+       }
+       return LC
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L167-L173` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L113-L117) · [Before (L167-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L167-L173)

```diff
-     const gW = ["mod", "coOwner"],
-       DW = {
-         coOwner: "lobbyManage:roleCanCoOwner",
-         mod: "lobbyManage:roleCanMod",
-         coder: "lobbyManage:roleCanCoder",
-         builder: "lobbyManage:roleCanBuilder"
-       };
+     lC.d(DC, {
+       c: () => oC,
+       d: () => PC
+     });
+     const aC = new WeakMap;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L175-L210` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L119-L129) · [Before (L175-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L175-L210)

```diff
-     function VW(WW) {
-       var iW, OW, NW;
-       let {
-         name: PW,
-         place: LW,
-         openedIn: cW,
-         isYou: wW,
-         manage: ZW,
-         hiddenNames: xW,
-         zIndex: bW
-       } = WW;
-       const {
-         t: jW,
-         selectedLanguage: UW
-       } = (0, lW.B)(), [kW, sW] = (0, mW.useState)(null), {
-         state: JW
- ... (20 more removed lines; see GitHub link above)
+     function PC(CC, DC, lC) {
+       var oC, PC;
+       const AC = null !== (oC = aC.get(CC)) && void 0 !== oC ? oC : new Map;
+       aC.set(CC, AC);
+       const KC = null !== (PC = AC.get(DC[0])) && void 0 !== PC ? PC : [];
+       AC.set(DC[0], KC);
+       const LC = KC.find((CC => CC.urls.length === DC.length && CC.urls.every(((CC, lC) => CC === DC[lC]))));
+       if (LC) return LC.built;
+       const vC = {
+         urls: [...DC],
+         built: lC()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L212-L383` → after: `L131-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L131-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L131-L185) · [Before (L212-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L212-L383)

```diff
-       let rW = null;
-       if ("ban" === (null === kW || void 0 === kW ? void 0 : kW.kind)) rW = jW("lobbyManageEntry:banConfirm", {
-         playerName: PW
-       });
-       else if ("role" === (null === kW || void 0 === kW ? void 0 : kW.kind)) {
-         var zW;
-         rW = `${jW("lobbyManage:roleConfirm",{playerName:PW,role:fW(kW.role)})} ${null!==(zW=CW(kW.role))&&void 0!==zW?zW:""}`
-       } else if (eW) rW = (0, oW.jsx)(dW, {
-         status: eW
-       });
-       else if (wW) rW = jW("lobbyManage:you");
-       else if ("here" === LW.section) "none" === LW.player.role && pW - LW.player.at < 6e5 && (rW = HW(jW, UW.code, "lobbyManage:joinedAgo", LW.player.at, pW));
-       else if ("away" === LW.section) {
-         if (LW.player.at > 0) {
-           const WW = "kicked" === LW.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
-           rW = HW(jW, UW.code, WW, LW.player.at, pW)
- ... (156 more removed lines; see GitHub link above)
+       return KC.push(vC), vC.built.catch((() => {
+         KC.splice(KC.indexOf(vC), 1)
+       })), vC.built
+     }
+   },
+   54436: (CC, DC, lC) => {
+     function oC() {
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
+       const DC = new Set;
+       return (lC, oC) => {
+         DC.has(lC) || (DC.add(lC), console.warn(CC + oC))
+       }
+     }
+     lC.d(DC, {
+       d: () => oC
+     })
+ ... (39 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L386-L509` → after: `L196-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L196-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L196-L253) · [Before (L386-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L386-L509)

```diff
-     function pW(WW) {
-       var iW, OW, EW, NW;
-       let {
-         manage: PW,
-         focusRequest: LW,
-         onFocused: cW
-       } = WW;
-       const {
-         t: wW
-       } = (0, lW.B)(), tW = (0, sW.g)("players"), ZW = (0, sW.g)("hiddenPlayerNames"), xW = (0, mW.useRef)(null), {
-         state: bW
-       } = PW, UW = null === tW.localId ? null : null !== (iW = null === (OW = tW.byId[tW.localId]) || void 0 === OW ? void 0 : OW.name) && void 0 !== iW ? iW : null, [kW] = (0, mW.useState)((() => (0, KW.o)(bW, UW))), SW = (0, KW.k)(kW, bW, UW), [YW, yW] = (0, mW.useState)(!1), T … [truncated]
-       (0, mW.useEffect)((() => {
-         var WW, iW;
-         if (null === LW) return;
-         const OW = null === (WW = xW.current) || void 0 === WW ? void 0 : WW.querySelector(`[data-lobby-manage-row="${CSS.escape(LW.name)}"]`);
- ... (108 more removed lines; see GitHub link above)
+     function iC(CC, DC, lC, oC) {
+       let aC = 0;
+       return CC.isVerticesDataPresent("color") && (aC |= cC), "none" !== DC && (aC |= hC), "thin" === DC && (aC |= kC, CC.isVerticesDataPresent("instanceColor") && (aC |= QC)), oC.fogEnabled && CC.applyFog && 0 !== oC.fogMode && (aC |= rC), lC >= 1 && (aC |= yC), aC
+     }
+ 
+     function XC(CC, DC) {
+       CC.updateColor4("color", DC.color, DC.alpha)
+     }
+     var RC = lC(39947),
+       EC = lC(39408);
+     var xC = lC(39332),
+       nC = lC(39279),
+       wC = lC(39933),
+       uC = lC(39942),
+       jC = lC(39313),
+       SC = lC(39319),
+ ... (42 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L511-L519` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L255) · [Before (L511-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L511-L519)

```diff
-     var fW = OW(5318),
-       CW = OW(1736),
-       XW = OW(37932),
-       BW = OW(37948),
-       qW = OW(37945),
-       RW = OW(37936),
-       GW = OW(37960),
-       IW = OW(37956),
-       aW = OW(37958);
+     const UC = new WeakSet;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L522-L524` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L258) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L522-L524)

```diff
-       const iW = new Set;
-       for (const OW of WW) iW.add(OW.toLowerCase());
-       return iW
+       return UC.has(CC)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L528-L541` → after: `L262-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L262-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L262-L283) · [Before (L528-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L528-L541)

```diff
-       var iW, OW;
-       let {
-         state: EW,
-         lobbyName: NW,
-         listed: PW,
-         isListed: LW,
-         Hk: cW,
-         mY: wW,
-         statusOf: tW
-       } = WW;
-       const {
-         t: ZW,
-         selectedLanguage: xW
-       } = (0, lW.B)(), AW = (0, CW.l)(), bW = (0, sW.g)("players"), UW = null === bW.localId ? null : null !== (iW = null === (OW = bW.byId[bW.localId]) || void 0 === OW ? void 0 : OW.name) && void 0 !== iW ? iW : null, kW = (0, mW.useMemo)((() => (0, RW.g)(AW.friends, NW, EW.her … [truncated]
+       UC.add(CC)
+     }
+     const MC = {
+       create: (CC, DC) => ((0, xC.n)(CC, new ZC(CC.name, DC)), SC.c.defines()),
+       write: () => {},
+       addFeature: (CC, DC) => {
+         const lC = CC.mirror;
+         DC.feature === uC.i && DC.state.dirLightCount > 0 && (CC.disableLighting = !0, (0, jC.X)(CC)), "BLOXD_LIGHTING" in DC.defines && (0, EC.l)(lC), DC.feature === wC.h && ((0, RC.k)(DC.state, sC), function(CC, DC) {
+           const lC = CC.YV().eQ();
+           setTimeout((() => {
+             lC.atlasArrays(DC.sources).then((lC => {
+               (0, RC.c)(CC, DC, lC.map((CC => ({
+                 atlas: CC,
+                 layers: CC.layers
+               }))), lC[0].layerWidth, sC)
+             })).catch((CC => {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L543-L547` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L285-L286) · [Before (L543-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L543-L547)

```diff
-           refused: iW,
-           listed: OW,
-           here: mW,
-           friends: EW,
-           excluded: NW
+           data: oC,
+           sets: aC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L549-L638` → after: `L288-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L288-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L288-L410) · [Before (L549-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L549-L638)

```diff
-         const PW = rW(NW),
-           LW = WW => WW.filter((WW => {
-             const iW = WW.toLowerCase();
-             return !PW.has(iW) && (PW.add(iW), !0)
-           }));
-         return {
-           added: [],
-           refused: LW(iW),
-           listed: LW(OW),
-           suggested: LW([...mW, ...EW])
-         }
-       }({
-         refused: EW.refused.map((WW => WW.name)),
-         listed: PW,
-         here: EW.here.map((WW => WW.name)),
-         friends: kW.flatMap((WW => "here" === WW.place ? [] : [WW.friend.name])),
- ... (74 more removed lines; see GitHub link above)
+         var PC;
+         (dC(CC), oC) && (CC.uvSet = null !== (PC = null === aC || void 0 === aC ? void 0 : aC.coordinatesIndex) && void 0 !== PC ? PC : 0, (0, xC.bb)(CC.matrix, null !== aC && void 0 !== aC ? aC : {}))
+       },
+       cube: dC,
+       canvas: (CC, DC, lC) => {
+         let {
+           width: oC,
+           height: aC,
+           mipmaps: PC,
+           samplingMode: AC = BC.f.trilinear,
+           hasAlpha: KC = !1,
+           wrap: LC = BC.c.clamp
+         } = lC;
+         const vC = function(CC) {
+             return CC.getContext("2d", {
+               willReadFrequently: !0
+ ... (107 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L642-L660` → after: `L416-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L416-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L416-L455) · [Before (L642-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L642-L660)

```diff
-       let {
-         manage: iW,
-         listing: OW
-       } = WW;
-       const {
-         t: mW
-       } = (0, lW.B)(), NW = (WW, OW) => ((0, EW.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: WW
-       }), iW.send({
-         type: "setListing",
-         field: WW,
-         value: OW
-       }, `listing:${WW}`)), PW = WW => {
-         const OW = iW.statusOf(`listing:${WW}`);
-         return OW && !OW.ok && (0, oW.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+       return Math.max(4, 4 * Math.ceil(CC / 4))
+     }
+ 
+     function GC(CC, DC, lC, oC) {
+       const aC = CC.createBuffer({
+         label: oC,
+         size: fC(DC.byteLength),
+         usage: lC,
+         mappedAtCreation: !0
+       });
+       return new Uint8Array(aC.getMappedRange(), 0, DC.byteLength).set(new Uint8Array(DC.buffer, DC.byteOffset, DC.byteLength)), aC.unmap(), aC
+     }
+ 
+     function gC(CC, DC) {
+       return Math.floor(Math.log2(Math.max(CC, DC))) + 1
+     }
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L662-L698` → after: `L457-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L457-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L457-L480) · [Before (L662-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L662-L698)

```diff
-         })
-       };
-       return (0, oW.jsxs)("div", {
-         className: "LobbyManageBox LobbyManageListing",
-         children: [(0, oW.jsx)(jW.b, {
-           label: mW("lobbyManage:inWorldsList")
-         }), (0, oW.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, oW.jsx)("div", {
-             className: "SliderText",
-             children: mW("lobbyManage:description")
-           }), (0, oW.jsx)(vW, {
-             value: OW.description,
-             ariaLabel: mW("lobbyManage:description"),
-             wide: !0,
-             onSave: WW => NW("description", WW)
- ... (21 more removed lines; see GitHub link above)
+         };
+       KC(DC, 0, lC, oC);
+       let LC = 1;
+       for (const vC of function*(CC, DC, lC, oC) {
+           let aC = CC,
+             PC = DC,
+             AC = lC;
+           for (; PC > 1 || AC > 1;) {
+             const CC = Math.max(1, PC >> 1),
+               DC = Math.max(1, AC >> 1),
+               lC = new Uint8Array(CC * DC * oC * 4),
+               KC = 4 * PC;
+             let LC = 0;
+             for (let vC = 0; vC < oC; vC++) {
+               const oC = vC * KC * AC;
+               for (let vC = 0; vC < DC; vC++) {
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L700-L702` → after: `L482-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L482-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L482-L489) · [Before (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L700-L702)

```diff
-           })]
-         }), PW("colour")]
-       })
+             yield {
+               data: lC,
+               width: CC,
+               height: DC
+             }, aC = lC, PC = CC, AC = DC
+           }
+         }(DC, lC, oC, aC)) KC(vC.data, LC++, vC.width, vC.height);
+       return AC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L706-L714` → after: `L497-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L497-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L497-L512) · [Before (L706-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L706-L714)

```diff
-       let {
-         value: iW,
-         ariaLabel: OW,
-         onSave: EW
-       } = WW;
-       const NW = (0, mW.useRef)(null),
-         PW = (0, mW.useRef)({
-           value: iW,
-           onSave: EW
+       if (CC.startsWith("data:")) {
+         const DC = CC.search(/[;,]/);
+         return `data:${DC>5?CC.slice(5,DC):""} URL of ${CC.length} characters`
+       }
+       return CC.length > 80 ? `${CC.slice(0,80)}...` : CC
+     }
+     async function pC(CC) {
+       const DC = await fetch(CC);
+       if (!DC.ok) throw new Error(`${NC(CC)}: ${DC.status} ${DC.statusText}`);
+       return createImageBitmap(await DC.blob(), YC)
+     }
+     async function CD(CC) {
+       const DC = await pC(CC),
+         lC = new OffscreenCanvas(DC.width, DC.height),
+         oC = lC.getContext("2d", {
+           willReadFrequently: !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L716-L747` → after: `L514-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L514-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L514-L523) · [Before (L716-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L716-L747)

```diff
-       PW.current = {
-         value: iW,
-         onSave: EW
-       };
-       const LW = (0, mW.useRef)(null),
-         cW = (0, mW.useRef)(!1),
-         wW = WW => {
-           cW.current && WW.value !== PW.current.value && WW.value !== LW.current && (LW.current = WW.value, PW.current.onSave(WW.value))
-         };
-       return (0, mW.useEffect)((() => {
-         NW.current && document.activeElement !== NW.current && (NW.current.value = iW)
-       }), [iW]), (0, mW.useEffect)((() => {
-         const WW = NW.current,
-           iW = () => {
-             wW(WW)
-           };
- ... (16 more removed lines; see GitHub link above)
+       if (!oC) throw new Error("No 2D context to decode an image");
+       oC.drawImage(DC, 0, 0);
+       const {
+         data: aC
+       } = oC.getImageData(0, 0, DC.width, DC.height);
+       return DC.close(), {
+         pixels: new Uint8Array(aC.buffer, aC.byteOffset, aC.byteLength),
+         width: lC.width,
+         height: lC.height
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L750-L765` → after: `L526-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L526-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L526-L558) · [Before (L750-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L750-L765)

```diff
-     function Wi(WW) {
-       let {
-         manage: iW
-       } = WW;
-       const {
-         lobbyName: OW,
-         shownLobbyName: mW
-       } = (0, sW.g)("connectedGame");
-       return iW.state.you.canSetVisibility && null !== OW ? (0, oW.jsx)(Oi, {
-         manage: iW,
-         lobbyName: OW,
-         worldCode: null !== mW && void 0 !== mW ? mW : OW
-       }, OW) : (0, oW.jsx)(mi, {
-         manage: iW,
-         lobbyName: null !== OW && void 0 !== OW ? OW : ""
-       })
+     function DD(CC, DC) {
+       return (0, WC.d)(CC, DC.urls, (async () => {
+         const lC = await Promise.all(DC.urls.map((async (CC, lC) => {
+             var oC, aC, PC, AC, KC;
+             return null !== (AC = null !== (aC = null === (PC = DC.pixels) || void 0 === PC ? void 0 : PC[lC]) && void 0 !== aC ? aC : null, KC = DC.layerWidth, oC = null !== AC && void 0 !== AC && AC.byteLength && KC && AC.byteLength % (KC * KC * 4) === 0 ? {
+               pixels: AC,
+               layerWidth: KC,
+               layers: AC.byteLength / (KC * KC * 4)
+             } : null) && void 0 !== oC ? oC : await async function(CC) {
+               const {
+                 pixels: DC,
+                 width: lC
+               } = await CD(CC);
+               return {
+                 pixels: DC,
+                 layerWidth: lC,
+ ... (17 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L769` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L592-L594) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L769)

```diff
-       return WW.map((WW => WW.toLowerCase())).sort().join(",")
+       for (const DC of (0, mC.n)(CC))
+         if (!oD.has((0, mC.l)(DC))) return !1;
+       return !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L773-L910` → after: `L598-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L598-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L598-L605) · [Before (L773-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L773-L910)

```diff
-       var iW;
-       let {
-         manage: OW,
-         lobbyName: NW,
-         worldCode: PW
-       } = WW;
-       const {
-         t: LW
-       } = (0, lW.B)(), {
-         settings: cW,
-         loading: wW,
-         change: tW,
-         retry: ZW,
-         refresh: xW
-       } = (0, XW.j)(NW), AW = (0, CW.l)(), {
-         state: UW
- ... (122 more removed lines; see GitHub link above)
+       const DC = oD.get(CC);
+       if (!DC) return null;
+       const [lC, oC, aC] = DC;
+       return {
+         srcFactor: lD.get(lC),
+         dstFactor: lD.get(oC),
+         operation: aC
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L914-L981` → after: `L610-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L610-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L610-L615) · [Before (L914-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L914-L981)

```diff
-       var iW;
-       let {
-         manage: OW,
-         lobbyName: mW
-       } = WW;
-       const {
-         t: NW
-       } = (0, lW.B)(), {
-         state: PW
-       } = OW, LW = tW(), cW = null !== (iW = PW.whitelist) && void 0 !== iW ? iW : [];
-       return (0, oW.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, oW.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, oW.jsx)(jW.b, {
-             label: NW("worldSocial:whoCanJoin")
- ... (52 more removed lines; see GitHub link above)
+       AD = CC
+     }
+     const LD = new WeakSet;
+ 
+     function vD(CC) {
+       return LD.has(CC)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L983-L986` → after: `L617-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L617-L619) · [Before (L983-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L983-L986)

```diff
-     var Ei = OW(5910),
-       Ni = OW(1434);
-     const Pi = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
-     const Li = (0, mW.memo)((function(WW) {
+ 
+     function bD(CC, DC, lC, oC) {
+       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L988-L1004` → after: `L621-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L621-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L621-L642) · [Before (L988-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L988-L1004)

```diff
-       let {
-         rule: OW,
-         value: mW,
-         status: EW,
-         pending: NW,
-         hiddenNames: PW,
-         eT: LW,
-         onAction: cW
-       } = WW;
-       const {
-         t: wW
-       } = (0, lW.B)(), tW = WW => LW(OW, WW), ZW = (WW, iW) => {
-         cW(OW, WW, iW)
-       }, xW = hW(wW, OW.label, PW), AW = OW.info ? hW(wW, OW.info, PW) : void 0, bW = OW.placeholder ? hW(wW, OW.placeholder, PW) : void 0, jW = (null !== (iW = OW.options) && void 0 !== iW ? iW : []).map((WW => ({
-         value: WW.value,
-         label: hW(wW, WW.label, PW)
- ... (1 more removed lines; see GitHub link above)
+       vD(CC) || (null === (PC = AD) || void 0 === PC || PC(DC, lC, oC, aC))
+     }
+     class cD {
+       constructor(CC) {
+         this.resources = CC, this.matrixKey = {
+           mc: 0
+         }, this.attributesKey = {
+           mc: 0
+         }, this.inputs = Object.create(null);
+         for (let DC = 0; DC < 4; DC++) this.inputs[`world${DC}`] = new QD(this.matrixKey, 16 * DC, 64, 4)
+       }
+       release() {
+         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
+       }
+       bind(CC, DC) {
+         this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, CC, !0), DC && this.resources.vertexBufferCreated(this.attributesKey, DC, !0)
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1006-L1041` → after: `L644-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L644-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L644-L773) · [Before (L1006-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1006-L1041)

```diff
-         for (const OW of WW) iW += Pi.test(OW) ? 2 : 1;
-         return iW
-       }(WW.label)))), kW = EW && (0, oW.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, oW.jsx)(dW, {
-           status: EW
-         })
-       }), sW = (0, oW.jsxs)("div", {
-         className: "SliderText",
-         children: [xW, void 0 !== AW && (0, oW.jsx)(Ni.d, {
-           className: "SettingsTextInputCircleInfo",
-           hoverInfo: AW
-         })]
-       });
-       return "toggle" === OW.kind ? (0, oW.jsxs)(oW.Fragment, {
-         children: [(0, oW.jsx)(Ei.e, {
- ... (20 more removed lines; see GitHub link above)
+         for (const {
+             size: AC
+           }
+           of lC) aC += AC;
+         for (const {
+             name: AC,
+             offset: KC,
+             size: LC,
+             type: vC
+           }
+           of lC) oC[AC] = new QD(this.attributesKey, 4 * KC, 4 * aC, LC, !0, vC);
+         this.rowStride = aC, CC.eCC.set(DC, this);
+         const PC = DC.isVerticesDataPresent;
+         DC.isVerticesDataPresent = (CC, lC) => CC in oC || PC.call(DC, CC, lC)
+       }
+       attach(CC, DC) {
+ ... (114 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1043-L1095` → after: `L775-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L775-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L775-L792) · [Before (L1043-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1043-L1095)

```diff
-           children: (0, oW.jsx)(TW.e, {
-             options: jW,
-             value: String(mW),
-             disabled: NW,
-             revealOnOpen: !0,
-             onChange: WW => {
-               tW(WW.value)
-             }
-           })
-         }), ("number" === OW.kind || "text" === OW.kind) && (0, oW.jsx)(vW, {
-           value: null === mW ? "" : String(mW),
-           placeholder: bW,
-           ariaLabel: xW,
-           onSave: WW => {
-             const iW = WW.trim(),
-               mW = Number(iW);
- ... (37 more removed lines; see GitHub link above)
+           writeMask: AC
+         }]
+       } : {
+         ...CC,
+         constants: {
+           ...CC.constants,
+           [rD]: 1
+         },
+         targets: [{
+           format: PC,
+           writeMask: AC
+         }]
+       }
+     }
+ 
+     function RD(CC, DC) {
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1098-L1147` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L795) · [Before (L1098-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1098-L1147)

```diff
-       let {
-         names: iW,
-         pending: OW,
-         onAction: EW
-       } = WW;
-       const {
-         t: NW
-       } = (0, lW.B)(), PW = (0, mW.useRef)(null), [LW, cW] = (0, mW.useState)(""), wW = () => {
-         const WW = LW.trim();
-         "" !== WW && (EW(WW, "add"), PW.current && (PW.current.value = ""), cW(""))
-       };
-       return (0, oW.jsxs)("div", {
-         className: "LobbyManageNames",
-         children: [iW.map((WW => (0, oW.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, oW.jsx)("span", {
- ... (34 more removed lines; see GitHub link above)
+       return CC._device
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1157-L1175` → after: `L798-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L798-L800) · [Before (L1157-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1157-L1175)

```diff
-     function ti(WW, iW) {
-       return wi.map((OW => {
-         let {
-           group: mW,
-           title: EW
-         } = OW;
-         const NW = WW.filter((WW => WW.group === mW && void 0 === WW.parent)).map((OW => {
-           const mW = !0 === iW(OW) ? WW.filter((WW => WW.parent === OW.key)) : [];
-           return {
-             rule: OW,
-             children: mW
-           }
-         }));
-         return {
-           group: mW,
-           title: EW,
- ... (3 more removed lines; see GitHub link above)
+     function xD(CC) {
+       var DC, lC;
+       return null !== (DC = null === (lC = CC._frameGraph) || void 0 === lC ? void 0 : lC._tasks) && void 0 !== DC ? DC : []
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1179-L1190` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L804) · [Before (L1179-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1179-L1190)

```diff
-       return WW.flatMap((WW => {
-         let {
-           items: iW
-         } = WW;
-         return iW.flatMap((WW => {
-           let {
-             rule: iW,
-             children: OW
-           } = WW;
-           return [iW, ...OW]
-         }))
-       }))
+       return CC._currentEncoder
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1194-L1272` → after: `L808-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L808-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L808-L822) · [Before (L1194-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1194-L1272)

```diff
-       let {
-         manage: iW,
-         rowsShown: OW
-       } = WW;
-       const {
-         t: NW
-       } = (0, lW.B)(), PW = (0, sW.g)("hiddenPlayerNames"), {
-         rules: LW
-       } = iW.state, cW = tW(), wW = WW => {
-         const iW = cW.get(WW.key);
-         return void 0 === iW ? WW.value : iW
-       }, ZW = ti(LW, wW), [xW] = (0, mW.useState)((() => Zi(ZW).map((WW => WW.key)))), AW = OW === 1 / 0 ? null : new Set(xW.slice(0, OW)), bW = WW => null === AW || AW.has(WW.key), {
-         hold: UW
-       } = cW, kW = (0, mW.useCallback)(((WW, OW) => {
-         (0, EW.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
- ... (63 more removed lines; see GitHub link above)
+       return CC.createBindGroupLayout({
+         label: "lite-scene-equivalent",
+         entries: [{
+           binding: 0,
+           visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
+           buffer: {
+             type: "uniform"
+           }
+         }, {
+           binding: 1,
+           visibility: GPUShaderStage.FRAGMENT,
+           buffer: {
+             type: "uniform"
+           }
+         }]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1275-L1301` → after: `L825-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L825-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L825-L846) · [Before (L1275-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1275-L1301)

```diff
-     const li = {
-         players: {
-           icon: "user-group",
-           title: "lobbyManage:players"
-         },
-         joining: {
-           icon: "door-open",
-           title: "lobbyManage:joining"
-         },
-         rules: {
-           icon: "list",
-           title: "lobbyManage:rules"
-         },
-         leaderboard: {
-           icon: "trophy",
-           title: "lobbyManage:leaderboard"
- ... (11 more removed lines; see GitHub link above)
+     const uD = "greater-equal",
+       jD = 2e5,
+       SD = 1e5,
+       BD = new WeakMap;
+ 
+     function sD(CC, DC) {
+       let lC = BD.get(CC);
+       if (!lC) {
+         lC = {
+           module: CC.createShaderModule({
+             label: "placeholder",
+             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
+           }),
+           pipelines: new Map
+         }, BD.set(CC, lC)
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1303-L1306` → after: `L848-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L848-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L848-L851) · [Before (L1303-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1303-L1306)

```diff
-         return "leaderboard" === iW ? (0, oW.jsx)(mW.Suspense, {
-           fallback: (0, oW.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, oW.jsx)(bW.d, {})
+         aC = CC.createRenderPipeline({
+           label: `placeholder ${oC}`,
+           layout: CC.createPipelineLayout({
+             bindGroupLayouts: []
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1308-L1318` → after: `L853-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L853-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L853-L895) · [Before (L1308-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1308-L1318)

```diff
-           children: EW
-         }) : "joining" === iW ? (0, oW.jsx)(Wi, {
-           manage: OW
-         }) : "rules" === iW ? (0, oW.jsx)(xi, {
-           manage: OW,
-           rowsShown: LW
-         }) : (0, oW.jsx)(pW, {
-           manage: OW,
-           focusRequest: NW,
-           onFocused: PW
-         })
+           vertex: {
+             module: AC,
+             entryPoint: "v"
+           },
+           fragment: {
+             module: AC,
+             entryPoint: "f",
+             targets: [{
+               format: null !== (PC = DC._colorFormat) && void 0 !== PC ? PC : "bgra8unorm",
+               writeMask: 0
+             }]
+           },
+           depthStencil: DC._depthStencilFormat ? {
+             format: DC._depthStencilFormat,
+             depthCompare: "always",
+             depthWriteEnabled: !1
+ ... (27 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1321-L1324` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L898) · [Before (L1321-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1321-L1324)

```diff
-     function ji(WW) {
-       let {
-         page: iW
-       } = WW;
+     function tD(CC, DC, lC) {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1326-L1335` → after: `L900-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L900-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L900-L937) · [Before (L1326-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1326-L1335)

```diff
-         t: OW
-       } = (0, lW.B)(), mW = li[iW];
-       return (0, oW.jsxs)(oW.Fragment, {
-         children: [(0, oW.jsx)(AW.c, {
-           name: mW.icon
-         }), " ", (0, oW.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: OW(mW.title)
-         })]
-       })
+         up: oC,
+         mieDirectionalG: aC
+       } = CC, PC = 1 - OD(1 - Math.exp(DC[1] / 45e4), 0, 1), AC = CC.rayleigh - (1 - PC), KC = Math.hypot(DC[0], DC[1], DC[2]), LC = KC > 0 ? 1 / KC : 0, vC = lC.sunDir;
+       for (let kC = 0; kC < 3; kC++) vC[kC] = DC[kC] * LC;
+       const bC = vC[0] * oC[0] + vC[1] * oC[1] + vC[2] * oC[2],
+         cC = 1e3 * Math.max(0, 1 - Math.exp(-(ID - Math.acos(OD(bC, -1, 1))) / 1.5));
+       lC.sunE = cC;
+       const hC = .2 * CC.turbidity * 1e-17 * CC.mieCoefficient;
+       for (let kC = 0; kC < 3; kC++) {
+         const CC = eD[kC] * AC,
+           DC = qD[kC] * hC,
+           oC = cC / (CC + DC);
+         lC.inScatterR[kC] = CC * oC, lC.inScatterM[kC] = DC * oC, lC.extinctionBeta[kC] = 8400 * CC + 1250 * DC
+       }
+       return lC.sunsetMix = OD(Math.pow(1 - bC, 5), 0, 1), lC.sunDiscE = 19e3 * cC, lC.mieScale = (1 - aC * aC) / (4 * MD), lC.mieBase = 1 + aC * aC, lC.mieSlope = 2 * aC, lC
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1338` → after: `L941-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L941-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L941-L998) · [Before (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1338)

```diff
-     function Ui(WW) {
+     function HD(CC, DC) {
+       const lC = new Map(DC),
+         oC = [],
+         aC = [],
+         PC = () => 0 === aC.length || aC[aC.length - 1].active;
+       let AC = null;
+       const KC = () => {
+         const CC = [...lC].filter((CC => {
+             let [, DC] = CC;
+             return !0 !== DC
+           })),
+           DC = CC.map((CC => {
+             let [DC] = CC;
+             return DC
+           })).join("|");
+         AC = CC.length ? new RegExp(`\\b(${DC})\\b`, "g") : null
+ ... (42 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1340-L1367` → after: `L1000-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1000-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L1000-L1003) · [Before (L1340-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1340-L1367)

```diff
-       const {
-         t: OW
-       } = (0, lW.B)(), {
-         pages: NW,
-         landing: PW
-       } = WW, cW = (0, mW.useRef)(null), wW = (0, mW.useRef)(null), tW = (0, mW.useRef)(null), ZW = (0, mW.useRef)(new Map), [AW, bW] = (0, mW.useState)(null), sW = (0, mW.useRef)(AW), MW = (0, mW.useRef)(0), [KW, SW] = (0, mW.useState)(NW[0]), YW = null !== AW && void 0 !== AW ? … [truncated]
-         const iW = Zi(ti(WW.manage.state.rules, (WW => WW.value)));
-         return Math.max(1, Math.ceil(iW.length / Ai))
-       })), hW = TW.flatMap((WW => "rules" === WW ? Array(JW).fill(WW) : [WW])), HW = function(WW, iW) {
-         const [OW, EW] = (0, mW.useState)(WW), NW = OW >= iW;
-         return NW && OW !== 1 / 0 && EW(1 / 0), (0, mW.useLayoutEffect)((() => {
-           if (NW) return;
-           let WW = !0;
-           return (0, kW.c)().then((() => {
-             WW && EW((WW => WW + 1))
-           })), () => {
- ... (12 more removed lines; see GitHub link above)
+       const oC = null !== (lC = CC.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== lC ? lC : [];
+       let aC = 0;
+       const PC = () => oC[aC],
+         AC = () => oC[aC++],
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1369-L1385` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L1005-L1006) · [Before (L1369-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1369-L1385)

```diff
-           const iW = cW.current,
-             OW = ZW.current.get(WW);
-           if (void 0 === OW) return;
-           const mW = document.activeElement,
-             EW = vW.current,
-             NW = null === EW ? null : OW.querySelector(`[data-lobby-manage-row="${CSS.escape(EW.name)}"]`);
-           DW(), mW instanceof HTMLElement && null !== NW && void 0 !== NW && NW.contains(mW) ? mW.scrollIntoView({
-             block: "center"
-           }) : null === OW.previousElementSibling ? iW.scrollTop = 0 : OW.scrollIntoView({
-             block: "start"
-           }), MW.current = iW.scrollTop
-         },
-         pW = WW => {
-           (0, EW.reportAnalyticsClick)({
-             id: "lobby_manage.page",
-             value: WW
- ... (1 more removed lines; see GitHub link above)
+           const lC = /^\d/.test(CC) ? CC : DC.get(CC);
+           return "string" === typeof lC ? parseInt(lC) : Number.NaN
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1388-L1396` → after: `L1009-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1009-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L1009-L1042) · [Before (L1388-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1388-L1396)

```diff
-           var WW, iW;
-           const OW = cW.current,
-             mW = OW.getBoundingClientRect().top + (null !== (WW = null === (iW = tW.current) || void 0 === iW ? void 0 : iW.offsetHeight) && void 0 !== WW ? WW : 0),
-             EW = NW.map((WW => {
-               var iW, OW;
-               return (null !== (iW = null === (OW = ZW.current.get(WW)) || void 0 === OW ? void 0 : OW.getBoundingClientRect().top) && void 0 !== iW ? iW : 1 / 0) - mW
-             })),
-             PW = !dW && OW.scrollTop + OW.clientHeight >= OW.scrollHeight - 1;
-           SW(NW[(0, LW.g)(EW, PW)])
+           const CC = AC();
+           if ("!" === CC) return !LC();
+           if ("(" === CC) {
+             const CC = bC();
+             return AC(), CC
+           }
+           if ("defined" === CC) {
+             const CC = "(" === PC();
+             CC && AC();
+             const lC = AC();
+             return CC && AC(), DC.has(lC)
+           }
+           const lC = PC();
+           if ("==" === lC || "!=" === lC || ">" === lC || "<" === lC || ">=" === lC || "<=" === lC) {
+             AC();
+             const DC = KC(CC),
+ ... (18 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1399-L1434` → after: `L1045-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1045-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L1045-L1052) · [Before (L1399-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1399-L1434)

```diff
-           null !== sW.current && (gW(null), fW())
-         };
-       (0, mW.useLayoutEffect)((() => {
-         null !== PW && NW.includes(PW.page) && pW(PW.page)
-       }), [null === PW || void 0 === PW ? void 0 : PW.seq]), (0, mW.useLayoutEffect)((() => {
-         null === sW.current || NW.includes(sW.current) || CW()
-       }));
-       const {
-         onFocused: XW
-       } = WW, BW = (0, mW.useCallback)((WW => {
-         null !== sW.current && VW(sW.current), XW(WW)
-       }), [XW]);
-       (0, mW.useLayoutEffect)((() => {
-         const WW = sW.current;
-         null !== WW && (!dW || NW.indexOf(hW[HW - 1]) < NW.indexOf(WW)) && VW(WW)
-       }), [HW]), (0, mW.useEffect)((() => {
- ... (20 more removed lines; see GitHub link above)
+           let CC = LC();
+           for (;
+             "&&" === PC();) {
+             AC();
+             const DC = LC();
+             CC = CC && DC
+           }
+           return CC
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1436-L1439` → after: `L1054-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1054-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L1054-L1062) · [Before (L1436-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1436-L1439)

```diff
-         onFocus: WW => {
-           var iW;
-           const OW = null === sW.current ? null : ZW.current.get(sW.current);
-           !OW || OW.contains(WW.target) || null !== (iW = tW.current) && void 0 !== iW && iW.contains(WW.target) || CW()
+         bC = () => {
+           let CC = vC();
+           for (;
+             "||" === PC();) {
+             AC();
+             const DC = vC();
+             CC = CC || DC
+           }
+           return CC
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1441-L1491` → after: `L1064-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L1064-L1066) · [Before (L1441-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1441-L1491)

```diff
-         children: [NW.length > 1 && (0, oW.jsx)("div", {
-           ref: tW,
-           className: "LobbyManageChips",
-           children: (0, oW.jsx)(UW.c, {
-             options: NW.map((WW => ({
-               value: WW,
-               label: (0, oW.jsx)(ji, {
-                 page: WW
-               }),
-               ariaLabel: OW(li[WW].title)
-             }))),
-             value: YW,
-             padTabs: "2",
-             ariaLabel: OW("lobbyManageEntry:manageLobby"),
-             reselectable: !0,
-             onChange: pW
- ... (35 more removed lines; see GitHub link above)
+         cC = bC();
+       if (aC !== oC.length) throw new Error(`Cannot evaluate #if ${CC}`);
+       return cC
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1494-L1498` → after: `L1089-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1089-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L1089-L1091) · [Before (L1494-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1494-L1498)

```diff
-     function ki(WW) {
-       return void 0 === (null === WW || void 0 === WW ? void 0 : WW.page) ? null : {
-         page: WW.page,
-         seq: WW.seq
-       }
+     function kl(CC, DC) {
+       const lC = CC % DC;
+       return lC < 0 ? lC + DC : lC
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1501-L1555` → after: `L1094-L7108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1094-L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L1094-L7108) · [Before (L1501-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1501-L1555)

```diff
-     function si(WW) {
-       let {
-         leaderboard: iW
-       } = WW;
-       const OW = function() {
-           const WW = (0, cW.e)("lobbyManage"),
-             [iW, OW] = (0, mW.useReducer)((WW => WW + 1), 0),
-             [EW] = (0, mW.useState)((() => new wW.e(OW)));
-           return (0, mW.useEffect)((() => {
-             const WW = EW.nextDeadline();
-             if (null === WW) return;
-             const iW = setTimeout((() => {
-               EW.expire(Date.now()), OW()
-             }), Math.max(0, WW - Date.now()));
-             return () => {
-               clearTimeout(iW)
- ... (39 more removed lines; see GitHub link above)
+     function Ql(CC, DC, lC) {
+       return oC = kl(CC, Cl[0]), aC = kl(DC, Cl[1]), PC = kl(lC, Cl[2]), oC + Cl[0] * (aC + Cl[1] * PC);
+       var oC, aC, PC
+     }
+ 
+     function rl(CC, DC, lC) {
+       return CC + 8 * (DC + 8 * lC)
+     }
+ 
+     function yl(CC, DC, lC) {
+       return CC + 4 * (DC + 4 * lC)
+     }
+     const il = 65535,
+       Xl = 0,
+       Rl = 1,
+       El = 2,
+ ... (5999 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1570-L1579` → after: `L7112-L7345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7112-L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L7112-L7345) · [Before (L1570-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1570-L1579)

```diff
-       const iW = ++LW;
-       return new Promise((OW => {
-         const LW = iW => {
-             cW(), clearTimeout(wW), !1 === (null === iW || void 0 === iW ? void 0 : iW.ok) && (0, mW.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: WW.type
-             }), OW(iW)
-           },
-           cW = EW.d.subscribe("lobbyManage", (WW => {
-             const OW = function(WW, iW) {
+       return Math.max(1, Math.min(16, CC))
+     }
+     class bL {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
+         this.sink = CC, this.loadTexture = DC, this.warn = lC, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise. … [truncated]
+       }
+       update(CC, DC) {
+         return (CC.AY !== this.builtVersion || this.blockCaster.length !== DC) && (this.build(CC, DC), !0)
+       }
+       build(CC, DC) {
+         this.builtVersion = CC.AY;
+         const lC = new Uint16Array(DC),
+           oC = new Map;
+         for (let aC = 1; aC < DC; aC++) {
+           const DC = this.classify(CC, aC, oC);
+ ... (218 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1581-L1588` → after: `L7347-L7624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7347-L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L7347-L7624) · [Before (L1581-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1581-L1588)

```diff
-               return null !== (OW = null === WW || void 0 === WW ? void 0 : WW.results.find((WW => WW.requestId === iW))) && void 0 !== OW ? OW : null
-             }(WW, iW);
-             null !== OW && LW(OW)
-           })),
-           wW = setTimeout((() => {
-             LW(null)
-           }), PW);
-         NW.gameBridge.send("lobbyManage", {
+               const lC = DC[0] + oC,
+                 KC = DC[1] + aC,
+                 LC = DC[2] + AC,
+                 vC = Ql(lC, KC, LC),
+                 bC = this.slotChunk[vC];
+               if (bC && !bC.jT && bC.i === lC && bC.j === KC && bC.k === LC) continue;
+               const cC = null !== (PC = CC(lC, KC, LC)) && void 0 !== PC ? PC : null;
+               bC && (bC.i !== lC || bC.j !== KC || bC.k !== LC) && this.slotPool[vC] && (this.release(vC), this.record.fill(0), this.writeRecord(vC, this.record)), this.slotChunk[vC] = cC, this.slotVersion[vC] = -1, (cC || bC) && this.enqueue(vC)
+             }
+       }
+       requeueStarved() {
+         for (let CC = 0; CC < Dl; CC++) this.starved[CC] && this.slotChunk[CC] && this.enqueue(CC)
+       }
+       enqueue(CC) {
+         this.queued[CC] || (this.queued[CC] = 1, this.queue.push(CC), this.queueSorted = !1)
+       }
+ ... (262 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1590` → after: `L7626-L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7626-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L7626-L7690) · [Before (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1590)

```diff
-           requestId: iW
+           at: vC
+         }
+       }
+     }
+     const iL = Math.cos(1 * Math.PI / 180);
+ 
+     function XL(CC, DC) {
+       return CC[0] * DC[0] + CC[1] * DC[1] + CC[2] * DC[2] < iL
+     }
+     async function RL(CC) {
+       const {
+         pixels: DC,
+         width: lC,
+         height: oC
+       } = await CD(CC), aC = new Uint8Array(lC * oC);
+       for (let PC = 0; PC < aC.length; PC++) aC[PC] = DC[4 * PC + 3];
+ ... (49 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1592` → after: `L7692-L7945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7692-L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L7692-L7945) · [Before (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1592)

```diff
-       }))
+       }
+       dispose() {
+         var CC;
+         null === (CC = this.stopWindow) || void 0 === CC || CC.call(this)
+       }
+       get tracesEntities() {
+         return null !== this.entities
+       }
+       describePendingWork() {
+         var CC, DC;
+         const lC = [];
+         !this.volumePassStarted || this.volumePass || this.volumePassFailed || lC.push("Lite sun shadow volume pipeline compiling");
+         const oC = null !== (CC = null === (DC = this.casters) || void 0 === DC ? void 0 : DC.planesLoading) && void 0 !== CC ? CC : 0;
+         return oC > 0 && lC.push(`${oC} Lite sun shadow plane casters loading their textures`), lC
+       }
+       entries() {
+ ... (238 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1594-L1596` → after: `L7947-L7958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7947-L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L7947-L7958) · [Before (L1594-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1594-L1596)

```diff
-     const wW = [{
-       translationKey: "lobbyManageEntry:noAnswer"
-     }];
+     var xL = lC(40832),
+       nL = lC(40840);
+     const wL = 0,
+       uL = 3,
+       jL = 4,
+       SL = 5;
+ 
+     function BL(CC, DC, lC, oC) {
+       CC.drawOffset(DC, oC + wL), DC[oC + uL] = CC.drawTime(), lC[oC + jL] = CC.ring.drawStart(), lC[oC + SL] = CC.ring.drawCount()
+     }
+     const sL = `\n${Jo}\n\nconst MAX_STOPS = ${nL.e}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${nL.e/4}>,\n\tcolor1: array<vec4f, ${nL.e}>,\n\t … [truncated]
+     var ZL = lC(54445);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1598-L1600` → after: `L7960-L8378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7960-L8378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L7960-L8378) · [Before (L1598-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1598-L1600)

```diff
-       constructor(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cW;
-         this.onChange = WW, this.sendAction = iW, this.pending = new Map, this.statuses = new Map
+       constructor(CC, DC, lC, oC) {
+         this.device = CC, this.system = DC, this.frameIndex = lC, this.bindings = oC, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, ZL.d)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.bou … [truncated]
+           this.device.queue.writeBuffer(this.ring, CC * nL.h * 4, this.system.ring.records, CC * nL.h, (DC - CC) * nL.h)
+         };
+         const {
+           name: aC
+         } = DC;
+         this.ring = CC.createBuffer({
+           label: `particles-${aC}`,
+           size: DC.ring.records.byteLength,
+           usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
+         }), this.uniforms = CC.createBuffer({
+           label: `particles-uniforms-${aC}`,
+           size: 4 * nL.p,
+           usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
+         })
+ ... (403 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1602-L1604` → after: `L8380-L8389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8380-L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8380-L8389) · [Before (L1602-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1602-L1604)

```diff
-       send(WW, iW, OW) {
-         var mW;
-         return this.statuses.delete(iW), this.pending.set(iW, (null !== (mW = this.pending.get(iW)) && void 0 !== mW ? mW : 0) + 1), this.sendAction(WW).then((WW => {
+       get deviceLost() {
+         return this.refusals.deviceLost
+       }
+       get terrain() {
+         return this.liteTerrain
+       }
+       install(CC) {
+         this.engine = CC.engine, this.mr = CC.mr, this.sceneTask = CC.sceneTask, this.device = CC.device, this.liteTerrain = CC.terrain, this.meshes = CC.meshes, this.sunShadow = CC.sunShadow;
+         const DC = new HC(CC.device.lost);
+         this.refusals = DC, DC.deviceLost.then((() => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1606-L1609` → after: `L8391-L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8391-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8391-L8416) · [Before (L1606-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1606-L1609)

```diff
-           const EW = null !== WW && void 0 !== WW ? WW : {
-               requestId: -1,
-               ok: !1,
-               message: wW
+           DC = CC.device, LD.add(DC)
+         })), CC.mr.camera = this.camera
+       }
+       async rebuild() {
+         var CC, DC, lC, oC, aC;
+         const PC = await FL();
+         this.halted = !0, this.liteTerrain.retire(), null === (CC = this.sunShadow) || void 0 === CC || CC.dispose(), this.xoC.detach();
+         try {
+           (0, OC.e)(this.engine)
+         } catch (bC) {
+           console.warn("Lite: disposing the lost device's engine threw", bC)
+         }
+         const AC = {
+             width: this.xoC.renderWidth,
+             height: this.xoC.renderHeight
+           },
+ ... (10 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1611-L1618` → after: `L8418-L8439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8418-L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8418-L8439) · [Before (L1611-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1611-L1618)

```diff
-             NW = (null !== (mW = this.pending.get(iW)) && void 0 !== mW ? mW : 1) - 1;
-           NW > 0 ? this.pending.set(iW, NW) : this.pending.delete(iW);
-           const PW = !EW.ok || EW.message.length > 0 ? EW.message : null === OW ? null : [OW];
-           return null !== PW && this.statuses.set(iW, {
-             ok: EW.ok,
-             text: PW,
-             until: Date.now() + 4e3
-           }), this.onChange(), EW
+             DC = await VL(KC, LC, this.options, CC),
+             lC = vC();
+           if (null !== lC) throw new Error(`WebGPU device lost while Lite was rebuilding (${lC.reason}): ${lC.message}`);
+           const {
+             r: oC,
+             g: aC,
+             b: PC
+           } = this.mr.clearColor;
+           this.install(DC), this.setClearColour(oC, aC, PC), this.xoC.rebind(KC)
+         } catch (bC) {
+           throw LC.destroy(), bC
+         }
+         return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (DC = this.wc) || void 0 === DC || DC.resize(), null === (lC = this.wc) || void 0 === lC || null === (oC = lC.sh) || void 0 === oC || null === (aC = oC.sZ) || void 0 === aC || aC.remeshForRen … [truncated]
+           terrainDrawn: this.whenTerrainDrawn()
+         }
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1621-L1625` → after: `L8442-L8444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8442-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8442-L8444) · [Before (L1621-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1621-L1625)

```diff
-       show(WW, iW) {
-         this.statuses.set(WW, {
-           ...iW,
-           until: Date.now() + 4e3
-         }), this.onChange()
+       get castsEntitySunShadows() {
+         var CC, DC;
+         return null !== (CC = null === (DC = this.sunShadow) || void 0 === DC ? void 0 : DC.tracesEntities) && void 0 !== CC && CC
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1627-L1628` → after: `L8446-L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8446-L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8446-L8447) · [Before (L1627-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1627-L1628)

```diff
-       expire(WW) {
-         for (const [iW, OW] of this.statuses) OW.until <= WW && this.statuses.delete(iW)
+       get sampleCount() {
+         return this.engine.msaaSamples
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1630-L1634` → after: `L8449-L8453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8449-L8453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8449-L8453) · [Before (L1630-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1630-L1634)

```diff
-       nextDeadline() {
-         let WW = null;
-         for (const OW of this.statuses.values()) {
-           var iW;
-           WW = Math.min(null !== (iW = WW) && void 0 !== iW ? iW : 1 / 0, OW.until)
+       attach(CC) {
+         this.wc = CC, this.modelMeshes.attach(CC.model, CC.sceneMirror);
+         const DC = CC.mr;
+         this.setClearColour(DC.clearColor.r, DC.clearColor.g, DC.clearColor.b), DC.draw = () => {
+           this.drawFrame(CC, DC)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1638-L1642` → after: `L8456-L8466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8456-L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8456-L8466) · [Before (L1638-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1638-L1642)

```diff
-       statusOf(WW, iW) {
-         const OW = this.statuses.get(WW);
-         return !OW || OW.until <= iW ? null : {
-           ok: OW.ok,
-           text: OW.text
+       get Rc() {
+         return !this.refusals.lost && !this.halted
+       }
+       render(CC) {
+         if (this.Rc) {
+           try {
+             this.xoC.uZ(), CC.mr.render()
+           } catch (DC) {
+             throw this.refusals.frameFailed(DC), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(DC), this.firstTerrain = null), DC
+           }
+           this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1645-L1646` → after: `L8469-L8470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8469-L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8469-L8470) · [Before (L1645-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1645-L1646)

```diff
-       isPending(WW) {
-         return this.pending.has(WW)
+       lastFrameDrawCalls() {
+         return this.engine.drawCallCount
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1648-L1675` → after: `L8472-L8480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8472-L8480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8472-L8480) · [Before (L1648-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1648-L1675)

```diff
-     }
-   },
-   37829: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => LW,
-       h: () => ZW,
-       i: () => tW,
-       j: () => wW,
-       k: () => PW,
-       n: () => mW,
-       o: () => NW
-     });
-     const mW = 2;
- 
-     function EW(WW, iW, OW) {
-       const mW = WW.filter((WW => WW.name !== iW)),
- ... (12 more removed lines; see GitHub link above)
+       describePendingWork() {
+         var CC, DC, lC, oC;
+         const aC = [...this.particles.describePendingWork(), ...null !== (CC = null === (DC = this.sunShadow) || void 0 === DC ? void 0 : DC.describePendingWork()) && void 0 !== CC ? CC : []],
+           PC = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (lC = this.terrain.sceneDepth) && void 0 !== lC && lC.compiling ? 1 : 0) + (null !== (oC = this.terrain.shadowMask) && void 0 !== oC && oC.compiling ? 1 : 0);
+         PC > 0 && aC.push(`${PC} Lite pipelines compiling`);
+         const AC = this.terrain.buffersAwaitingVerdict;
+         AC > 0 && aC.push(`${AC} Lite terrain buffers awaiting their out-of-memory verdict`);
+         const KC = this.resources.texturesLoading;
+         return KC > 0 && aC.push(`${KC} Lite textures loading`), aC
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1677-L1690` → after: `L8482-L8483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8482-L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8482-L8483) · [Before (L1677-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1677-L1690)

```diff
-     }
- 
-     function PW(WW, iW, OW) {
-       const mW = new Set([...WW.here, ...WW.away, ...WW.banned]),
-         EW = NW(iW, OW),
-         PW = iW => {
-           const OW = EW[iW].filter((WW => !mW.has(WW)));
-           for (const WW of OW) mW.add(WW);
-           return [...WW[iW], ...OW]
-         };
-       return {
-         here: PW("here"),
-         away: PW("away"),
-         banned: PW("banned")
+       prepareTexture(CC) {
+         return null !== this.resources.boundTexture(CC) || this.resources.textureFailed(CC)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1692-L1710` → after: `L8485-L8496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8485-L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8485-L8496) · [Before (L1692-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1692-L1710)

```diff
-     }
- 
-     function LW(WW, iW) {
-       const OW = WW.here.find((WW => WW.name === iW));
-       if (OW) return {
-         section: "here",
-         player: OW
-       };
-       const mW = WW.banned.find((WW => WW.name === iW));
-       if (mW) return {
-         section: "banned",
-         bannedAt: mW.at
-       };
-       const EW = WW.away.find((WW => WW.name === iW));
-       return EW ? {
-         section: "away",
- ... (3 more removed lines; see GitHub link above)
+       drawFrame(CC, DC) {
+         var lC, oC, aC, PC, AC, KC;
+         const LC = RK(CC);
+         this.camera.copyFromView(LC), this.setClearColour(LC.clearColour[0], LC.clearColour[1], LC.clearColour[2]), null === (lC = this.sunShadow) || void 0 === lC || lC.prepare(CC.sh, LC.eye, null !== (oC = CC.sh.yQ) && void 0 !== oC ? oC : null), this.terrain.prepare(CC, LC), n … [truncated]
+         const vC = performance.now();
+         this.resources.flushUploads(), null === (KC = this.sunShadow) || void 0 === KC || KC.traceEntities(this.meshes);
+         try {
+           (0, JC.l)(this.engine, this.lastFrameTime > 0 ? vC - this.lastFrameTime : 0)
+         } finally {
+           this.resources.endUploadFrame()
+         }
+         this.lastFrameTime = vC, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(vC), this.firstTerrain = null)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1712-L1742` → after: `L8498-L8500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8498-L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8498-L8500) · [Before (L1712-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1712-L1742)

```diff
-     }
-     const cW = {
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
-     };
- 
-     function wW(WW) {
-       const iW = WW.can.roles.filter((iW => "none" !== iW || "none" !== WW.role));
-       return iW.some((iW => iW !== WW.role)) ? iW : []
-     }
- 
-     function tW(WW, iW) {
- ... (15 more removed lines; see GitHub link above)
+       setClearColour(CC, DC, lC) {
+         const oC = this.mr.clearColor;
+         oC.r = CC, oC.g = DC, oC.b = lC, oC.a = 1
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1843-L1893` → after: `L8505-L8510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8505-L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8505-L8510) · [Before (L1843-L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1843-L1893)

```diff
-       let {
-         visibility: iW,
-         onPick: OW
-       } = WW;
-       const {
-         t: EW
-       } = (0, PW.B)(), ZW = (0, mW.useRef)([]);
-       return (0, cW.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": EW("worldSocial:whoCanJoin"),
-         children: tW.map(((WW, mW) => {
-           const PW = WW === iW;
-           return (0, cW.jsxs)("button", {
-             ref: WW => {
-               ZW.current[mW] = WW
- ... (35 more removed lines; see GitHub link above)
+       const DC = {};
+       for (const lC in CC.limits) {
+         const oC = CC.limits[lC];
+         "number" === typeof oC && (DC[lC] = oC)
+       }
+       return DC
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1895-L1939` → after: `L8512-L8534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8512-L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8512-L8534) · [Before (L1895-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1895-L1939)

```diff
-   },
-   37956: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => LW
-     });
-     var mW = OW(1172),
-       EW = OW(3661),
-       NW = OW(5041),
-       PW = OW(1283);
- 
-     function LW(WW) {
-       let {
-         hZ: iW,
-         children: OW,
-         ...LW
-       } = WW;
- ... (29 more removed lines; see GitHub link above)
+     const qL = "WebGPU device lost while Lite was starting";
+     async function tL(CC, DC) {
+       const lC = await FL(),
+         oC = lC.info,
+         aC = {
+           vendor: (null === oC || void 0 === oC ? void 0 : oC.vendor) || "unknown vendor",
+           renderer: (null === oC || void 0 === oC ? void 0 : oC.architecture) || "unknown renderer",
+           version: (null === oC || void 0 === oC ? void 0 : oC.description) || "unknown version"
+         };
+       CC.style.background = "black";
+       const PC = await JL(CC, DC, DC.bufferSize, lC),
+         AC = ED(PC),
+         KC = OL(AC);
+       try {
+         const lC = new IL(await VL(PC, AC, DC, null), CC, DC, aC),
+           oC = KC();
+ ... (7 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1941-L1942` → after: `L8536-L8540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8536-L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8536-L8540) · [Before (L1941-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1941-L1942)

```diff
-         })
-       })
+         }
+         return lC
+       } catch (LC) {
+         throw AC.destroy(), null === KC() ? LC : (0, oK.h)(LC, "device")
+       }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1944-L1977` → after: `L8542-L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8542-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8542-L8544) · [Before (L1944-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1944-L1977)

```diff
-   },
-   37945: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => AW
-     });
-     var mW = OW(62),
-       EW = OW(1172),
-       NW = OW(1977),
-       PW = OW(100),
-       LW = OW(25),
-       cW = OW(1556),
-       wW = OW(3687),
-       tW = OW(35121),
-       ZW = OW(1532),
-       xW = OW(1391),
-       lW = OW(1283);
- ... (18 more removed lines; see GitHub link above)
+     async function FL() {
+       const CC = await navigator.gpu.requestAdapter({
+         powerPreference: "high-performance"
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1979-L2019` → after: `L8546-L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8546-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8546-L8547) · [Before (L1979-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L1979-L2019)

```diff
-       const KW = jW ? UW : iW,
-         SW = bW && jW && (0, wW.e)();
-       return (0, lW.jsxs)("div", {
-         className: "WorldSocialLinkRow",
-         children: [!jW && (0, lW.jsx)("span", {
-           className: "WorldSocialCodeLabel",
-           children: AW("worldSocial:worldCode")
-         }), (0, lW.jsx)("input", {
-           ref: MW,
-           className: "WorldSocialLink",
-           readOnly: !0,
-           value: null !== KW && void 0 !== KW ? KW : "",
-           "aria-label": AW(jW ? "worldSocial:worldLink" : "worldSocial:worldCode"),
-           onFocus: WW => {
-             WW.currentTarget.select()
-           }
- ... (25 more removed lines; see GitHub link above)
+       if (!CC) throw (0, oK.h)(new Error("No WebGPU adapter"), "no_adapter");
+       return CC
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2021-L2047` → after: `L8549-L8558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8549-L8558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8549-L8558) · [Before (L2021-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2021-L2047)

```diff
-   },
-   37953: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => lW,
-       g: () => xW,
-       k: () => ZW
-     });
-     var mW = OW(625),
-       EW = OW(1172),
-       NW = OW(1736),
-       PW = OW(3661),
-       LW = OW(3610),
-       cW = OW(1532),
-       wW = OW(37956),
-       tW = OW(1283);
- 
- ... (11 more removed lines; see GitHub link above)
+     async function JL(CC, DC, lC, oC) {
+       let aC;
+       try {
+         aC = await (0, JC.f)(CC, {
+           msaaSamples: DC.poC ? 4 : 1,
+           requiredLimits: eL(oC),
+           alphaMode: "premultiplied"
+         })
+       } catch (AC) {
+         throw (0, oK.h)(AC, "#47" === (null === (PC = AC) || void 0 === PC ? void 0 : PC.message) ? "no_adapter" : "device")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2052-L2094` → after: `L8565-L8568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8565-L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8565-L8568) · [Before (L2052-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2052-L2094)

```diff
-       let {
-         player: iW,
-         isFriend: OW = !1,
-         status: mW,
-         showLocation: cW = void 0 === mW,
-         hZ: ZW,
-         onSendFriendRequest: xW,
-         actions: lW,
-         zIndex: AW
-       } = WW;
-       const {
-         t: bW
-       } = (0, EW.B)();
-       let jW = mW;
-       null !== ZW && void 0 !== ZW && ZW.on && (jW = (0, tW.jsxs)(tW.Fragment, {
-         children: [null !== mW && void 0 !== mW ? mW : (0, tW.jsx)(LW.d, {
- ... (27 more removed lines; see GitHub link above)
+       let DC = null;
+       return CC.lost.then((CC => {
+         DC = CC, console.error(`WebGPU device lost (${CC.reason}): ${CC.message}`)
+       })), () => DC
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2096-L2097` → after: `L8570-L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8570-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8570-L8571) · [Before (L2096-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2096-L2097)

```diff
- 
-     function lW(WW) {
+     async function VL(CC, DC, lC, oC) {
+       var aC, PC;
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2099-L2104` → after: `L8573-L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8573-L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8573-L8574) · [Before (L2099-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2099-L2104)

```diff
-         row: iW,
-         hZ: OW,
-         canInvite: mW,
-         invited: NW,
-         onInvite: PW,
-         zIndex: LW
+         sceneDepth: AC,
+         sunShadow: KC
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2106-L2212` → after: `L8576-L8606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8576-L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8576-L8606) · [Before (L2106-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2106-L2212)

```diff
-       const {
-         t: wW
-       } = (0, EW.B)(), ZW = "online" === iW.place ? cW.f : cW.h;
-       return (0, tW.jsx)(xW, {
-         player: iW.friend,
-         isFriend: !0,
-         status: "here" === iW.place ? wW("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
-         hZ: OW,
-         zIndex: LW,
-         actions: mW && (0, tW.jsx)(ZW, {
-           className: "WorldSocialInvite SmallTextLight",
-           disabled: NW,
-           onClick: PW,
-           ariaLabel: `${wW("worldSocial:invite")} ${iW.friend.name}`,
-           children: wW(NW ? "worldSocial:invited" : "worldSocial:invite")
- ... (91 more removed lines; see GitHub link above)
+       const LC = (0, VC.b)(CC),
+         vC = null !== (aC = null === oC || void 0 === oC ? void 0 : oC.resources) && void 0 !== aC ? aC : new CK(CC, DC),
+         bC = new lL(DC),
+         cC = new eA(DC, vC, (CC => function(CC, DC) {
+           for (const oC of xD(CC)) {
+             var lC;
+             if (oC._targetSignature === DC) return null !== (lC = oC._sceneBG) && void 0 !== lC ? lC : null
+           }
+           return null
+         }(LC, CC)), null === oC || void 0 === oC ? void 0 : oC.CDC, null === oC || void 0 === oC ? void 0 : oC.modelMeshes),
+         hC = null !== (PC = null === oC || void 0 === oC ? void 0 : oC.particles) && void 0 !== PC ? PC : new TL(DC, vC);
+       for (const rC of function(CC, DC, lC) {
+           return [DC.opaqueRenderable, CC.opaqueRenderable, CC.skyLastRenderable, lC.renderable, DC.transparentRenderable, CC.transparentRenderable, CC.frontRenderable]
+         }(cC, bC, hC)) RD(LC, rC);
+       const kC = function(CC) {
+         for (const DC of xD(CC))
+ ... (15 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2216` → after: `L8610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8610) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2216)

```diff
-   37960: (WW, iW, OW) => {
+   38342: (CC, DC, lC) => {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2219` → after: `L8614-L8623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8614-L8623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8614-L8623) · [Before (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2219)

```diff
-       h: () => NW
+       e: () => hC,
+       g: () => bC,
+       h: () => yC,
+       j: () => PC,
+       l: () => KC,
+       p: () => LC,
+       r: () => AC,
+       t: () => rC,
+       v: () => kC,
+       x: () => QC
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2221-L2261` → after: `L8625-L8666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8625-L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8625-L8666) · [Before (L2221-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2221-L2261)

```diff
-     var mW = OW(154);
-     const EW = new Map;
- 
-     function NW(WW, iW) {
-       var OW;
-       const mW = null !== (OW = EW.get(WW)) && void 0 !== OW ? OW : new Map;
-       mW.set(iW, Date.now()), EW.set(WW, mW)
-     }
- 
-     function PW(WW) {
-       const iW = EW.get(WW);
-       if (!iW) return [];
-       const OW = Date.now();
-       for (const [EW, NW] of iW) OW - NW >= mW.q && iW.delete(EW);
-       return [...iW.keys()]
-     }
- ... (25 more removed lines; see GitHub link above)
+     const oC = 3,
+       aC = 0,
+       PC = 1,
+       AC = 2,
+       KC = {
+         uniform: 3,
+         Yh: 4,
+         special: 5,
+         volume: 6,
+         sampler: 7,
+         entities: 8,
+         entityGrids: 9
+       },
+       LC = 10,
+       vC = "BloxdPackInputs",
+       bC = "bloxdPackInputs",
+ ... (26 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2263-L2267` → after: `L8668-L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8668-L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8668-L8676) · [Before (L2263-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2263-L2267)

```diff
-     function NW(WW, iW, OW) {
-       const EW = [],
-         NW = WW.flatMap((WW => "here" === WW.place ? [WW.friend.name] : []));
-       for (const PW of [...NW, ...iW]) mW(EW, PW) || mW(OW, PW) || EW.push(PW);
-       return EW
+     function kC() {
+       const CC = cC.map((CC => {
+         let {
+           name: DC,
+           type: lC
+         } = CC;
+         return `    ${DC}: ${lC},\n`
+       })).join("");
+       return `struct ${vC} {\n${CC}}\n@group(${oC}) @binding(${aC}) var<uniform> ${bC}: ${vC};\n`
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2271` → after: `L8680-L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8680-L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8680-L8683) · [Before (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2271)

```diff
-       return null === WW || void 0 === WW || !WW.canManage || mW(WW.whitelist, iW) ? "none" : "whitelist" === WW.visibility ? "required" : "quiet"
+       const lC = new DataView(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hC),
+         [oC, aC, PC, AC, KC, LC] = cC;
+       lC.setFloat32(oC.offset, DC.seconds, !0), lC.setUint32(aC.offset, DC.lit ? 1 : 0, !0);
+       for (let vC = 0; vC < 3; vC++) lC.setInt32(PC.offset + 4 * vC, DC.renderOffset[vC], !0), lC.setFloat32(AC.offset + 4 * vC, DC.ODC[vC], !0), lC.setFloat32(KC.offset + 4 * vC, DC.eyePosition[vC], !0), lC.setFloat32(LC.offset + 4 * vC, DC.shadowDirection[vC], !0)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2275-L2299` → after: `L8687-L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8687-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8687-L8694) · [Before (L2275-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2275-L2299)

```diff
-       if (null === WW) return !0;
-       const {
-         visibility: iW
-       } = WW;
-       return "public" === iW || "unlisted" === iW || "whitelist" === iW && WW.canManage
-     }
- 
-     function cW(WW, iW, OW) {
-       if (OW) {
-         const OW = iW.filter((iW => !mW(WW.whitelist, iW)));
-         return {
-           ...WW,
-           whitelist: [...WW.whitelist, ...OW]
-         }
-       }
-       return {
- ... (9 more removed lines; see GitHub link above)
+       const DC = new Uint32Array(Math.max(1, CC.length));
+       return CC.forEach(((CC, lC) => {
+         let {
+           id: oC,
+           rotation: aC
+         } = CC;
+         DC[lC] = 65535 & oC | (3 & aC) << 16
+       })), DC
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2301-L2331` → after: `L8696-L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR8696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L8696-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L8696-L8699) · [Before (L2301-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L2301-L2331)

```diff
-     OW.d(iW, {
-       c: () => LW,
-       f: () => NW,
-       g: () => EW,
-       h: () => mW,
-       k: () => wW,
-       o: () => PW,
-       s: () => cW
-     })
-   },
-   38169: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => NW
-     });
-     var mW = OW(62),
-       EW = OW(3332);
- ... (15 more removed lines; see GitHub link above)
+     const yC = {
+       off: 0,
+       strict: 1,
+       allow: 2
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L12` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L4) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L12)

```diff
-   40980: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => mW,
-       e: () => EW
-     });
-     const mW = "The world isn't loaded, so no blocks can be seen.",
-       EW = "The world isn't loaded, so nothing in it can be seen."
-   },
-   40305: (WW, iW, OW) => {
+   38369: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L14` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L6) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L14)

```diff
-       return !(!WW.lobbyLeaderboardInfo && !WW.lobbyManage)
+       return "fetch" === CC || "timeout" === CC || "integrity" === CC ? "download" : "browser"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L23` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L10-L16) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L23)

```diff
-       c: () => mW
+       d: () => LC,
+       e: () => bC,
+       f: () => KC,
+       j: () => AC,
+       l: () => vC,
+       o: () => oC,
+       r: () => PC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L25-L30` → after: `L18-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L18-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L18-L44) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L25-L30)

```diff
-     const mW = 3,
-       EW = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
+     const aC = "https://discord.gg/playbloxd";
+ 
+     function PC(CC, DC) {
+       return "download" === CC ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === CC || "noContext" === CC || "graphicsLost" === CC ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${CC}Title`,
+         help: `wasmUnsupported:${CC}Help${DC?"App":""}`,
+         helpValues: {},
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L95-L97` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L50-L51) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L95-L97)

```diff
-         ...WW,
-         type: iW,
-         ironChest: OW
+         ...PC(CC, DC),
+         help: DC ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${CC}StillHelp`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L102-L115` → after: `L56-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L56-L63) · [Before (L102-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L102-L115)

```diff
-       const iW = tW(WW),
-         OW = null === iW || void 0 === iW ? void 0 : iW.ownerDbId,
-         mW = function(WW) {
-           var iW;
-           let OW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tW(WW);
-           const mW = ZW(WW),
-             EW = xW.get(mW);
-           return EW ? EW.lastOpened < (null !== (iW = null === OW || void 0 === OW ? void 0 : OW.passkeyLastUpdated) && void 0 !== iW ? iW : 0) ? (xW.delete(mW), null) : [...EW.rL] : null
-         }(WW, iW);
-       return void 0 === OW ? {
-         cachedPasskey: mW
-       } : {
-         ownerDbId: OW,
-         cachedPasskey: mW
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${CC}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L117-L144` → after: `L65-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L65-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L65-L73) · [Before (L117-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L117-L144)

```diff
-     }(0, wW.j)(PW.b, (WW => {
-       const iW = (0, cW.g)(PW.b, WW);
-       if (!(0, cW.d)(iW) || iW.qE) return;
-       if (AW++, !iW.VE || null === iW.CE) return void(lW = null);
-       const OW = ZW(iW.CE);
-       lW = {
-         key: OW,
-         type: iW.fE
-       }, null !== iW.XE && xW.set(OW, {
-         rL: [...iW.XE],
-         lastOpened: Date.now()
-       })
-     })), (0, wW.e)((() => {
-       xW.clear(), lW = null, AW++
-     })), (0, wW.i)((() => {
-       null !== lW && (lW = null, AW++, mW.l.iZ("chestToggleFromServer", !1, !0))
- ... (12 more removed lines; see GitHub link above)
+     }
+ 
+     function LC(CC, DC) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: DC ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: CC.code
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L146-L204` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L75-L77) · [Before (L146-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L146-L204)

```diff
-         ironChestOpenRequested: {
-           watch: WW => (0, mW.n)("OpenIronChest", (iW => {
-             let {
-               pos: OW
-             } = iW;
-             WW(function(WW) {
-               return {
-                 pos: WW,
-                 ...UW(WW)
-               }
-             }(OW))
-           }))
-         }
-       },
-       sW = {
-         writeOnBoard(WW) {
- ... (43 more removed lines; see GitHub link above)
+         discordLink: DC,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L206-L215` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L79) · [Before (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L206-L215)

```diff
-   },
-   42174: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => cW,
-       g: () => PW,
-       k: () => LW
-     });
-     var mW = OW(42094),
-       EW = OW(5533),
-       NW = OW(42109);
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L218-L233` → after: `L82-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L82-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L82-L89) · [Before (L218-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L218-L233)

```diff
-       var WW;
-       const iW = null === (WW = (0, NW.f)()) || void 0 === WW ? void 0 : WW.api.localId;
-       return void 0 === iW || iW === mW.kd ? null : String(iW)
-     }
- 
-     function LW(WW) {
-       const iW = (0, NW.f)();
-       if (null !== iW) return WW(iW);
-       let OW = null;
-       const mW = (0, EW.v)((() => {
-         const iW = (0, NW.f)();
-         null !== iW && null === OW && (mW(), OW = WW(iW))
-       }));
-       return () => {
-         var WW;
-         mW(), null === (WW = OW) || void 0 === WW || WW()
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L239-L241` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L95-L99) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L239-L241)

```diff
-         current: () => {
-           const OW = (0, NW.f)();
-           return null === OW ? iW : WW(OW)()
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: lC ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: CC.reason
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L243-L250` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/254.js#L101-L103) · [Before (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/254.js#L243-L250)

```diff
-         watch: iW => LW((mW => {
-           const EW = WW(mW);
-           let NW = EW();
-           return iW(NW), OW((() => {
-             const WW = EW();
-             WW !== NW && (NW = WW, iW(WW))
-           }))
-         }))
+         discordLink: null === CC.name,
+         confirm: DC ? "general:reconnect" : CC.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/255.js#L4-L35) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/255.js#L4)

```diff
-   37998: (WW, iW, OW) => {
+   38388: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       CreateCustomLobby: () => ZC
+     });
+     lC(38397);
+     var oC = lC(5671),
+       aC = lC(81),
+       PC = lC(1929),
+       AC = lC(1214),
+       KC = lC.n(AC),
+       LC = lC(4563),
+       vC = lC(1237),
+       bC = lC(1321),
+       cC = lC(5641),
+       hC = lC(1700),
+       kC = lC(38404),
+ ... (16 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L6` → after: `L37-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L37-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/255.js#L37-L475) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/255.js#L6)

```diff
-       return "fetch" === WW || "timeout" === WW || "integrity" === WW ? "download" : "browser"
+       var DC, lC, AC, ZC;
+       let {
+         gameNameWithVariation: UC,
+         close: TC,
+         initialDefaultGamemode: dC
+       } = CC;
+       const {
+         t: MC
+       } = (0, QC.E)(), IC = (0, yC.useNavigatePreserveSearch)(), [eC, qC] = (0, aC.useState)("Enter"), [tC, FC] = (0, aC.useState)(""), JC = aC.useRef(null), OC = null === (DC = xC.d[UC]) || void 0 === DC ? void 0 : DC.showWorldsInsteadOfCustomLobbies, VC = OC ? 1 : null === (lC  … [truncated]
+       dC || (dC = "classic_creative" === UC || "classic_creativeFlat" === UC ? "creative" : "classic" === UC ? "peaceful" : "survival");
+       const mC = {
+         baseOptions: {
+           gameNameWithVariation: OC ? "classic" : UC,
+           name: "",
+           visibility: "unlisted"
+         },
+ ... (423 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L9` → after: `L480-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L480-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/255.js#L480-L617) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/255.js#L9)

```diff
-       b: () => EW,
+       e: () => LC
+     });
+     var oC = lC(1214),
+       aC = lC.n(oC),
+       PC = lC(81),
+       AC = lC(5633),
+       KC = lC(1431);
+ 
+     function LC(CC) {
+       let {
+         locked: DC,
+         children: lC
+       } = CC;
+       const oC = (0, PC.useRef)(null),
+         LC = (0, AC.e)(oC, "y");
+       return (0, KC.jsx)("div", {
+ ... (122 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L11-L16` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/255.js#L619) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/255.js#L11-L16)

```diff
-       f: () => tW,
-       g: () => LW,
-       h: () => PW,
-       i: () => wW,
-       k: () => mW,
-       m: () => NW
+       g: () => bC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L18-L45` → after: `L621-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L621-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/255.js#L621-L663) · [Before (L18-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/255.js#L18-L45)

```diff
-     const EW = "https://discord.gg/playbloxd";
- 
-     function NW(WW, iW) {
-       return "download" === WW ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === WW || "noContext" === WW || "graphicsLost" === WW ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${WW}Title`,
-         help: `wasmUnsupported:${WW}Help${iW?"App":""}`,
-         helpValues: {},
- ... (12 more removed lines; see GitHub link above)
+     lC(81);
+     var oC = lC(1214),
+       aC = lC.n(oC),
+       PC = lC(5671),
+       AC = lC(368),
+       KC = lC(1312),
+       LC = lC(1431);
+ 
+     function vC(CC) {
+       let {
+         value: DC,
+         onChange: lC,
+         showAll: oC,
+         disabled: vC = !1
+       } = CC;
+       const {
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L48-L52` → after: `L666-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L666-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/255.js#L666-L702) · [Before (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/255.js#L48-L52)

```diff
-     function PW(WW, iW) {
-       return {
-         ...NW(WW, iW),
-         help: iW ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${WW}StillHelp`
-       }
+     function bC(CC) {
+       let {
+         mapTypes: DC,
+         value: lC,
+         onChange: oC,
+         showAll: vC,
+         disabled: bC = !1,
+         children: cC
+       } = CC;
+       const {
+         t: hC
+       } = (0, KC.E)();
+       return (0, LC.jsxs)("div", {
+         className: aC()("BloxdForm MapTypeForm", {
+           BasicOptions: !vC
+         }),
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L54-L106` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/255.js#L704-L705) · [Before (L54-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/255.js#L54-L106)

```diff
- 
-     function LW(WW) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${WW}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
-     }
- 
-     function cW(WW, iW) {
-       return {
-         icon: "face-dizzy",
- ... (37 more removed lines; see GitHub link above)
+   },
+   38397: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L4)

```diff
-   38079: (WW, iW, OW) => {
+   38404: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L6-L7)

```diff
-       b: () => KW,
-       c: () => MW
+       d: () => bC,
+       g: () => hC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L9-L26` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L9-L15) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L9-L26)

```diff
-     var mW = OW(2962),
-       EW = OW(1526),
-       NW = OW(62),
-       PW = OW(7453),
-       LW = OW(2946),
-       cW = OW(1294),
-       wW = OW(2037),
-       tW = OW(2021),
-       ZW = OW(1532),
-       xW = OW(1172),
-       lW = OW(38088),
-       AW = OW(1089),
-       bW = OW.n(AW),
-       jW = OW(1339),
-       UW = OW(1391),
-       kW = OW(1269),
- ... (2 more removed lines; see GitHub link above)
+     var oC = lC(81),
+       aC = lC(1607),
+       PC = lC(1312),
+       AC = lC(1572),
+       KC = lC(5018),
+       LC = lC(6075),
+       vC = lC(1431);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L28` → after: `L17-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L17-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L17-L24) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L28)

```diff
-     function KW() {
+     function bC(CC) {
+       let {
+         loading: DC,
+         schematics: lC,
+         onSchematicPicked: oC,
+         selectedSchematicIdList: aC = [],
+         disableAutoExport: LC
+       } = CC;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L31-L36` → after: `L27-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L27-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L27-L52) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L31-L36)

```diff
-       } = (0, xW.B)(), [iW, OW] = (0, NW.useState)(!1), [AW, KW] = (0, NW.useState)(null), [YW, yW] = (0, NW.useState)(1), [TW, JW] = (0, NW.useState)(!1), [hW, HW] = (0, NW.useState)(!1), nW = (0, NW.useRef)(0), uW = (0, NW.useRef)(!1), oW = (0, NW.useRef)(!1), dW = (0, NW.useRe … [truncated]
- 
-       function vW() {
-         const WW = null !== AW && void 0 !== AW ? AW : "Rested Speed";
-         wW.gameBridge.send("wakeUp", hW ? WW : null), eW.current = null, OW(!1), KW(null), yW(1), JW(!1), HW(!1)
-       }
+       } = (0, PC.E)();
+       return (0, vC.jsxs)("div", {
+         className: "SchematicList",
+         children: [DC && (0, vC.jsx)(AC.e, {}), !DC && 0 === lC.length && (0, vC.jsx)("div", {
+           className: "NoSchematicsText",
+           children: bC("worldBuilder:noSavedSchematic")
+         }), !DC && lC.map((CC => (0, vC.jsx)(KC.i, {
+           source: {
+             type: "schematic",
+             schematic: CC
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             oC(CC)
+           },
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L38-L64` → after: `L54-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L54-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L54-L87) · [Before (L38-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L38-L64)

```diff
-       function gW() {
-         return !TW && (vW(), !0)
-       }
-       return (0, EW.e)("PlayerPhysicsTypeUpdate", (WW => {
-         WW !== eW.current && (eW.current = WW, WW === PW.p.SLEEPING ? (oW.current || (nW.current = wW.gameBridge.lookup("cameraZoom", null), oW.current = !0), uW.current = !0, wW.gameBridge.send("setCameraZoom", 3), OW(!0), yW(function() {
-           for (const WW of wW.gameBridge.lookup("blocksStandingOn", null)) {
-             if (lW.b.leafBeds.includes(WW)) return console.log(`Found leaf bed: ${WW}`), 1;
-             if (lW.b.woolBeds.includes(WW)) return console.log(`Found woold bed: ${WW}`), 2;
-             if (lW.b.strongBeds.includes(WW)) return console.log(`Found strong bed ${WW}`), 3
-           }
-           return 1
-         }())) : (oW.current = !1, OW(!1), KW(null), yW(1)))
-       })), (0, NW.useEffect)((() => () => {
-         (0, cW.v)(MW)
-       }), []), (0, NW.useEffect)((() => {
-         iW ? (0, cW.y)(MW) : ((0, cW.v)(MW), uW.current && (wW.gameBridge.send("setCameraZoom", nW.current), uW.current = !1))
- ... (11 more removed lines; see GitHub link above)
+     function cC(CC) {
+       let {
+         ownedSchematics: DC,
+         currentWorldSchematicId: lC,
+         onClose: aC
+       } = CC;
+       const {
+         t: AC
+       } = (0, PC.E)(), [KC, cC] = (0, oC.useState)(null);
+       return (0, vC.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === KC && (0, vC.jsxs)(vC.Fragment, {
+           children: [(0, vC.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: AC("worldBuilder:schematicList")
+           }), (0, vC.jsx)("h2", {
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L66-L138` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L89-L92) · [Before (L66-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L66-L138)

```diff
-           children: (0, sW.jsxs)("div", {
-             className: "SleepingOverlayBody",
-             children: [(0, sW.jsx)("div", {
-               className: "SleepingOverlayPerkList",
-               children: LW.e.map((iW => (0, sW.jsxs)(SW, {
-                 restedEffect: iW,
-                 rw: AW,
-                 setChosenRestedEffect: KW,
-                 children: [(0, sW.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, sW.jsx)(tW.d, {
-                     text: [{
-                       icon: iW
-                     }]
-                   }), LW.c[iW].shortName]
-                 }), (0, sW.jsx)("div", {
- ... (57 more removed lines; see GitHub link above)
+           onClose: () => {
+             cC(null), aC()
+           }
+         })]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L141` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L95-L96) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L141)

```diff
-     const SW = (0, NW.memo)((function(WW) {
+ 
+     function hC(CC) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L143-L146` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L98-L100) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L143-L146)

```diff
-         children: iW,
-         restedEffect: OW,
-         rw: mW,
-         setChosenRestedEffect: EW
+         ownedSchematics: DC,
+         currentWorldSchematicId: lC,
+         onClose: oC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L148-L157` → after: `L102-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L102-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L102-L110) · [Before (L148-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L148-L157)

```diff
-       return OW === mW ? (0, sW.jsx)(ZW.n, {
-         onClick: WW => {
-           WW.stopPropagation()
-         },
-         children: iW
-       }) : (0, sW.jsx)(ZW.h, {
-         onClick: WW => {
-           EW(OW), WW.stopPropagation()
-         },
-         children: iW
+       aC.NotificationProvider.showCustomPopup({
+         body: CC => (0, vC.jsx)(cC, {
+           ownedSchematics: DC,
+           currentWorldSchematicId: lC,
+           onClose: CC
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: oC,
+         unlockPointerKey: "schematicListPopup"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L159` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L112) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L159)

```diff
-     }))
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L161-L163` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L114-L116) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L161-L163)

```diff
-   42086: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => FW
+   54599: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       runClientGameMessage: () => sC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L165-L197` → after: `L118-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L118-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L118-L194) · [Before (L165-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L165-L197)

```diff
-     var mW = OW(25),
-       EW = OW(27),
-       NW = OW(4920),
-       PW = OW(327),
-       LW = OW(1729),
-       cW = OW(9379),
-       wW = OW(4948),
-       tW = OW(9942),
-       ZW = OW(9413),
-       xW = OW(9384),
-       lW = OW(9417),
-       AW = OW(1459),
-       bW = OW(1784),
-       jW = OW(9421),
-       UW = OW(9905),
-       kW = OW(10033),
- ... (17 more removed lines; see GitHub link above)
+     var oC = lC(2624),
+       aC = lC(2656),
+       PC = lC(1541),
+       AC = lC(38404),
+       KC = lC(6126),
+       LC = lC(1214),
+       vC = lC.n(LC),
+       bC = lC(81),
+       cC = lC(1607),
+       hC = lC(1700),
+       kC = lC(382),
+       QC = lC(1312),
+       rC = lC(1581),
+       yC = lC(1431);
+ 
+     function iC(CC) {
+ ... (61 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L199-L219` → after: `L196-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L196-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L196-L238) · [Before (L199-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L199-L219)

```diff
-     class hW {
-       constructor(WW, iW) {
-         this.press = WW, this.release = iW, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(WW, iW, OW, mW) {
-         if (WW && null === this.downAtMs) return this.downAtMs = OW, this.latched = mW, void(this.token = this.press(mW));
-         null !== this.downAtMs && (this.latched ? WW && this.end() : !iW && OW - this.downAtMs >= 40 && this.end())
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
+     function XC(CC) {
+       let {
+         ownedSchematics: DC,
+         onClose: lC,
+         onChosenPreset: oC,
+         onChosenFile: aC
+       } = CC;
+       const {
+         t: PC
+       } = (0, QC.E)();
+       return (0, yC.jsxs)(yC.Fragment, {
+         children: [(0, yC.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: PC("worldBuilder:loadSchematic")
+         }), (0, yC.jsx)("h2", {
+ ... (27 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L221-L280` → after: `L240-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L240-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L240-L298) · [Before (L221-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L221-L280)

```diff
-     const HW = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       nW = WW => {
-         let iW = null;
-         const OW = new TW.e,
-           mW = () => {
-             iW && (((WW, iW, OW) => {
-               switch (OW.kind) {
-                 case "reload":
-                   return void iW.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void iW.specialActionUp(OW.action);
-                 case "customButton":
-                   return void KW.gameBridge.send("pressCustomButton", {
- ... (44 more removed lines; see GitHub link above)
+     var RC = lC(6075),
+       EC = lC(1929),
+       xC = lC(5380),
+       nC = lC(1355);
+ 
+     function wC(CC) {
+       var DC;
+       let {
+         ownedSchematics: lC,
+         onClose: oC,
+         onChosenEdit: aC,
+         onChosenNew: PC,
+         onChosenDownload: KC
+       } = CC;
+       const {
+         t: LC
+ ... (43 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L282-L283` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L300-L301) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L282-L283)

```diff
-           pressPicked: (WW, iW) => {
-             NW(WW, iW, [(0, cW.h)("menuConfirm"), (0, cW.h)("actionButton")], performance.now())
+           onBack: () => {
+             cC("choose")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L285-L316` → after: `L303-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L303-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L303-L318) · [Before (L285-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L285-L316)

```diff
-           release: () => {
-             OW.release(), mW(), (0, yW.b)(null), (0, yW.e)(!1)
-           }
-         }
-       };
-     var uW = OW(9357);
-     var oW = OW(42078),
-       dW = OW(9976),
-       eW = OW(3361),
-       vW = OW(9407),
-       gW = OW(10071);
-     var DW = OW(42075),
-       VW = OW(10079),
-       pW = OW(42089),
-       fW = OW(10053),
-       CW = OW(9980),
- ... (16 more removed lines; see GitHub link above)
+           prepopName: "existing" === iC ? null === (DC = lC.find((CC => CC.schematicId === kC))) || void 0 === DC ? void 0 : DC.name : null
+         })]
+       })
+     }
+ 
+     function uC(CC) {
+       let {
+         type: DC,
+         prepopName: lC,
+         ownedSchematics: oC,
+         onSubmit: aC,
+         onBack: PC
+       } = CC;
+       const {
+         t: AC
+       } = (0, QC.E)(), [KC, LC] = (0, bC.useState)(""), [cC, kC] = (0, bC.useState)(""), [rC, iC] = (0, bC.useState)(null), [XC, RC] = (0, bC.useState)(!0), wC = CC => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L318-L319` → after: `L320-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L320-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L320-L389) · [Before (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L318-L319)

```diff
-         null === (WW = this.zoomBodies) || void 0 === WW || WW.zoom(!1), this.zoomBodies = null
-       }
+         CC = null !== (aC = CC) && void 0 !== aC ? aC : KC;
+         const PC = (0, nC.ub)(CC, "new" === DC || "existing" === DC && CC !== lC);
+         return PC ? (iC(AC(PC.translationKey, PC.params)), !1) : "new" === DC && oC.find((DC => DC.name === CC)) ? (iC(AC("worldBuilder:schematicAlreadyExists")), !1) : (iC(null), !0)
+       };
+       return (0, yC.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, yC.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: AC("general:name")
+         }), (0, yC.jsx)(EC.c, {
+           className: vC()("SaveSchematicName", {
+             Error: rC
+           }),
+           forcedText: lC,
+           onValueChange: CC => {
+             LC(CC), wC(CC)
+ ... (54 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L321-L384` → after: `L391-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L391-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L391-L397) · [Before (L321-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L321-L384)

```diff
-     var RW = OW(9908),
-       GW = OW(9957);
-     const IW = () => RW.d[(0, xW.m)().tapHoldTime].wheelMs,
-       aW = () => ((0, tW.e)(), (0, GW.e)("controllerMenuKey")),
-       rW = (WW, iW, OW) => new hW((OW => {
-         const mW = WW.bodies();
-         return {
-           bodies: mW,
-           press: iW(mW, OW)
-         }
-       }), (WW => {
-         let {
-           bodies: iW,
-           press: mW
-         } = WW;
-         OW(iW, mW)
- ... (48 more removed lines; see GitHub link above)
+     var jC = lC(1321),
+       SC = lC(2004),
+       BC = lC(1237);
+ 
+     function sC(CC, DC) {
+       if ("devDownloadJson" !== CC) ! function(CC, DC) {
+         const lC = jC.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, PC.e)().websocketUrl);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L386-L401` → after: `L399-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L399-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L399-L407) · [Before (L386-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L386-L401)

```diff
-         const li = new qW((() => WW.bodies())),
-           Ai = () => {
-             wi.reset(), ti.reset(), Zi.release(), li.release(), (0, BW.d)(!1), FW.release(), mi.cancel(), (0, XW.g)(!1), Ei.cancel(), ii.release(), QW.release(), Wi.release(), hW()
-           },
-           bi = function() {
-             let mW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             Ai(), Li = !1, mW || (Ni = !1, OW = zW, Object.assign(iW, {
-               x: 0,
-               y: 0,
-               magnitude: 0,
-               headingOffset: 0,
-               jumpHeld: !1,
-               jumpPressed: !1,
-               running: !1,
-               sprintHeld: !1
-             }), WW.stopMoving())
+         const LC = async (CC, DC) => {
+           if (KC) return;
+           KC = !0;
+           const {
+             gameNameWithVariation: oC,
+             lobbyName: AC
+           } = (0, PC.e)(), LC = {
+             gameNameWithVariation: oC,
+             lobbyName: AC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L403-L434` → after: `L409-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L409-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L409-L452) · [Before (L403-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L403-L434)

```diff
-         let ji = !1;
-         const Ui = function(mW, NW, PW) {
-             let LW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-             if (!(0, AW.j)()) return void(ji || (ji = !0, Ni = !1, WW.stopMoving()));
-             ji = !1;
-             const wW = (0, xW.m)(),
-               ZW = (0, DW.f)(NW, wW.moveDeadzone),
-               lW = (0, cW.h)("sprint");
-             OW = (0, DW.t)(OW, {
-               sprintPressed: mW.wasPressed(lW),
-               magnitude: ZW.magnitude,
-               autoSprint: wW.autoSprint,
-               nowMs: PW
-             }), iW.running = OW.running, iW.sprintHeld = mW.isHeld(lW), iW.x = ZW.x, iW.y = ZW.y, iW.magnitude = ZW.speed, iW.headingOffset = ZW.headingOffset, ZW.magnitude > 0 && (!Ni || PW - Pi >= 1e3) && (Pi = PW, EW.l.iZ("stickMoved")), Ni = ZW.magnitude > 0;
-             const bW = (0, cW.h)("jump");
-             if (iW.jumpHeld = mW.isHeld(bW), iW.jumpPressed = mW.wasPressed(bW), iW.jumpPressed && WW.bodies().jumpDown(), LW) return void WW.move(iW, null);
- ... (16 more removed lines; see GitHub link above)
+           return await (0, BC.postJsonWithMetricsCookiesAndJsonResponse)(`${lC}/schematic/${CC}`, aC.E[CC].toBuffer({
+             ...LC,
+             ...DC
+           }), {
+             retries: 1
+           })
+         };
+         if ("Plugin|WorldBuilder|SaveSchematic" === CC) ! function(CC) {
+           let {
+             ownedSchematics: DC,
+             onChosenDownload: lC,
+             onChosenEdit: oC,
+             onChosenNew: aC,
+             onClose: PC
+           } = CC;
+           cC.NotificationProvider.showCustomPopup({
+ ... (28 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L436-L446` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L454-L455) · [Before (L436-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L436-L446)

```diff
-           si = (iW, OW) => {
-             ((WW, iW) => {
-               const OW = (0, kW.e)(),
-                 mW = (0, cW.h)("emoteWheel");
-               if ("wheel" === (0, xW.m)().emoteButton) return WW.wasPressed(mW) && (ZW.c.consumeButton(mW), EW.l.iZ("requestEmoteWheelPadOpen", !0)), (0, kW.e)() !== OW;
-               const NW = Wi.update(WW.wasPressed(mW), WW.isHeld(mW), iW, IW());
-               return "tap" === NW ? EW.l.iZ("requestEmoteRepeatLast") : "hold" === NW && (ZW.c.consumeButton(mW), EW.l.iZ("requestEmoteWheelPadOpen", !1)), (0, kW.e)() !== OW
-             })(iW, OW) || ki(iW, OW), iW.wasPressed((0, cW.h)("inventory")) && (ZW.c.consumeButton((0, cW.h)("inventory")), (0, LW.t)(aW(), "inventory", WW.hasFullInventory())), iW.wasPressed((0, cW.h)("pause")) && (ZW.c.consumeButton((0, cW.h)("pause")), (0, wW.e)() === PW.m.SOC … [truncated]
-               if ("shop" === (0, vW.b)()) return EW.l.iZ(gW.i), void(0, LW.s)(WW, PW.m.SHOP, !0);
-               (0, LW.x)(WW, iW, (0, eW.u)())
-             })(aW(), WW.hasLobbyTab()))
+           onClose: () => {
+             LC("cancel", {})
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L448-L473` → after: `L457-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L457-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L457-L463) · [Before (L448-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L448-L473)

```diff
-           Mi = (iW, OW) => {
-             const mW = WW.bodies();
-             ((iW, OW) => {
-               const mW = (0, cW.h)("attack"),
-                 EW = iW.wasPressed(mW);
-               EW && !mi.isLatched() && (HW = WW.targetsBlock()), mi.update(EW, iW.isHeld(mW), OW, "toggle" === (0, xW.m)().attackMode), mi.isLatched() && HW ? GW.update(WW.targetsBlock(), OW) && mi.unlatch() : GW.reset(), (0, XW.g)(mi.isLatched())
-             })(iW, OW), Ei.update(iW.wasPressed((0, cW.h)("use")), iW.isHeld((0, cW.h)("use")), OW, !1), wi.update(iW.isHeld((0, cW.h)("hotbarPrevious")), OW) && WW.scrollHotbar(-1), ti.update(iW.isHeld((0, cW.h)("hotbarNext")), OW) && WW.scrollHotbar(1), ((iW, OW, mW) => {
-               const EW = (0, cW.h)("perspective"),
-                 NW = (0, cW.h)("pickBlock"),
-                 PW = WW.pickBlockAllowed();
-               (0, BW.d)(PW && !xi && WW.targetsBlock());
-               const LW = () => {
-                 OW.pickBlock() && (xi = !0, (0, BW.d)(!1))
-               };
-               if (!PW || NW !== EW) return Zi.release(), iW.wasPressed(EW) && OW.swapCameraZoom(), void(PW && iW.wasPressed(NW) && LW());
-               const wW = Zi.update(iW.wasPressed(NW), iW.isHeld(NW), mW, IW());
- ... (10 more removed lines; see GitHub link above)
+           onChosenEdit: (CC, DC, lC, oC) => {
+             LC("save-to-profile", {
+               schematicId: CC,
+               name: DC,
+               description: lC,
+               includeLobbyCode: oC
+             })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L475-L596` → after: `L465-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L465-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L465-L490) · [Before (L475-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L475-L596)

```diff
-           Ki = ZW.c.register({
-             name: "gameplay",
-             isActive: () => {
-               const iW = Ni && "keyboardMouse" === mW.d.get("activeInputDevice") && !(0, lW.I)(),
-                 OW = (0, lW.l)() ? [oW.e] : [];
-               return ((0, lW.l)() || iW) && (0, jW.f)(OW) && WW.hasPlayer()
-             },
-             onFrame: WW => {
-               const iW = performance.now(),
-                 OW = (0, xW.m)(),
-                 mW = (0, DW.u)(WW, (0, DW.k)(OW, (0, cW.h)("pause"), (0, VW.d)().isSupported())),
-                 EW = (0, DW.g)(mW, OW.swapSticks);
-               return (0, lW.l)() ? (Li = !1, (0, jW.f)() ? (ci = !1, FW.update(EW.look, OW, mW.isHeld((0, cW.h)("use"))), Ui(mW, EW.move, iW), void Mi(mW, iW)) : (ci || (ci = !0, tW.lostToPadScreen(), bi()), void ki(mW, iW))) : (Li || (Ai(), Li = !0), void Ui(mW, EW.move, iW))
-             },
-             onDeactivate: WW => {
-               (0, lW.l)() && tW.lostToPadScreen(), bi(WW)
- ... (106 more removed lines; see GitHub link above)
+           onChosenNew: (CC, DC, lC) => {
+             LC("save-to-profile", {
+               schematicId: null,
+               name: CC,
+               description: DC,
+               includeLobbyCode: lC
+             })
+           }
+         });
+         else if ("Plugin|WorldBuilder|LoadSchematic" === CC) ! function(CC) {
+           let {
+             ownedSchematics: DC,
+             onChosenFile: lC,
+             onChosenPreset: oC,
+             onClose: aC
+           } = CC;
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L598-L782` → after: `L492-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L492-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L492-L506) · [Before (L598-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L598-L782)

```diff
-       },
-       PW = (WW, iW) => {
-         const OW = Math.max(0, Math.min(250, iW)) / 1e3;
-         return {
-           jH: WW.yawRadPerSec * OW,
-           UH: WW.pitchRadPerSec * OW
-         }
-       },
-       LW = (WW, iW) => iW ? {
-         move: WW.rightStick,
-         look: WW.leftStick
-       } : {
-         move: WW.leftStick,
-         look: WW.rightStick
-       },
-       cW = (WW, iW) => {
- ... (169 more removed lines; see GitHub link above)
+         }({
+           ownedSchematics: DC,
+           onChosenFile: async CC => {
+             const DC = oC.Yb.from(await CC.arrayBuffer()),
+               {
+                 gameNameWithVariation: AC,
+                 lobbyName: KC
+               } = (0, PC.e)();
+             await (0, BC.postBinaryWithMetricsCookiesAndCustomResponse)(`${lC}/schematic/upload-schematic`, aC.E["upload-schematic"].toBuffer({
+               gameNameWithVariation: AC,
+               lobbyName: KC,
+               schematic: DC
+             }), {
+               retries: 1
+             }, BC.HttpPayloadType.json)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L784-L795` → after: `L508-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L508-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L508-L511) · [Before (L784-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L784-L795)

```diff
-           onFrame: mW => {
-             var EW;
-             const xW = jW();
-             if (!xW) return;
-             if (null !== (0, ZW.c)([...tW.j, ...null !== (EW = xW.keptOpenBy) && void 0 !== EW ? EW : []])) return void xW.close();
-             const lW = xW.openButton(),
-               AW = (0, wW.g)(mW.frame, (0, cW.m)().swapSticks),
-               bW = UW(xW) ? AW.move : AW.look;
-             WW !== xW ? (WW = xW, iW = !kW(mW, lW) || Math.hypot(bW.x, bW.y) >= NW.A, OW = !1) : OW && (OW = !1, kW(mW, lW) && (iW = !1)), xW.aim(bW);
-             const sW = (0, PW.h)("menuConfirm"),
-               MW = (0, PW.h)("menuBack");
-             return mW.wasPressed(MW) ? (LW.c.consumeButton(MW), void xW.close()) : mW.wasPressed(sW) || mW.wasPressed(lW) ? (LW.c.consumeButton(sW), LW.c.consumeButton(lW), void xW.commit(!1)) : void(iW && kW(mW, lW) && (iW = !1, xW.commit(!0)))
+           onChosenPreset: CC => {
+             LC("load-from-profile", {
+               schematicId: CC
+             })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L797-L798` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L513-L514) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L797-L798)

```diff
-           onDeactivate: () => {
-             OW = null !== WW && jW() === WW, OW || (WW = null, iW = !1)
+           onClose: () => {
+             LC("cancel", {})
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L800` → after: `L516-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L516-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/256.js#L516-L540) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/256.js#L800)

```diff
-         })
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === CC)(0, AC.g)({
+           ownedSchematics: Array.isArray(DC) ? DC : DC.schematics,
+           currentWorldSchematicId: Array.isArray(DC) ? null : DC.currentWorldSchematicId,
+           onClose: () => {
+             LC("cancel", {})
+           }
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === CC) {
+           var vC;
+           const CC = null !== (vC = DC.schematic) && void 0 !== vC ? vC : DC;
+           (0, RC.k)({
+             schematic: CC,
+             inSourceWorld: CC.schematicId === DC.currentWorldSchematicId,
+             onClose: () => {
+               LC("cancel", {})
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [257];
+ export const ids = [61, 257];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   39661: (WW, iW, OW) => {
+   40668: (CC, DC, lC) => {
+     var oC = {
+       "./combat_1.png": 40672,
+       "./dungeon_crumbling_crypt.png": 40674,
+       "./dungeon_frozen_hollow.png": 40679,
+       "./dungeon_wildwood_grove.png": 40683,
+       "./dungeons.png": 40689,
+       "./farming_1.png": 40693,
+       "./fishing_1.png": 40698,
+       "./hub.png": 40706,
+       "./island.png": 40712,
+       "./mining_1.png": 40714,
+       "./mining_1_bridge.png": 40718,
+       "./mining_1_gallery.png": 40723,
+       "./mining_1_hollow.png": 40730,
+       "./mining_1_village.png": 40735
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L6` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L40-L41) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L6)

```diff
-       c: () => AW
+       b: () => aC,
+       e: () => PC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L8-L607` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L43-L47) · [Before (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L8-L607)

```diff
-     var mW = OW(182),
-       EW = OW(38824);
-     const NW = 1.2,
-       PW = {
-         poseRig: "golem",
-         physicsBodyDimensions: {
-           width: .5,
-           height: 2.5
-         },
-         hitBoxDimensions: {
-           width: 2.2,
-           height: 2.8
-         },
-         eyeHeight: 2.3,
-         rideHeight: 2.3,
-         FP: .5,
- ... (584 more removed lines; see GitHub link above)
+     const oC = new WeakMap;
+ 
+     function aC(CC, DC) {
+       return oC.set(CC, DC), CC
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L610` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L50-L51) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L610)

```diff
-       return lW[WW]
+       var DC;
+       return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L613` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L54) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L613)

```diff
-   38214: (WW, iW, OW) => {
+   40617: (CC, DC, lC) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L617-L733` → after: `L58-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L58-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L58-L65) · [Before (L617-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L617-L733)

```diff
-     const mW = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (101 more removed lines; see GitHub link above)
+     class oC {
+       constructor(CC, DC, lC) {
+         this.zb = CC, this.beforeOpen = DC, this.afterClose = lC, this.open = !1, this.uQ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.uQ && (this.open = !0, this.beforeOpen(this), this.emit())
+         }, this.close = () => {
+           this.closePanel(!1)
+         }, this.dismiss = () => {
+           this.closePanel(!0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L735-L744` → after: `L67-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L67-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L67-L118) · [Before (L735-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L735-L744)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+       }
+       isOpen() {
+         return this.open
+       }
+       showOrRefresh() {
+         this.open ? this.emit() : this.show()
+       }
+       closePanel(CC) {
+         this.open = !1, this.onClosed(), this.emit(), this.afterClose(CC)
+       }
+       onClosed() {}
+       dispose() {
+         this.open = !1, this.emit(), this.uQ = !0
+       }
+       isEnabled() {
+         return !0
+ ... (36 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L746-L773` → after: `L120-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L120-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L120-L131) · [Before (L746-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L746-L773)

```diff
-       },
-       "skyblock:forged:iron-iron-iron": {
-         name: "Old Faithful",
-         lore: "It has never let anyone down. It never will.",
-         damageMultiplier: 1.15,
-         cooldownMultiplier: .94,
-         ability: "warcry"
-       },
-       "skyblock:forged:iron-wood-wood": {
-         name: "Militia Blade",
-         lore: "Handed out at the outpost gate when the rift first opened.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "warcry"
-       },
-       "skyblock:forged:stone-stone-stone": {
- ... (12 more removed lines; see GitHub link above)
+       }
+       jc() {
+         const {
+           api: CC
+         } = this, DC = this.nextFacing;
+         CC.forEachEntity(this.visit);
+         for (const lC of this.facing) DC.has(lC) || CC.setFacingTolerance(lC, null);
+         this.facing.clear(), this.nextFacing = this.facing, this.facing = DC
+       }
+       dispose() {
+         for (const CC of this.facing) this.api.setFacingTolerance(CC, null);
+         this.facing.clear(), this.meshFacingCache.clear()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L777-L779` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L135-L137) · [Before (L777-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L777-L779)

```diff
-   38831: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
+   40606: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => sK
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L781-L859` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L139-L140) · [Before (L781-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L781-L859)

```diff
-     var mW = OW(352),
-       EW = OW.n(mW),
-       NW = OW(2012);
-     let PW;
-     var LW, cW, wW, tW, ZW, xW, lW, AW, bW;
-     const jW = [2, 0, 1, "c", "a", 9, 140, 5, "f", 122, 8, 255, "length", "b", 3, 61, "undefined", void 0, 225, "d", 119, 193, 63, 6, "fromCodePoint", 7, 12, "push", 131, 110, 91, 73, 8191, 88, 13, 14, 4, 236, 139, 160, !1, 79, !0, 84, 104, 115, 123, "e", 178, 248, 74, "g", 179,  … [truncated]
- 
-     function UW(...WW) {
-       return WW[jW[12]] = jW[2], typeof LW[WW[jW[1]]] === jW[16] ? LW[WW[jW[1]]] = function(...WW) {
-         for (HW(WW[jW[12]] = jW[2], WW[jW[4]] = '5R(_qs*mnEz@fa>7`Le:gDTdNYt^w!vV{puO&bkl#)1WAB6xy/ZQ[XP<IGo2+]?=cMrC3hF8"0,}$%KH94|Sj~;.JiU', WW[jW[0]] = "" + (WW[jW[1]] || ""), WW[jW[3]] = WW[jW[0]].length, WW[-jW[9]] = [], WW[jW[7]] = jW[1], WW[jW[8]] = jW[1], WW[-jW[6]] = -jW … [truncated]
-           if (WW[jW[5]] = WW[jW[4]].indexOf(WW[jW[0]][WW[-jW[2]]]), WW[jW[5]] !== -jW[2])
-             if (WW[-jW[6]] < jW[1]) WW[-jW[6]] = WW[jW[5]];
-             else {
-               HW(WW[-jW[6]] += WW[jW[5]] * jW[30], WW[jW[7]] |= WW[-jW[6]] << WW[jW[8]], WW[jW[8]] += (WW[-jW[6]] & jW[32]) > jW[33] ? jW[34] : jW[35]);
-               do {
-                 HW(WW[-jW[9]].push(WW[jW[7]] & jW[11]), WW[jW[7]] >>= jW[10], WW[jW[8]] -= jW[10])
- ... (63 more removed lines; see GitHub link above)
+     const oC = "island";
+     var aC = lC(40610);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L861-L878` → after: `L142-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L142-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L142-L184) · [Before (L861-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L861-L878)

```diff
-     function HW() {
-       HW = function() {}
-     }
-     PW = (...WW) => {
-       function iW(...WW) {
-         return WW[jW[12]] = jW[2], typeof LW[WW[jW[1]]] === jW[16] ? LW[WW[jW[1]]] = function(WW) {
-           var iW, OW, mW, EW, NW, PW, LW;
-           for (HW(iW = "" + (WW || ""), OW = iW.length, mW = [], EW = jW[1], NW = jW[1], PW = -jW[2]), LW = jW[1]; LW < OW; LW++) {
-             var cW = 'LnCVOidgrkotHcDJFMeUNpBjGSTlmQPEYAasIRfZWKhqXby"98^#)>x,]!;z1w/42}_~v$0+?(=3%[:75{|*<`6@u&.'.indexOf(iW[LW]);
-             if (cW !== -jW[2])
-               if (PW < jW[1]) PW = cW;
-               else {
-                 HW(PW += cW * jW[30], EW |= PW << NW, NW += (PW & jW[32]) > jW[33] ? jW[34] : jW[35]);
-                 do {
-                   HW(mW.push(EW & jW[11]), EW >>= jW[10], NW -= jW[10])
-                 } while (NW > jW[25]);
- ... (2 more removed lines; see GitHub link above)
+     function PC(CC, DC, lC) {
+       const PC = "local" === DC,
+         KC = CC.background,
+         LC = DC => KC ? (0, aC.d)(DC[0] - CC.mapOrigin[0], DC[2] - CC.mapOrigin[2], KC.bounds) : [50, 50],
+         vC = (CC.insideDungeon ? [] : CC.landmarks).map((CC => {
+           var DC, oC;
+           return {
+             id: CC.id,
+             name: lC(CC.visited && CC.nameKey ? null !== (DC = CC.mapLabelKey) && void 0 !== DC ? DC : CC.nameKey : "skyblockGame:mapUnknown"),
+             icon: CC.visited && null !== (oC = CC.icon) && void 0 !== oC ? oC : "unknown",
+             visited: CC.visited,
+             current: !1,
+             position: LC(CC.position),
+             travelKind: "landmark",
+             travelId: CC.id
+           }
+ ... (27 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L880-L889` → after: `L186-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L186-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L186-L265) · [Before (L880-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L880-L889)

```diff
-           return PW > -jW[2] && mW.push((EW | PW << NW) & jW[11]), kW(mW)
-         }(cW[WW[jW[1]]]) : LW[WW[jW[1]]]
-       }
-       WW[jW[12]] = jW[10], iW(99) in sW && function() {
-         function WW(WW) {
-           var iW, OW, mW, EW, NW, PW, LW, cW = '6u"<*`~FboI2jV35S{rv=URqT8XCD?fEABMQ/+n1[pN#OJWz;Lic|Pg,w^9G$Ya)y%Z&@hxt.:d4>7H]m!sK0(}lek_';
-           for (HW(iW = "" + (WW || ""), OW = iW.length, mW = [], EW = jW[1], NW = jW[1], PW = -jW[2]), LW = jW[1]; LW < OW; LW++) {
-             var wW = cW.indexOf(iW[LW]);
-             if (wW !== -jW[2])
-               if (PW < jW[1]) PW = wW;
+         })),
+         hC = PC ? vC : bC,
+         kC = hC.filter((CC => CC.visited)).length,
+         QC = KC ? (KC.bounds.mapMaxX - KC.bounds.mapMinX) / (KC.bounds.mapMaxZ - KC.bounds.mapMinZ) : 2,
+         rC = KC ? JSON.stringify([KC.bounds, CC.mapOrigin]) : "";
+       return {
+         local: PC,
+         points: hC,
+         portals: PC ? cC : [],
+         progress: hC.length ? lC("skyblockGame:mapDiscovered", {
+           current: String(kC),
+           total: String(hC.length)
+         }) : null,
+         percent: hC.length ? 100 * kC / hC.length : 0,
+         canTravel: [...hC, ...PC ? cC : []].some((CC => CC.visited && !CC.current)),
+         noLandmarks: PC && !CC.insideDungeon && 0 === vC.length,
+ ... (64 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L891-L895` → after: `L267-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L267-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L267-L275) · [Before (L891-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L891-L895)

```diff
-                 HW(PW += wW * jW[30], EW |= PW << NW, NW += (PW & jW[32]) > jW[33] ? jW[34] : jW[35]);
-                 do {
-                   HW(mW.push(EW & jW[11]), EW >>= jW[10], NW -= jW[10])
-                 } while (NW > jW[25]);
-                 PW = -jW[2]
+                 const lC = ++this.nextRequestId;
+                 this.pending = {
+                   requestId: lC,
+                   expiresAt: this.now() + 1e4
+                 }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
+                   kind: CC,
+                   id: DC,
+                   requestId: lC
+                 })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L901-L902` → after: `L330-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L330-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L330-L386) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L901-L902)

```diff
-         function iW(...iW) {
-           return iW[jW[12]] = jW[2], typeof LW[iW[jW[1]]] === jW[16] ? LW[iW[jW[1]]] = WW(cW[iW[jW[1]]]) : LW[iW[jW[1]]]
+     function kC(CC, DC) {
+       const lC = Math.abs(CC);
+       if (lC > hC || DC.trackHalfWidth <= 0) return null;
+       const oC = DC.trackHalfWidth,
+         aC = DC.screenHalfWidth / (DC.tanHalfFovX * Math.max(.5, Math.cos(DC.pitch))),
+         PC = Math.min(Math.atan(.6 * oC / aC), .75 * hC),
+         AC = aC * Math.tan(PC);
+       let KC;
+       if (lC <= PC) KC = aC * Math.tan(lC);
+       else {
+         const CC = hC - PC,
+           DC = Math.max(0, aC * CC / (Math.cos(PC) ** 2 * (oC - AC)) - 1),
+           LC = (lC - PC) / CC;
+         KC = AC + (oC - AC) * (1 + DC) * LC / (1 + DC * LC)
+       }
+       return 50 + Math.sign(CC) * KC * 50 / oC
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L904-L957` → after: `L388-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L388-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L388-L405) · [Before (L904-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L904-L957)

```diff
-         const OW = require("path"),
-           {
-             version: mW
-           } = require("../../package"),
-           {
-             version: EW
-           } = require("@redacted/enterprise-plugin/package"),
-           {
-             version: NW
-           } = require("@redacted/components/package"),
-           {
-             sdkVersion: PW
-           } = require("@redacted/enterprise-plugin");
-         require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), OW.resolve(__dirname, iW(100) + iW(101) + "js")
-       }();
-       const OW = WW[jW[1]][iW(jW[58])][iW(jW[79]) + iW(jW[44]) + iW(105)](WW[jW[2]]);
- ... (38 more removed lines; see GitHub link above)
+         return CC
+       }
+     }
+     class yC {
+       constructor(CC) {
+         this.map = CC, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
+       }
+       getPoints() {
+         const CC = this.map.getSnapshot().map;
+         return !CC || CC.insideDungeon ? [] : CC.portals.map((CC => {
+           var DC;
+           return {
+             id: "portal:" + CC.id,
+             kind: "portal",
+             position: CC.position,
+             nameKey: null !== (DC = CC.nameKey) && void 0 !== DC ? DC : "skyblockGame:compassUnvisitedZone",
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L960-L961` → after: `L439-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L439-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L439-L480) · [Before (L960-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L960-L961)

```diff
-           function oW(...WW) {
-             return WW[jW[12]] = jW[2], typeof LW[WW[jW[1]]] === jW[16] ? LW[WW[jW[1]]] = uW(cW[WW[jW[1]]]) : LW[WW[jW[1]]]
+     function EC(CC, DC) {
+       var lC;
+       return (null === (lC = RC) || void 0 === lC ? void 0 : lC.locale) !== DC && (RC = {
+         locale: DC,
+         near: new Intl.NumberFormat(DC, {
+           minimumFractionDigits: 1,
+           maximumFractionDigits: 1
+         }),
+         far: new Intl.NumberFormat(DC, {
+           minimumFractionDigits: 0,
+           maximumFractionDigits: 0
+         })
+       }), (CC < 10 ? RC.near : RC.far).format(CC)
+     }
+     class xC {
+       constructor() {
+ ... (26 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L963-L982` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L482-L486) · [Before (L963-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L963-L982)

```diff
-           EW()[oW(138)](MW, MW, SW, nW)
-         }
-         HW(WW[jW[77]] = (jW[1], NW.v)(WW[jW[77]], 1, Math[bW(jW[80])](jW[2], Math[bW(jW[38])](jW[1], -TW, jW[2] - UW / WW[jW[7]]))), EW()[bW(jW[6])](MW, MW, YW))
-       }
-       const tW = yW;
-       if (HW(EW()[iW(141)](tW, MW, JW), tW[jW[2]] = jW[1], WW[jW[3]] = EW()[iW(142)](tW)), !wW) {
-         function dW(...WW) {
-           function OW(...WW) {
-             return WW[jW[12]] = jW[2], typeof LW[WW[jW[1]]] === jW[16] ? LW[WW[jW[1]]] = function(...WW) {
-               for (HW(WW[jW[12]] = jW[2], WW[jW[4]] = ';qOUtWhkdC,K~0/f_XuTe?|[)Jv@3N*Ra<V8pYmo=>r15#gbzQBHlxPwF4{!9D(EA&"^Gi.M:26}sc$y7]+`ISLZjn%', WW[jW[81]] = "" + (WW[jW[1]] || ""), WW[jW[3]] = WW[jW[81]].length, WW[jW[83]] = [], WW[jW[47]] = jW[1], WW[jW[8]] = jW[1], WW[jW[5 … [truncated]
-                 if (WW[-jW[73]] = WW[jW[4]].indexOf(WW[jW[81]][WW[-jW[82]]]), WW[-jW[73]] !== -jW[2])
-                   if (WW[jW[51]] < jW[1]) WW[jW[51]] = WW[-jW[73]];
-                   else {
-                     HW(WW[jW[51]] += WW[-jW[73]] * jW[30], WW[jW[47]] |= WW[jW[51]] << WW[jW[8]], WW[jW[8]] += (WW[jW[51]] & jW[32]) > jW[33] ? jW[34] : jW[35]);
-                     do {
-                       HW(WW[jW[83]].push(WW[jW[47]] & jW[11]), WW[jW[47]] >>= jW[10], WW[jW[8]] -= jW[10])
- ... (4 more removed lines; see GitHub link above)
+         }
+         const oC = [];
+         for (const {
+             point: aC,
+             provider: PC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L984-L1026` → after: `L488-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L488-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L488-L493) · [Before (L984-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L984-L1026)

```diff
-           WW[jW[12]] = jW[1], HW(WW[jW[84]] = iW(144) + iW(145) + OW(146), WW[jW[2]] = OW(147) + OW(148) + OW(149) + OW(150) + "?", WW[jW[19]] = OW(151) + OW(152) + OW(153) + OW(154), WW[jW[84]].match(WW[jW[2]] + WW[jW[19]]))
-         }
-         iW(143) in sW && dW(), WW[jW[3]] *= WW[jW[77]]
-       }
-       const ZW = WW[jW[23]][iW(155) + iW(156) + iW(157)],
-         xW = ZW ? Math[iW(158)](ZW, WW[jW[3]]) : WW[jW[3]];
-       EW()[iW(jW[84]) + iW(jW[39])](tW, tW);
-       const lW = WW[jW[25]] !== jW[59] && WW[jW[25]] !== void jW[1] ? WW[jW[25]] : WW[jW[23]][iW(161) + iW(162) + iW(jW[82]) + iW(jW[88])];
-       if (xW > jW[1]) {
-         function eW(...WW) {
-           for (HW(WW[jW[12]] = jW[2], WW[jW[4]] = ':%[2~39NF(pfX{5+AOdP=8J|x`kU6thunajgI,v"ZD>bBr_lC7y1Q?0EeHm]*Ts!}&K4YRLwcW$#iMV;zG/)@^So.<q', WW[jW[13]] = "" + (WW[jW[1]] || ""), WW[jW[3]] = WW[jW[13]].length, WW[jW[19]] = [], WW[jW[47]] = jW[1], WW[jW[23]] = jW[1], WW[jW[51]] … [truncated]
-             if (WW[jW[57]] = WW[jW[4]].indexOf(WW[jW[13]][WW[jW[85]]]), WW[jW[57]] !== -jW[2])
-               if (WW[jW[51]] < jW[1]) WW[jW[51]] = WW[jW[57]];
-               else {
-                 HW(WW[jW[51]] += WW[jW[57]] * jW[30], WW[jW[47]] |= WW[jW[51]] << WW[jW[23]], WW[jW[23]] += (WW[jW[51]] & jW[32]) > jW[33] ? jW[34] : jW[35]);
-                 do {
- ... (27 more removed lines; see GitHub link above)
+           of this.candidates) {
+           if (!PC.enabled) continue;
+           const lC = PC.ZE ? PC.ZE(aC) : aC.position;
+           if (lC) {
+             const PC = XC(aC, CC, DC, lC);
+             Math.abs(PC.offset) <= hC && oC.push(PC)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1029-L1030` → after: `L554-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L554-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L554-L589) · [Before (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L1029-L1030)

```diff
-           function fW(...WW) {
-             return WW[jW[12]] = jW[2], typeof LW[WW[jW[1]]] === jW[16] ? LW[WW[jW[1]]] = pW(cW[WW[jW[1]]]) : LW[WW[jW[1]]]
+     function UC(CC) {
+       let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       const lC = Math.max(0, Math.floor(CC)),
+         oC = Math.floor(lC % 1e3 / 100),
+         aC = Math.floor(lC / 1e3),
+         PC = aC % 60,
+         AC = Math.floor(aC / 60),
+         KC = AC % 60,
+         LC = Math.floor(AC / 60),
+         vC = CC => CC < 10 ? `0${CC}` : String(CC),
+         bC = DC ? `.${oC}` : "";
+       return LC > 0 ? `${LC}:${vC(KC)}:${vC(PC)}${bC}` : `${KC}:${vC(PC)}${bC}`
+     }
+     const TC = "devquests",
+       dC = "none",
+       MC = {
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1032-L1046` → after: `L591-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L591-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L591-L603) · [Before (L1032-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L1032-L1046)

```diff
-           DW *= WW[jW[0]][fW(170) + fW(jW[89])]
-         }
-         let VW = WW[jW[0]][vW(172) + vW(173) + "ss"] * xW;
-         if (xW < .3) {
-           function CW(...WW) {
-             for (HW(WW[jW[12]] = jW[2], WW[jW[4]] = ';IEWPRFDblVCX5QwqUB6m$>j+x7KYohTzg%@8!#GsLkv~JO92/_,dZec)[SnM3uy<:r"=]H&A}N|4tf{*p(`1.i0?a^', WW[-jW[88]] = "" + (WW[jW[1]] || ""), WW[jW[14]] = WW[-jW[88]].length, WW[jW[19]] = [], WW[jW[7]] = jW[1], WW[jW[8]] = jW[1], WW[-jW[ … [truncated]
-               if (WW[jW[5]] = WW[jW[4]].indexOf(WW[-jW[88]][WW[jW[10]]]), WW[jW[5]] !== -jW[2])
-                 if (WW[-jW[89]] < jW[1]) WW[-jW[89]] = WW[jW[5]];
-                 else {
-                   HW(WW[-jW[89]] += WW[jW[5]] * jW[30], WW[jW[7]] |= WW[-jW[89]] << WW[jW[8]], WW[jW[8]] += (WW[-jW[89]] & jW[32]) > jW[33] ? jW[34] : jW[35]);
-                   do {
-                     HW(WW[jW[19]].push(WW[jW[7]] & jW[11]), WW[jW[7]] >>= jW[10], WW[jW[8]] -= jW[10])
-                   } while (WW[jW[8]] > jW[25]);
-                   WW[-jW[89]] = -jW[2]
-                 } return WW[-jW[89]] > -jW[2] && WW[jW[19]].push((WW[jW[7]] | WW[-jW[89]] << WW[jW[8]]) & jW[11]), kW(WW[jW[19]])
+         },
+         combat_1: {
+           tower_roof: {
+             min: [202, 69, 151],
+             max: [203, 71, 151],
+             unlockedBlock: "Red Portal",
+             lockedBlock: "Grey Portal"
+           },
+           tower_exit: {
+             min: [202, 80, 133],
+             max: [203, 82, 133],
+             unlockedBlock: "Red Portal",
+             lockedBlock: "Grey Portal"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1049-L1051` → after: `L632-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L632-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L632-L674) · [Before (L1049-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L1049-L1051)

```diff
-           function XW(...WW) {
-             return WW[jW[12]] = jW[2], typeof LW[WW[jW[1]]] === jW[16] ? LW[WW[jW[1]]] = CW(cW[WW[jW[1]]]) : LW[WW[jW[1]]]
-           }
+     function OC(CC, DC) {
+       const lC = Math.floor(5 * CC / (2 * DC + 1));
+       return Math.min(4, Math.max(0, lC))
+     }
+     var VC = lC(1370);
+     var HC = lC(38422);
+     var WC = lC(3597),
+       mC = lC(29),
+       fC = lC(10265);
+     const GC = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
+       gC = 1e3;
+ 
+     function zC(CC) {
+       return Math.max(0, CC)
+     }
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1053-L1058` → after: `L676-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L676-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L676-L700) · [Before (L1053-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L1053-L1058)

```diff
-           function BW(...WW) {
-             function iW() {}
-             WW[jW[12]] = jW[1], HW(WW[-jW[21]] = function(...WW) {
-               for (HW(WW[jW[12]] = jW[0], WW[jW[0]] = jW[1], WW[jW[92]] = jW[1], WW[-jW[90]] = new iW(jW[1]), WW[-jW[93]] = WW[-jW[90]], WW[jW[91]] = WW[jW[1]], WW[jW[25]] = WW[jW[2]]); WW[jW[91]] !== jW[59] || WW[jW[25]] !== jW[59];) HW(WW[jW[92]] = (WW[jW[91]] ? WW[jW[91]].val  … [truncated]
-               return WW[jW[0]] && (WW[-jW[93]].next = new iW(WW[jW[0]])), WW[-jW[90]].next
-             }, console.log(WW[-jW[21]]))
+     function aD(CC, DC) {
+       switch (CC) {
+         case "foraging":
+           return {
+             translationKey: "skyblockGame:foragingBenefit", percent: oD(100 * (NC(DC) - 1))
+           };
+         case "combat":
+           return {
+             translationKey: "skyblockGame:combatBenefit", percent: oD(100 * (YC(DC) - 1))
+           };
+         case "mining":
+           return {
+             translationKey: "skyblockGame:miningBenefit", percent: oD(100 * (pC(DC) - 1))
+           };
+         case "farming":
+           return {
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1066-L1075` → after: `L704-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L704-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L704-L859) · [Before (L1066-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L1066-L1075)

```diff
-   },
-   38824: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => cW,
-       e: () => LW
-     });
-     var mW = OW(38831),
-       EW = OW(2012);
-     const NW = 2,
-       PW = 1,
+ 
+     function PD(CC) {
+       return "farming" === CC ? 200 : 100
+     }
+ 
+     function AD(CC, DC) {
+       if (!Number.isSafeInteger(CC) || CC < 0) throw new Error("Skill XP must be a non-negative safe integer");
+       const lC = PD(DC),
+         oC = CC => function(CC, DC) {
+           return PD(CC) * DC * (DC + 1) / 2
+         }(DC, CC);
+       let aC = Math.min(gC, Math.floor((Math.sqrt(8 * CC / lC + 1) - 1) / 2));
+       return aC < gC && oC(aC + 1) <= CC ? aC++ : oC(aC) > CC && aC--, {
+         totalXp: CC,
+         level: aC,
+         xpIntoLevel: CC - oC(aC),
+ ... (140 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1077-L1113` → after: `L861-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L861-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L861-L866) · [Before (L1077-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L1077-L1113)

```diff
-         FP: 1,
-         fluidDrag: -1,
-         fluidDragHorizontal: -1,
-         fluidDragVertical: -1,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.8,
-         canRun: !0,
-         jumpMultiplier: 1,
-         upwardImpulseOnUse: 0,
-         canAutoStep: !0,
-         canAutoStepByBlock: {},
-         riderOffset: [0, 0, 0],
-         pose: "standing",
-         effect: null,
-         standingFriction: 5,
- ... (21 more removed lines; see GitHub link above)
+         foraging: [80, 220, 100],
+         combat: [240, 70, 70],
+         mining: [60, 220, 240],
+         farming: [245, 220, 60],
+         fishing: [70, 120, 245],
+         exploration: [255, 180, 70]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1116-L1126` → after: `L869-L10302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L869-L10302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/257.js#L869-L10302) · [Before (L1116-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/257.js#L1116-L1126)

```diff
-     function cW(WW, iW, OW, LW, cW, wW, tW) {
-       if (cW.speed) return (0, mW.c)(iW, OW, LW, cW, wW, tW, WW), void(cW.ticksToReachMaxIdleFriction = NW);
-       const ZW = LW.isOnGround(),
-         xW = iW.bloxd.getSyncedClientOptions(iW.bloxd.getPlayerReader(OW)),
-         lW = null === xW ? iW.bloxd.getClientPredictedOption(OW, "groundFrictionScale") : xW.groundFrictionScale,
-         AW = null === xW ? iW.bloxd.getClientPredictedOption(OW, "airFrictionScale") : xW.airFrictionScale,
-         bW = ZW ? lW : AW,
-         jW = Math.max(PW, bW),
-         UW = cW.ticksToReachMaxIdleFriction / NW,
-         kW = (0, EW.v)(jW, bW, UW);
-       wW.friction = WW.standingFriction * ((null === xW ? iW.bloxd.getClientPredictedOption(OW, "airMomentumConservation") : xW.airMomentumConservation) ? kW : bW), cW.ticksToReachMaxIdleFriction > 0 && cW.ticksToReachMaxIdleFriction--
+     function XD(CC) {
+       return `rgb(${iD[CC].join(", ")})`
+     }
+ 
+     function RD(CC, DC, lC) {
+       if (!lC) return CC(DC);
+       const oC = {};
+       for (const [aC, PC] of Object.entries(lC)) oC[aC] = "string" === typeof PC ? PC : CC(PC.translationKey);
+       return CC(DC, oC)
+     }
+     class ED {
+       constructor(CC, DC) {
+         this.now = CC, this.getJournal = DC, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.eK = !1, this.onShown = () => {}
+       }
+       enqueue(CC) {
+         const DC = xD(CC);
+ ... (9418 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/258.js#L4)

```diff
-   41327: (WW, iW, OW) => {
+   38424: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/258.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/258.js#L6-L10)

```diff
-       getBlockFaces: () => xW,
-       getIngameIconUrl: () => bW,
-       getItemIconUrl: () => AW,
-       getItemTextureUrl: () => lW,
-       getParticleTextureUrl: () => jW
+       default: () => uC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L12-L30` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/258.js#L8-L29) · [Before (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/258.js#L12-L30)

```diff
-     var mW = OW(5174),
-       EW = OW(38195),
-       NW = OW(10484),
-       PW = OW(4344);
-     const LW = new Set,
-       cW = new Set;
-     let wW = null;
- 
-     function tW(WW) {
-       LW.has(WW) || (LW.add(WW), cW.add(WW), wW ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${cW.size} names`, [...cW]), cW.clear(), wW = null
-       }), 1e3))
-     }
- 
-     function ZW(WW, iW) {
-       try {
- ... (3 more removed lines; see GitHub link above)
+     var oC = lC(1214),
+       aC = lC.n(oC),
+       PC = lC(1767),
+       AC = lC(1208),
+       KC = lC(907),
+       LC = lC(1312),
+       vC = lC(1700),
+       bC = lC(1763),
+       cC = lC(5114),
+       hC = lC(1581),
+       kC = lC(5018),
+       QC = lC(3828),
+       rC = lC(1431);
+     const yC = 2;
+ 
+     function iC(CC) {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L35-L37` → after: `L34-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L34-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/258.js#L34-L61) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/258.js#L35-L37)

```diff
-       var iW, OW;
-       const NW = EW.n[WW];
-       if (!NW || NW.itemTexture || !NW.textureInfo) return null;
+       let {
+         game: DC,
+         disabled: lC,
+         showPlaceholder: oC
+       } = CC;
+       return null !== DC ? (0, rC.jsx)(kC.i, {
+         source: iC(DC),
+         gameWidth: "100%",
+         useLongRatio: !0,
+         disabled: lC,
+         entrySource: "customGamePlace"
+       }) : oC ? (0, rC.jsx)(kC.e, {
+         gameWidth: "100%",
+         useLongRatio: !0
+       }) : null
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L39-L52` → after: `L63-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L63-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/258.js#L63-L161) · [Before (L39-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/258.js#L39-L52)

```diff
-         textureInfo: LW,
-         texturePerSide: cW
-       } = NW, wW = WW => {
-         return "string" === typeof(iW = cW && Array.isArray(LW) ? LW[cW[WW]] : LW) ? ZW(iW, PW.g.BLOCK) : iW && "object" === typeof iW && "animTextures" in iW ? ZW((0, mW.l)(iW), PW.g.BLOCK) : null;
-         var iW
-       }, tW = wW(2);
-       return tW ? {
-         top: tW,
-         left: null !== (iW = wW(4)) && void 0 !== iW ? iW : tW,
-         right: null !== (OW = wW(0)) && void 0 !== OW ? OW : tW
-       } : null
-     }
- 
-     function lW(WW) {
+         followsLeader: vC
+       } = (0, QC.e)(), cC = null !== (DC = null === KC || void 0 === KC ? void 0 : KC.slice(0, AC)) && void 0 !== DC ? DC : [], kC = {
+         "--custom-game-place-tint": aC
+       }, iC = PC.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", RC = PC.bigTiles ? 1 : yC;
+       return (0, rC.jsxs)("div", {
+         className: "CustomGamePlacePanel AnimFadeIn",
+         style: kC,
+         children: [(0, rC.jsx)("h2", {
+           className: "CustomGamePlacePanelHeading",
+           children: (0, rC.jsxs)(bC.LinkPreserveSearch, {
+             to: `/custom-games/${encodeURIComponent(lC)}`,
+             className: "CustomGamePlacePanelTitle SmallTextBold",
+             children: [(0, rC.jsx)("span", {
+               children: oC
+             }), (0, rC.jsx)(hC.b, {
+               name: "arrow-up"
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L54-L236` → after: `L163-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L163-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/258.js#L163-L214) · [Before (L54-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/258.js#L54-L236)

```diff
-       const OW = EW.n[WW];
-       return ZW(null !== (iW = null === OW || void 0 === OW ? void 0 : OW.itemTexture) && void 0 !== iW ? iW : "string" === typeof(null === OW || void 0 === OW ? void 0 : OW.textureInfo) ? OW.textureInfo : WW, PW.g.ITEM)
-     }
- 
-     function AW(WW) {
-       var iW, OW;
-       return EW.n[WW] ? null !== (iW = null === (OW = xW(WW)) || void 0 === OW ? void 0 : OW.top) && void 0 !== iW ? iW : lW(WW) : null
-     }
- 
-     function bW(WW) {
-       return ZW(WW, PW.g.ICON)
-     }
- 
-     function jW(WW) {
-       try {
-         return OW(4478)(`./${WW}.png`)
- ... (167 more removed lines; see GitHub link above)
+       const {
+         t: DC
+       } = (0, LC.E)(), lC = (0, PC.z)(), oC = (0, wC.g)(), hC = (0, cC.d)({
+         refresh: !0
+       }), kC = lC.customGamePlace;
+       if (!(0, AC.o)(kC)) return (0, rC.jsx)(bC.NavigatePreserveSearch, {
+         to: "/"
+       });
+       const QC = KC.d[kC],
+         yC = AC.c[kC],
+         iC = null !== (CC = null === hC || void 0 === hC ? void 0 : hC[kC]) && void 0 !== CC ? CC : null,
+         XC = nC[kC],
+         EC = yC.map(((CC, lC) => {
+           var oC;
+           return {
+             id: CC.id,
+ ... (36 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L2)

```diff
- export const ids = [259];
+ export const ids = [259, 615];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L8)

```diff
-   38249: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => NW,
-       h: () => mW,
-       i: () => EW
+   54153: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       CharacterCustomisationUI: () => rD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L10-L17` → after: `L8-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L8-L50) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L10-L17)

```diff
-     const mW = 1 / 2.2,
-       EW = 2.2;
-     Math.sqrt(5);
-     let NW = .001
-   },
-   38285: (WW, iW, OW) => {
-     function mW(WW) {
-       return parseInt(WW.toString().replace(/\W/g, ""))
+     var oC = lC(81),
+       aC = lC(3192),
+       PC = lC(5003),
+       AC = lC(4982),
+       KC = lC(1228),
+       LC = lC(1237),
+       vC = lC(1214),
+       bC = lC.n(vC),
+       cC = lC(1370),
+       hC = lC(682),
+       kC = lC(673),
+       QC = lC(1312),
+       rC = lC(3271),
+       yC = lC(1811),
+       iC = lC(3766),
+       XC = lC(38768),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L19-L22` → after: `L52-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L52-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L52-L116) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L19-L22)

```diff
- 
-     function EW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(WW - iW) <= OW
+     class UC extends SC.b {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ZC;
+         super("saved outfits", (async DC => {
+           const lC = CC.isFor(DC.whamm),
+             oC = new Map(CC.slots),
+             aC = await BC.e.getSavedOutfits(DC);
+           return lC ? CC.overlay(aC, oC) : aC
+         })), this.unsaved = CC, this.started = !1, this.sending = !1
+       }
+       ensureLoaded() {
+         if (this.started) {
+           if (!this.getState().failed) return
+         } else this.started = !0, this.watchAccount();
+         this.refresh()
+       }
+ ... (49 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L25-L28` → after: `L137-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L137-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L137-L151) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L25-L28)

```diff
-     function NW(WW, iW, OW) {
-       let mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return WW < iW - mW || WW > OW + mW
-     }
+     function GC(CC) {
+       let {
+         wornOutfit: DC,
+         onApply: lC,
+         onOverwrite: aC,
+         onDelete: PC
+       } = CC;
+       const {
+         t: AC
+       } = (0, QC.E)(), {
+         accountId: LC,
+         data: vC
+       } = (0, SC.g)(TC, !1), {
+         userContext: cC
+       } = (0, KC.b)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L30-L31` → after: `L153-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L153-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L153-L235) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L30-L31)

```diff
-     function PW(WW, iW) {
-       return WW === iW ? WW : Math.random() * (iW - WW) + WW
+       function hC(CC) {
+         var lC;
+         return (0, XC.d)(null !== (lC = TC.getState().data) && void 0 !== lC ? lC : [], DC, CC) ? (sC.k.showMessage({
+           translationKey: "homePage:outfitAlreadySaved"
+         }), !1) : (TC.save(CC, DC), !0)
+       }
+       return (0, oC.useEffect)((() => {
+         TC.ensureLoaded()
+       }), []), null === vC || LC !== cC.whamm ? null : (0, fC.jsxs)("div", {
+         className: "CosmeticPackGroup SavedOutfits",
+         children: [(0, fC.jsx)("div", {
+           className: "CosmeticPackGroupLabel",
+           children: (0, fC.jsx)("span", {
+             className: "CosmeticPackGroupLabelName",
+             children: AC("homePage:myOutfits")
+           })
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L34-L35` → after: `L240-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L240-L245) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L34-L35)

```diff
-     function LW(WW, iW, OW) {
-       return WW + (iW - WW) * OW
+     function YC() {
+       (0, wC.l)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L38-L40` → after: `L248-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L248-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L248-L321) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L38-L40)

```diff
-     function cW(WW, iW, OW) {
-       let mW = jW(iW - WW, 360);
-       return mW > 180 && (mW -= 360), WW + mW * xW(OW)
+     function NC(CC) {
+       let {
+         BD: DC,
+         sD: lC,
+         missingRanks: oC,
+         playerRanks: aC,
+         canBuy: PC,
+         closePopup: AC
+       } = CC;
+       const {
+         t: KC
+       } = (0, QC.E)(), LC = (0, uC.r)(Date.now()), vC = kC.q.find((CC => aC.includes(CC.rank))), bC = KC((void 0 === vC ? LC : (0, uC.j)(vC.id)).nameKey), {
+         title: cC,
+         subtitle: rC,
+         textOpts: yC,
+         soldRankUnlocks: iC
+ ... (58 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L44-L56` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L326) · [Before (L44-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L44-L56)

```diff
-       let mW;
-       return mW = WW != iW ? xW((OW - WW) / (iW - WW)) : 0, mW
-     }
- 
-     function tW(WW, iW, OW, mW, EW) {
-       const NW = EW * EW,
-         PW = EW * NW;
-       return WW * (2 * PW - 3 * NW + 1) + OW * (-2 * PW + 3 * NW) + iW * (PW - 2 * NW + EW) + mW * (PW - NW)
-     }
- 
-     function ZW(WW, iW, OW, mW, EW) {
-       const NW = EW * EW;
-       return 6 * (NW - EW) * WW + (3 * NW - 4 * EW + 1) * iW + 6 * (-NW + EW) * OW + (3 * NW - 2 * EW) * mW
+       return !(0, IC.v)(CC, DC) && !(0, IC.G)(CC, DC, lC)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L59-L62` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L329-L330) · [Before (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L59-L62)

```diff
-     function xW(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return Math.min(OW, Math.max(iW, WW))
+     function DD(CC, DC) {
+       return !(0, IC.C)(CC, DC)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L66` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L334) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L66)

```diff
-       return WW -= 2 * Math.PI * Math.floor((WW + Math.PI) / (2 * Math.PI))
+       return MC.l.find((DC => (0, MC.g)(DC) === CC))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L69-L71` → after: `L337-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L337-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L337-L341) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L69-L71)

```diff
-     function AW(WW) {
-       const iW = WW.toString(16);
-       return WW <= 15 ? ("0" + iW).toUpperCase() : iW.toUpperCase()
+     function oD(CC, DC, lC) {
+       var oC;
+       if (!CD(CC, DC, lC)) return null;
+       const aC = (0, rC.k)(CC, DC).cosmeticPack;
+       return MC.t.includes(aC) ? aC : null !== (oC = (0, IC.f)(CC, DC).find((CC => MC.t.includes(CC)))) && void 0 !== oC ? oC : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L74-L83` → after: `L344-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L344-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L344-L374) · [Before (L74-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L74-L83)

```diff
-     function bW(WW) {
-       if (Math.log2) return Math.floor(Math.log2(WW));
-       if (WW < 0) return NaN;
-       if (0 === WW) return -1 / 0;
-       let iW = 0;
-       if (WW < 1) {
-         for (; WW < 1;) iW++, WW *= 2;
-         iW = -iW
-       } else if (WW > 1)
-         for (; WW > 1;) iW++, WW = Math.floor(WW / 2);
+     function aD(CC, DC, lC) {
+       const oC = function(CC, DC) {
+           for (const [oC, aC] of Object.entries(yC.d)) {
+             var lC;
+             if (!(0, XC.g)(aC.cosmetics, CC) || !DD(aC.cosmetics, DC)) continue;
+             const PC = null !== (lC = lD(oC)) && void 0 !== lC ? lC : aC.cosmeticPack;
+             if (Object.entries(aC.cosmetics).every((CC => {
+                 let [lC, oC] = CC;
+                 return !CD(lC, oC, DC) || (0, IC.e)(PC, lC, oC)
+               })) && MC.t.includes(PC)) return PC
+           }
+           return null
+         }(DC, lC),
+         aC = null === oC ? [] : [{
+           kind: "characters",
+           pack: oC
+ ... (15 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L87-L92` → after: `L396-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L396-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L396-L422) · [Before (L87-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L87-L92)

```diff
-     function jW(WW, iW) {
-       return WW - Math.floor(WW / iW) * iW
-     }
- 
-     function UW(WW, iW, OW) {
-       return (WW - iW) / (OW - iW)
+     function KD(CC) {
+       let {
+         gets: DC
+       } = CC;
+       const {
+         t: lC
+       } = (0, QC.E)();
+       return (0, fC.jsx)("div", {
+         className: "CharCustomisationGetTriedOn",
+         children: DC.map((CC => {
+           let {
+             kind: DC,
+             pack: oC
+           } = CC;
+           return (0, fC.jsxs)(nC.k, {
+             className: "CharCustomisationGetPiece",
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L96` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L428) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L96)

```diff
-       return WW * (OW - iW) + iW
+       return null !== CC && !(0, LD.f)(vD.d, DC, lC, CC.collected, CC.ownedPacks)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L99-L101` → after: `L431-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L431-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L431-L438) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L99-L101)

```diff
-     function sW(WW, iW) {
-       let OW = jW(iW - WW, 360);
-       return OW > 180 && (OW -= 360), OW
+     function cD(CC) {
+       let {
+         locked: DC,
+         children: lC
+       } = CC;
+       return DC ? (0, fC.jsx)(hD, {
+         children: lC
+       }) : lC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L104-L106` → after: `L441-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L441-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L441-L456) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L104-L106)

```diff
-     function MW(WW, iW) {
-       const OW = jW(WW, 2 * iW);
-       return iW - Math.abs(OW - iW)
+     function hD(CC) {
+       var DC;
+       let {
+         children: lC
+       } = CC;
+       const {
+         t: oC
+       } = (0, QC.E)(), {
+         userContext: aC
+       } = (0, KC.b)(), PC = null !== (DC = aC.dailyDrop) && void 0 !== DC && DC.hidden ? oC("dailyDrop:lockedFromHidden") : oC("dailyDrop:lockedFrom");
+       return (0, fC.jsx)(HC.f, {
+         tooltipInner: (0, fC.jsx)(fC.Fragment, {
+           children: PC
+         }),
+         children: lC
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L109-L111` → after: `L459-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L459-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L459-L490) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L109-L111)

```diff
-     function KW(WW, iW, OW) {
-       let mW = xW(OW);
-       return mW = -2 * mW * mW * mW + 3 * mW * mW, iW * mW + WW * (1 - mW)
+     function kD(CC) {
+       let {
+         pack: DC,
+         ownedPacks: lC,
+         showStoreLink: oC = !1,
+         children: aC
+       } = CC;
+       const {
+         t: PC
+       } = (0, QC.E)(), AC = MC.e[DC].purchasable && !lC.includes(DC) && MC.t.includes(DC), KC = eC.p[DC];
+       return (0, fC.jsxs)("div", {
+         className: bC()("CosmeticPackGroup", {
+           CosmeticPackGroupLocked: AC
+         }),
+         children: [KC && (0, fC.jsx)(KC, {}), (0, fC.jsxs)("div", {
+           className: "CosmeticPackGroupLabel",
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L114-L116` → after: `L493-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L493-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L493-L601) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L114-L116)

```diff
-     function SW(WW, iW, OW) {
-       let mW;
-       return mW = Math.abs(iW - WW) <= OW ? iW : WW + Math.sign(iW - WW) * OW, mW
+     function QD(CC) {
+       let {
+         equippedEmoteIds: DC,
+         ownedPacks: lC,
+         canBuy: oC,
+         onUpdateLoadout: aC,
+         onEmoteSelected: PC,
+         onEquipPreviewSkin: AC
+       } = CC;
+       const {
+         t: KC
+       } = (0, QC.E)(), LC = new Set(DC), vC = new Map, hC = Object.keys(rC.f.emote).sort(((CC, DC) => {
+         var lC, oC, aC, PC;
+         return (null !== (lC = null === (oC = (0, rC.k)("emote", CC)) || void 0 === oC ? void 0 : oC.clientIdx) && void 0 !== lC ? lC : 0) - (null !== (aC = null === (PC = (0, rC.k)("emote", DC)) || void 0 === PC ? void 0 : PC.clientIdx) && void 0 !== aC ? aC : 0)
+       })).filter((CC => {
+         const DC = (0, rC.n)("emote", CC),
+ ... (93 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L119-L123` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L631-L637) · [Before (L119-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L119-L123)

```diff
-     function YW(WW, iW, OW) {
-       const mW = sW(WW, iW);
-       let EW;
-       return EW = -OW < mW && mW < OW ? iW : SW(WW, iW = WW + mW, OW), EW
-     }
+       function XD() {
+         null !== yD.current && (clearTimeout(yD.current), yD.current = null);
+         const CC = iD.current;
+         null !== CC && (iD.current = null, (0, pC.e)(SC, [
+           ["emote", CC]
+         ]))
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L125-L127` → after: `L639-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L639-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L639-L656) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L125-L127)

```diff
-     function yW(WW, iW, OW) {
-       return (WW - iW) / (OW - iW)
-     }
+       function RD(CC, DC, lC) {
+         var oC, aC, PC;
+         LD.current = {
+           ...LD.current,
+           [CC]: DC
+         }, sC(), lC && ((0, pC.e)(SC, [
+           [CC, DC]
+         ]), oD(null));
+         const AC = (0, rC.k)(CC, DC);
+         if (null !== AC && void 0 !== AC && AC.colourGroup && null !== (oC = MC.e[AC.cosmeticPack].colourGroups) && void 0 !== oC && null !== (aC = oC[AC.colourGroup]) && void 0 !== aC && aC.showSwatchSelector) {
+           const lC = (0, rC.i)(DC);
+           lC && WC((DC => ({
+             ...DC,
+             [`${AC.cosmeticPack}_${CC}_${AC.colourGroup}`]: parseInt(lC[1])
+           })))
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L129-L131` → after: `L658-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L658-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L658-L665) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L129-L131)

```diff
-     function TW(WW, iW, OW) {
-       return (OW - iW) * WW + iW
-     }
+       function ED(CC) {
+         eC((DC => {
+           const lC = {
+             ...DC
+           };
+           return delete lC[CC], lC
+         }))
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L133-L162` → after: `L667-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L667-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L667-L1083) · [Before (L133-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L133-L162)

```diff
-     function JW(WW, iW) {
-       const OW = WW % iW;
-       return 0 === OW ? iW : JW(iW, OW)
-     }
-     OW.r(iW), OW.d(iW, {
-       Clamp: () => xW,
-       DeltaAngle: () => sW,
-       Denormalize: () => kW,
-       ExtractAsInt: () => mW,
-       Hermite: () => tW,
-       Hermite1stDerivative: () => ZW,
-       HighestCommonFactor: () => JW,
-       ILog2: () => bW,
-       InverseLerp: () => wW,
-       Lerp: () => LW,
-       LerpAngle: () => cW,
- ... (14 more removed lines; see GitHub link above)
+       function xD(CC, DC) {
+         let {
+           undoable: lC
+         } = DC;
+         Object.keys(UC).length > 0 && eC({});
+         const oC = function(CC, DC, lC, oC) {
+           return Object.entries(CC).filter((CC => {
+             let [aC, PC] = CC;
+             return DC[aC] !== PC && !CD(aC, PC, lC) && !oC(aC, PC)
+           }))
+         }(CC, LD.current, nD, ((CC, DC) => bD(wD, CC, DC)));
+         lC ? oC.length > 0 && oD({
+           kind: "worn",
+           outfit: (0, XC.n)(LD.current)
+         }) : oD(null);
+         for (const [aC, PC] of oC) RD(aC, PC, !1);
+ ... (401 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L164` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L1085) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L164)

```diff
-   38235: (WW, iW, OW) => {
+   54157: (CC, DC, lC) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L166-L190` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L1087) · [Before (L166-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L166-L190)

```diff
-       Matrix: () => mW.d,
-       Quaternion: () => mW.g,
-       RegisterMathVector: () => mW.j,
-       TmpVectors: () => mW.l,
-       Vector2: () => mW.m,
-       fA: () => mW.q,
-       Vector4: () => mW.r
-     });
-     var mW = OW(38241);
-     (0, mW.j)()
-   },
-   38253: (WW, iW, OW) => {
-     function mW(WW, iW) {
-       const OW = [];
-       for (let mW = 0; mW < WW; ++mW) OW.push(iW());
-       return OW
- ... (9 more removed lines; see GitHub link above)
+       CharacterPreview: () => kC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L192-L201` → after: `L1089-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L1089-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L1089-L1123) · [Before (L192-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L192-L201)

```diff
-     const NW = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function PW(WW, iW) {
-       const OW = NW.map((OW => function(WW, iW, OW) {
-         const mW = WW[iW];
-         if ("function" !== typeof mW) return null;
-         const EW = function() {
-           const mW = WW.length,
-             NW = EW.previous.apply(WW, arguments);
-           return OW(iW, mW), NW
+     var oC = lC(81),
+       aC = lC(4038),
+       PC = lC(1370),
+       AC = lC(3766),
+       KC = lC(35897),
+       LC = lC(5157),
+       vC = lC(1431);
+     let bC = null;
+     const cC = [],
+       hC = .6 * Math.PI,
+       kC = (0, oC.memo)((0, oC.forwardRef)((function(CC, DC) {
+         let {
+           onReady: lC,
+           onDrawn: kC,
+           onSetupFailed: QC,
+           owner: rC = "other",
+ ... (19 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L203-L204` → after: `L1125-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L1125-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L1125-L1253) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L203-L204)

```diff
-         return mW.next = EW, EW.previous = mW, WW[iW] = EW, () => {
-           const OW = EW.previous;
+         const SC = (0, oC.useRef)(null),
+           BC = (0, oC.useRef)({}),
+           sC = (0, oC.useRef)({}),
+           [ZC, UC] = (0, oC.useState)(!1),
+           TC = (0, oC.useRef)(lC);
+         TC.current = lC;
+         const dC = (0, oC.useRef)(kC);
+         dC.current = kC;
+         const MC = (0, oC.useRef)(QC);
+         MC.current = QC;
+         const IC = (0, oC.useRef)(null),
+           eC = (0, oC.useRef)(!1),
+           qC = (0, oC.useRef)(xC);
+         qC.current = xC;
+         const tC = (0, oC.useRef)(!0),
+           FC = (0, oC.useRef)(!1),
+ ... (113 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L206-L213` → after: `L1255-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L1255-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L1255-L1298) · [Before (L206-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L206-L213)

```diff
-           const mW = EW.next;
-           mW ? (OW.next = mW, mW.previous = OW) : (OW.next = void 0, WW[iW] = OW), EW.next = void 0, EW.previous = void 0
-         }
-       }(WW, OW, iW)));
-       return () => {
-         for (const WW of OW) WW?.()
-       }
-     }
+           const CC = sC.current;
+           for (const DC of PC.v) {
+             const lC = null === iC || void 0 === iC ? void 0 : iC[DC],
+               oC = CC[DC];
+             lC && lC !== oC ? SC.current.setCosmetic(DC, lC) : !lC && oC && BC.current[DC] && SC.current.setCosmetic(DC, BC.current[DC])
+           }
+           sC.current = {
+             ...iC
+           }, FC.current = !0, JC()
+         }), [iC, ZC, JC]), (0, oC.useEffect)((() => {
+           ZC && SC.current.playEmote(null !== XC && void 0 !== XC ? XC : null)
+         }), [XC, RC, ZC]), (0, oC.useEffect)((() => {
+           ZC && tC.current && SC.current.setNametag(null !== xC && void 0 !== xC ? xC : null)
+         }), [xC, ZC]), (0, oC.useEffect)((() => {
+           if (!ZC || null === EC) return;
+           const CC = SC.current,
+ ... (28 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L215` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L1300) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L215)

```diff
-   38299: (WW, iW, OW) => {
+   38452: (CC, DC, lC) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L217-L218` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L1302) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L217-L218)

```diff
-       d: () => NW,
-       h: () => EW
+       e: () => AC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L220` → after: `L1304-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L1304-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L1304-L1336) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L220)

```diff
-     const mW = {};
+     var oC = lC(2215),
+       aC = lC(1750);
+     const PC = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(CC, DC) {
+         CC !== this.userContext && this.sendHeld(), this.userContext = CC;
+         for (const [oC, aC] of DC) this.pending.set(oC, aC);
+         if (null !== this.timer) return;
+         const lC = this.lastSentAt + 1100 - Date.now();
+         lC <= 0 ? this.send(CC) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), lC), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L223-L227` → after: `L1339-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/259.js#L1339-L1345) · [Before (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/259.js#L223-L227)

```diff
-       mW[WW] = iW
-     }
- 
-     function NW(WW) {
-       return mW[WW]
+       for (const [lC, oC] of DC) CC.setPlayerCosmetics(lC, oC);
+       if (null === oC.gameBridge.latest("connectedGame").websocketUrl) PC.save(CC, DC);
+       else
+         for (const [lC, aC] of DC) oC.gameBridge.send("updateMyCosmetic", {
+           BD: lC,
+           sD: aC
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/260.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/260.js#L3)

```diff
- export const ids = [260, 267];
+ export const ids = [260];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L5-L1607` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/260.js#L4) · [Before (L5-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/260.js#L5-L1607)

```diff
-   39459: WW => {
-     WW.exports = function(WW) {
-       return null != WW && null != WW.constructor && "function" === typeof WW.constructor.isBuffer && WW.constructor.isBuffer(WW)
-     }
-   },
-   39443: (WW, iW, OW) => {
-     var mW = OW(39452),
-       EW = OW(39456),
-       NW = OW(39459);
-     OW.g.__TYPEDARRAY_POOL || (OW.g.__TYPEDARRAY_POOL = {
-       UINT8: EW([32, 0]),
-       UINT16: EW([32, 0]),
-       UINT32: EW([32, 0]),
-       INT8: EW([32, 0]),
-       INT16: EW([32, 0]),
-       INT32: EW([32, 0]),
- ... (1587 more removed lines; see GitHub link above)
+   38458: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1609-L1610` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/260.js#L6) · [Before (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/260.js#L1609-L1610)

```diff
-       Color3: () => mW.b,
-       c: () => mW.d
+       showInterestPopup: () => LC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1612-L1777` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/260.js#L8-L14) · [Before (L1612-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/260.js#L1612-L1777)

```diff
-     var mW = OW(38372);
-     (0, mW.f)()
-   },
-   38937: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => EW
-     });
-     var mW = OW(38939);
-     class EW {
-       static GetPlanes(WW) {
-         const iW = [];
-         for (let OW = 0; OW < 6; OW++) iW.push(new mW.c(0, 0, 0, 0));
-         return EW.GetPlanesToRef(WW, iW), iW
-       }
-       static GetNearPlaneToRef(WW, iW) {
-         const OW = WW.m;
- ... (150 more removed lines; see GitHub link above)
+     lC(5687);
+     var oC = lC(81),
+       aC = lC(1607),
+       PC = lC(5693),
+       AC = lC(5318),
+       KC = lC(1431);
+ 
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1779-L1782` → after: `L16-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L16-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/260.js#L16-L46) · [Before (L1779-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/260.js#L1779-L1782)

```diff
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (WW => {
-         const iW = 16 * Math.random() | 0;
-         return ("x" === WW ? iW : 3 & iW | 8).toString(16)
-       }))
+       const CC = {
+         saved: !1
+       };
+       return aC.NotificationProvider.showCustomPopup({
+         body: DC => (0, KC.jsx)(vC, {
+           onSave: lC => {
+             CC.saved = !0, (0, AC.k)(lC), DC()
+           },
+           onSkip: DC
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           CC.saved || (0, AC.o)("popup")
+         }
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L2)

```diff
- export const ids = [261, 267, 272];
+ export const ids = [261];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L4)

```diff
-   41753: (WW, iW, OW) => {
+   38480: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6-L7` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L6-L14) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L6-L7)

```diff
-       d: () => PW,
-       f: () => LW
+       b: () => LD,
+       f: () => RD,
+       j: () => kD,
+       l: () => bD,
+       o: () => QD,
+       q: () => hD,
+       u: () => ED,
+       y: () => cD,
+       B: () => yD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L9-L91` → after: `L16-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L16-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L16-L138) · [Before (L9-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L9-L91)

```diff
-     var mW = OW(39911),
-       EW = OW(41538),
-       NW = OW(41723),
-       PW = {};
-     class LW {
-       constructor(WW) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = WW, this.checkInputs = () => {}
-       }
-       add(WW) {
-         const iW = WW.getSimpleName();
-         this.attached[iW] ? mW.b.Warn("camera input of type " + iW + " already exists on camera") : (this.attached[iW] = WW, WW.camera = this.camera, WW.checkInputs && (this.checkInputs = this._addCheckInputs(WW.checkInputs.bind(WW))), this.attachedToElement && WW.attachControl(t … [truncated]
-       }
-       remove(WW) {
-         for (const iW in this.attached) {
-           const OW = this.attached[iW];
-           if (OW === WW) return OW.detachControl(), OW.camera = null, delete this.attached[iW], void this.rebuildInputCheck()
- ... (67 more removed lines; see GitHub link above)
+     const oC = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       aC = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       PC = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       AC = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       KC = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       LC = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       vC = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       bC = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       cC = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       hC = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       kC = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       QC = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       rC = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       yC = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       iC = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       XC = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (107 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L94-L375` → after: `L142-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L142-L145) · [Before (L94-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L94-L375)

```diff
-     }
-   },
-   41760: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => mW.c
-     });
-     var mW = OW(41765);
-     (0, mW.e)()
-   },
-   41765: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => tW,
-       e: () => xW
-     });
-     var mW = OW(41516),
-       EW = OW(41519),
- ... (266 more removed lines; see GitHub link above)
+     const LD = new Map([...PD].map((CC => {
+       const DC = Object.keys(AD).filter((DC => DC.startsWith(CC) && /^[A-Z]/.test(DC.slice(CC.length))));
+       return [CC, DC]
+     })));
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L378-L426` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L148-L149) · [Before (L378-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L378-L426)

```diff
-       let iW = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const OW = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         NW = [],
-         cW = WW.width || WW.size || 1,
-         wW = WW.height || WW.size || 1,
-         tW = WW.depth || WW.size || 1,
-         ZW = WW.wrap || !1;
-       let xW = void 0 === WW.topBaseAt ? 1 : WW.topBaseAt,
-         lW = void 0 === WW.bottomBaseAt ? 0 : WW.bottomBaseAt;
-       xW = (xW + 4) % 4, lW = (lW + 4) % 4;
-       let AW = [2, 0, 3, 1][xW],
-         bW = [2, 0, 1, 3][lW],
-         jW = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (ZW) {
-         iW = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], jW = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let WW = [
- ... (33 more removed lines; see GitHub link above)
+       const DC = KD.get(CC);
+       if (void 0 === DC) throw new Error(`Invalid sound name ${CC} (not in any sound group)`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L431-L435` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L154) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L431-L435)

```diff
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const mW = new NW.e(WW, OW);
-       iW.sideOrientation = NW.e._GetDefaultSideOrientation(iW.sideOrientation), mW._originalBuilderSideOrientation = iW.sideOrientation;
-       return cW(iW).applyToMesh(mW, iW.updatable), mW
+       return vD(CC).group
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L458-L486` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L158) · [Before (L458-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L458-L486)

```diff
-       const iW = [],
-         OW = [],
-         mW = WW.lines,
-         EW = WW.colors,
-         PW = [];
-       let LW = 0;
-       for (let NW = 0; NW < mW.length; NW++) {
-         const WW = mW[NW];
-         for (let mW = 0; mW < WW.length; mW++) {
-           const {
-             x: cW,
-             y: wW,
-             z: tW
-           } = WW[mW];
-           if (OW.push(cW, wW, tW), EW) {
-             const WW = EW[NW],
- ... (13 more removed lines; see GitHub link above)
+       return vD(CC).file
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L490-L507` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L162) · [Before (L490-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L490-L507)

```diff
-       const iW = WW.dashSize || 3,
-         OW = WW.gapSize || 1,
-         EW = WW.dashNb || 200,
-         PW = WW.points,
-         LW = [],
-         cW = [],
-         wW = mW.q.Zero();
-       let tW, ZW, xW, lW = 0,
-         AW = 0;
-       for (xW = 0; xW < PW.length - 1; xW++) PW[xW + 1].subtractToRef(PW[xW], wW), lW += wW.length();
-       const bW = lW / EW,
-         jW = iW * bW / (iW + OW);
-       for (xW = 0; xW < PW.length - 1; xW++) {
-         PW[xW + 1].subtractToRef(PW[xW], wW), tW = Math.floor(wW.length() / bW), wW.normalize();
-         for (let WW = 0; WW < tW; WW++) ZW = bW * WW, LW.push(PW[xW].x + ZW * wW.x, PW[xW].y + ZW * wW.y, PW[xW].z + ZW * wW.z), LW.push(PW[xW].x + (ZW + jW) * wW.x, PW[xW].y + (ZW + jW) * wW.y, PW[xW].z + (ZW + jW) * wW.z), cW.push(AW, AW + 1), AW += 2
-       }
- ... (2 more removed lines; see GitHub link above)
+       return KD.has(CC)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L511-L529` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L166) · [Before (L511-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L511-L529)

```diff
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const mW = iW.instance,
-         EW = iW.lines,
-         NW = iW.colors;
-       if (mW) {
-         const WW = mW.getVerticesData(LW.k.PositionKind);
-         let iW, OW;
-         NW && (iW = mW.getVerticesData(LW.k.ColorKind));
-         let PW = 0,
-           cW = 0;
-         for (let mW = 0; mW < EW.length; mW++) {
-           const LW = EW[mW];
-           for (let EW = 0; EW < LW.length; EW++) WW[PW] = LW[EW].x, WW[PW + 1] = LW[EW].y, WW[PW + 2] = LW[EW].z, NW && iW && (OW = NW[mW], iW[cW] = OW[EW].r, iW[cW + 1] = OW[EW].g, iW[cW + 2] = OW[EW].b, iW[cW + 3] = OW[EW].a, cW += 4), PW += 3
-         }
-         return mW.updateVerticesData(LW.k.PositionKind, WW, !1, !1), NW && iW && mW.updateVerticesData(LW.k.ColorKind, iW, !1, !1), mW.refreshBoundingInfo(), mW
-       }
- ... (3 more removed lines; see GitHub link above)
+       return QD(CC).includes(DC)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L532-L542` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L169-L171) · [Before (L532-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L532-L542)

```diff
-     function xW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const mW = iW.colors ? [iW.colors] : null;
-       return ZW(WW, {
-         lines: [iW.points],
-         updatable: iW.updatable,
-         instance: iW.instance,
-         colors: mW,
-         useVertexAlpha: iW.useVertexAlpha,
-         material: iW.material
-       }, OW)
+     function QD(CC) {
+       if (!(CC in AD)) throw new Error(`Invalid sound group ${CC}`);
+       return Object.keys(AD[CC].sounds)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L545-L700` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L175-L177) · [Before (L545-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L545-L700)

```diff
-     function lW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const NW = iW.points,
-         LW = iW.instance,
-         wW = iW.gapSize || 1,
-         ZW = iW.dashSize || 3;
-       if (LW) {
-         const WW = WW => {
-           const iW = mW.q.Zero(),
-             OW = WW.length / 6;
-           let EW, PW, cW, wW, tW = 0,
-             ZW = 0;
-           for (cW = 0; cW < NW.length - 1; cW++) NW[cW + 1].subtractToRef(NW[cW], iW), tW += iW.length();
-           const xW = tW / OW,
-             lW = LW._creationDataStorage.dashSize,
-             AW = lW * xW / (lW + LW._creationDataStorage.gapSize);
- ... (140 more removed lines; see GitHub link above)
+     function yD(CC) {
+       let DC = rD.get(CC);
+       return void 0 === DC && (DC = [...KD.keys()].filter((DC => DC.startsWith(CC))), rD.set(CC, DC)), DC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L702` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L179-L180) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L702)

```diff
-     let AW = !1;
+     const iD = new Map,
+       XD = new Map;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L704-L747` → after: `L182-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L182-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L182-L191) · [Before (L704-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L704-L747)

```diff
-     function bW() {
-       AW || (AW = !0, LW.e._LinesMeshParser = (WW, iW) => xW.Parse(WW, iW))
-     }(mW = xW.prototype).enableEdgesRendering ?? (mW.enableEdgesRendering = (0, ZW.k)("LinesMesh", "enableEdgesRendering")), (EW = lW.prototype).enableEdgesRendering ?? (EW.enableEdgesRendering = (0, ZW.k)("InstancedLinesMesh", "enableEdgesRendering"))
-   },
-   39908: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => NW
-     });
-     var mW = OW(39911);
-     const EW = (WW, iW, OW) => WW ? WW.getClassName && "Mesh" === WW.getClassName() ? null : !WW.getClassName || "SubMesh" !== WW.getClassName() && "PhysicsBody" !== WW.getClassName() ? WW.clone ? WW.clone() : Array.isArray(WW) ? WW.slice() : OW && "object" === typeof WW ? {
-       ...WW
-     } : null : WW.clone(iW) : null;
-     class NW {
-       static DeepCopy(WW, iW, OW, NW) {
-         let PW = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const LW = function(WW) {
- ... (28 more removed lines; see GitHub link above)
+     function RD(CC) {
+       const DC = yD(CC),
+         lC = DC[Math.floor(Math.random() * DC.length)];
+       if (DC.length > 1) {
+         const DC = function(CC, DC) {
+           const lC = `${DC}\n${CC}`;
+           let oC = XD.get(lC);
+           return void 0 === oC && (oC = yD(CC).filter((CC => KD.get(CC).group === DC)), XD.set(lC, oC)), oC
+         }(CC, KD.get(lC).group);
+         DC.length > 1 ? iD.set(lC, DC) : iD.delete(lC)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L750-L756` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L195-L197) · [Before (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L750-L756)

```diff
-   },
-   39088: (WW, iW, OW) => {
-     function mW() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (WW => {
-         const iW = 16 * Math.random() | 0;
-         return ("x" === WW ? iW : 3 & iW | 8).toString(16)
-       }))
+ 
+     function ED(CC) {
+       return iD.get(CC)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L762` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L200) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L762)

```diff
-   39911: (WW, iW, OW) => {
+   38488: (CC, DC, lC) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L764` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L202-L203) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L764)

```diff
-       b: () => mW
+       c: () => oC,
+       g: () => PC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L766-L817` → after: `L205-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L205-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/261.js#L205-L218) · [Before (L766-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/261.js#L766-L817)

```diff
-     class mW {
-       static _CheckLimit(WW, iW) {
-         let OW = mW._LogLimitOutputs[WW];
-         return OW ? OW.current++ : (OW = {
-           limit: iW,
-           current: 1
-         }, mW._LogLimitOutputs[WW] = OW), OW.current <= OW.limit
-       }
-       static _GenerateLimitMessage(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const OW = mW._LogLimitOutputs[WW];
-         if (!OW || !mW.MessageLimitReached) return;
-         const EW = this._Levels[iW];
-         OW.current === OW.limit && mW[EW.name](mW.MessageLimitReached.replace(/%LIMIT%/g, "" + OW.limit).replace(/%TYPE%/g, EW.name ?? ""))
-       }
-       static _AddLogEntry(WW) {
- ... (36 more removed lines; see GitHub link above)
+     const oC = "__default",
+       aC = ["end", "stop", "playerror"];
+ 
+     function PC(CC, DC) {
+       const lC = () => {
+         if (function(CC) {
+             return "loaded" === CC.state() && !CC.playing() && !CC._playLock
+           }(CC)) {
+           for (const DC of aC) CC.off(DC, lC);
+           CC.unload(), null === DC || void 0 === DC || DC()
+         }
+       };
+       for (const oC of aC) CC.on(oC, lC);
+       lC()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L2)

```diff
- export const ids = [262, 267];
+ export const ids = [262];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L4)

```diff
-   54015: (WW, iW, OW) => {
+   41208: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L6)

```diff
-       c: () => PW
+       e: () => KC,
+       g: () => PC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L8-L10` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L9-L14) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L8-L10)

```diff
-     var mW = OW(53951),
-       EW = OW(41511);
-     let NW = !1;
+     var oC = lC(3009);
+     let aC = null;
+ 
+     function PC(CC) {
+       return null !== aC && CC === aC
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L13-L30` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L17) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L13-L30)

```diff
-       NW || (NW = !0, EW.c.prototype._sphericalPolynomialTargetSize = 0, EW.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(EW.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = mW.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = WW, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
-         },
-         set: function(WW) {
-           this._texture && (this._texture._sphericalPolynomial = WW)
-         },
-         enumerable: !0,
- ... (2 more removed lines; see GitHub link above)
+       this.ZN = !1, this.stopPropagation = !1, this.FN = !1, this.disabled = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L47-L50` → after: `L20-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L20-L37) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L47-L50)

```diff
-       static GetPlanes(WW) {
-         const iW = [];
-         for (let OW = 0; OW < 6; OW++) iW.push(new mW.c(0, 0, 0, 0));
-         return EW.GetPlanesToRef(WW, iW), iW
+       constructor(CC, DC) {
+         this.version = "0.7.0";
+         var lC = Object.assign({}, new AC, DC || {});
+         this.element = CC || document, this.ZN = !!lC.ZN, this.stopPropagation = !!lC.stopPropagation, this.FN = !!lC.FN, this.disabled = !!lC.disabled, this.filterEvents = (CC, DC) => !0, this.ignoreEvent = CC => !1, this.down = new oC.EventEmitter, this.up = new oC.EventEmitter … [truncated]
+           dx: 0,
+           dy: 0,
+           OlC: 0,
+           VlC: 0,
+           HlC: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? vC(this) : document.addEventListener("DOMContentLoaded", (CC => {
+           vC(this)
+         }), {
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L52-L54` → after: `L39-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L39-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L39-L60) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L52-L54)

```diff
-       static GetNearPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] + OW[2], iW.normal.y = OW[7] + OW[6], iW.normal.z = OW[11] + OW[10], iW.d = OW[15] + OW[14], iW.normalize()
+       bind(CC) {
+         for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
+         lC.forEach((DC => {
+           var lC = this._keyBindmap[DC] || [];
+           lC.includes(CC) || (lC.push(CC), this._keyBindmap[DC] = lC)
+         })), this.state[CC] = !!this.state[CC], this.pressCount[CC] = this.pressCount[CC] || 0, this.releaseCount[CC] = this.releaseCount[CC] || 0
+       }
+       unbind(CC) {
+         for (var DC in this._keyBindmap) {
+           var lC = this._keyBindmap[DC],
+             oC = lC.indexOf(CC);
+           oC > -1 && lC.splice(oC, 1)
+         }
+       }
+       getBindings() {
+         var CC = {};
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L56-L58` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L62-L63) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L56-L58)

```diff
-       static GetFarPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] - OW[2], iW.normal.y = OW[7] - OW[6], iW.normal.z = OW[11] - OW[10], iW.d = OW[15] - OW[14], iW.normalize()
+       jc() {
+         LC(this.mN), LC(this.pressCount), LC(this.releaseCount)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L60-L62` → after: `L65-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L65-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L65-L96) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L60-L62)

```diff
-       static GetLeftPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] + OW[0], iW.normal.y = OW[7] + OW[4], iW.normal.z = OW[11] + OW[8], iW.d = OW[15] + OW[12], iW.normalize()
+     }
+ 
+     function LC(CC) {
+       for (var DC in CC) CC[DC] = 0
+     }
+ 
+     function vC(CC) {
+       window.addEventListener("keydown", yC.bind(null, CC, !0), !1), window.addEventListener("keyup", yC.bind(null, CC, !1), !1);
+       var DC = {
+         passive: !0
+       };
+       CC.element.addEventListener("touchstart", kC.bind(void 0, CC), {
+         passive: !1
+       }), CC.element.addEventListener("touchend", rC.bind(void 0, CC), DC), CC.element.addEventListener("mousedown", iC.bind(null, CC, !0), DC), window.document.addEventListener("mouseup", iC.bind(null, CC, !1), DC), CC.element.addEventListener("touchmove", XC.bind(null, CC), DC) … [truncated]
+     }
+     var bC = 0,
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L64-L66` → after: `L98-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L98-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L98-L108) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L64-L66)

```diff
-       static GetRightPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] - OW[0], iW.normal.y = OW[7] - OW[4], iW.normal.z = OW[11] - OW[8], iW.d = OW[15] - OW[12], iW.normalize()
+     }
+ 
+     function rC(CC, DC) {
+       for (var lC = DC.changedTouches, oC = 0; oC < lC.length; ++oC) lC[oC].identifier === hC && (hC = null)
+     }
+ 
+     function yC(CC, DC, lC) {
+       if (!CC.ignoreEvent(lC)) try {
+         uC(CC, lC), DC && lC.isTrusted && !lC.repeat && CC._keyStates[lC.code] && jC(CC, lC.code)
+       } finally {
+         SC(lC.code, DC, CC, lC)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L68-L70` → after: `L110-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L110-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L110-L126) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L68-L70)

```diff
-       static GetTopPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] - OW[1], iW.normal.y = OW[7] - OW[5], iW.normal.z = OW[11] - OW[9], iW.d = OW[15] - OW[13], iW.normalize()
+     }
+ 
+     function iC(CC, DC, lC) {
+       if (!CC.ignoreEvent(lC)) try {
+         uC(CC, lC)
+       } finally {
+         ! function(CC, DC, lC) {
+           if ("pointerId" in lC)
+             if (DC) {
+               if (null !== CC._touches.currID) return;
+               CC._touches.currID = lC.pointerId
+             } else {
+               if (CC._touches.currID !== lC.pointerId) return;
+               CC._touches.currID = null
+             } var oC = "button" in lC ? lC.button + 1 : 1;
+           SC("Mouse" + oC, DC, CC, lC)
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L72-L74` → after: `L128-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L128-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L128-L143) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L72-L74)

```diff
-       static GetBottomPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] + OW[1], iW.normal.y = OW[7] + OW[5], iW.normal.z = OW[11] + OW[9], iW.d = OW[15] + OW[13], iW.normalize()
+     }
+ 
+     function XC(CC, DC) {
+       var lC = DC.movementX || DC.mozMovementX || 0,
+         oC = DC.movementY || DC.mozMovementY || 0;
+       if (DC.touches && 0 === (lC | oC)) {
+         var aC = function(CC) {
+           QC(CC);
+           for (let DC = 0; DC < CC.changedTouches.length; ++DC)
+             if (CC.changedTouches[DC].identifier == hC) {
+               const lC = CC.changedTouches[DC],
+                 oC = [lC.clientX - bC, lC.clientY - cC];
+               return bC = lC.clientX, cC = lC.clientY, oC
+             } return console.error(`Did not find touch id ${hC}`), [0, 0]
+         }(DC);
+         lC = aC[0], oC = aC[1]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L76-L77` → after: `L145-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L145-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L145-L159) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L76-L77)

```diff
-       static GetPlanesToRef(WW, iW) {
-         EW.GetNearPlaneToRef(WW, iW[0]), EW.GetFarPlaneToRef(WW, iW[1]), EW.GetLeftPlaneToRef(WW, iW[2]), EW.GetRightPlaneToRef(WW, iW[3]), EW.GetTopPlaneToRef(WW, iW[4]), EW.GetBottomPlaneToRef(WW, iW[5])
+       CC.mN.dx += lC, CC.mN.dy += oC
+     }
+ 
+     function RC(CC, DC) {
+       uC(CC, DC);
+       var lC = 1;
+       switch (DC.deltaMode) {
+         case 0:
+           lC = 1;
+           break;
+         case 1:
+           lC = 12;
+           break;
+         case 2:
+           lC = CC.element.clientHeight || window.innerHeight
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L79-L82` → after: `L161-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L161-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L161-L213) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L79-L82)

```diff
-       static IsPointInFrustum(WW, iW) {
-         for (let OW = 0; OW < 6; OW++)
-           if (iW[OW].dotCoordinate(WW) < 0) return !1;
-         return !0
+       CC.mN.OlC += (DC.deltaX || 0) * lC, CC.mN.VlC += (DC.deltaY || 0) * lC, CC.mN.HlC += (DC.deltaZ || 0) * lC
+     }
+ 
+     function EC(CC, DC) {
+       if (!CC.FN) return DC.preventDefault(), !1
+     }
+     var xC = {
+       AltLeft: "altKey",
+       AltRight: "altKey",
+       ControlLeft: "ctrlKey",
+       ControlRight: "ctrlKey",
+       ShiftLeft: "shiftKey",
+       ShiftRight: "shiftKey",
+       MetaLeft: "metaKey",
+       MetaRight: "metaKey"
+     };
+ ... (37 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L86` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L240) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L86)

```diff
-   38939: (WW, iW, OW) => {
+   38794: (CC, DC, lC) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L88` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L242-L243) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L88)

```diff
-       c: () => EW
+       d: () => rC,
+       e: () => yC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L90-L162` → after: `L245-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L245-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L245-L261) · [Before (L90-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L90-L162)

```diff
-     var mW = OW(38241);
-     class EW {
-       constructor(WW, iW, OW, EW) {
-         this.normal = new mW.q(WW, iW, OW), this.d = EW
-       }
-       wEW() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new EW(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let WW = this.normal.getHashCode();
- ... (57 more removed lines; see GitHub link above)
+     var oC = lC(81),
+       aC = lC(1692),
+       PC = lC(2256),
+       AC = lC(38785),
+       KC = lC(702),
+       LC = lC(1214),
+       vC = lC.n(LC),
+       bC = lC(1431);
+     const cC = [hC()];
+ 
+     function hC() {
+       return {
+         source: null,
+         direction: null,
+         hG: null,
+         timeout: void 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L164-L166` → after: `L263-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L263-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L263-L326) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L164-L166)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(WW, iW, OW) {
-         const EW = -(iW.x * WW.x + iW.y * WW.y + iW.z * WW.z);
-         return mW.q.Dot(OW, iW) + EW
+     }
+ 
+     function kC(CC) {
+       return cC.find((DC => null !== DC.source && DC.source === CC))
+     }
+ 
+     function QC(CC) {
+       clearTimeout(CC.timeout), CC.source = null, CC.direction = null, CC.writtenAngle = null, CC.hG && (CC.hG.style.rotate = "")
+     }
+     const rC = (0, oC.memo)((function() {
+       const [, CC] = (0, oC.useReducer)((CC => CC + 1), 0);
+       return (0, aC.h)("damagedByOtherPlayer", (DC => {
+         let {
+           ro: lC,
+           direction: oC
+         } = DC;
+ ... (48 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L171-L179` → after: `L330-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L330-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L330-L333) · [Before (L171-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L171-L179)

```diff
-   38235: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       Matrix: () => mW.d,
-       Quaternion: () => mW.g,
-       RegisterMathVector: () => mW.j,
-       TmpVectors: () => mW.l,
-       Vector2: () => mW.m,
-       fA: () => mW.q,
-       Vector4: () => mW.r
+   38802: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => BC,
+       g: () => jC
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L181-L182` → after: `L335-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L335-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L335-L478) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L181-L182)

```diff
-     var mW = OW(38241);
-     (0, mW.j)()
+     var oC = lC(81),
+       aC = lC(22),
+       PC = lC(38785),
+       AC = lC(38804),
+       KC = lC(38529),
+       LC = lC(38660),
+       vC = lC(2215),
+       bC = lC(2256),
+       cC = lC(1431);
+     const hC = 20 * Math.PI / 180,
+       kC = new Map,
+       QC = 25 * Math.PI / 180,
+       rC = Array.from({
+         length: 6
+       }, (() => ({
+         kind: null,
+ ... (128 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L184` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L480) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L184)

```diff
-   39271: (WW, iW, OW) => {
+   38660: (CC, DC, lC) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L186` → after: `L482-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L482-L484) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L186)

```diff
-       e: () => mW
+       d: () => LC,
+       f: () => KC,
+       h: () => vC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L188-L193` → after: `L486-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L486-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L486-L521) · [Before (L188-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L188-L193)

```diff
-     class mW {
-       constructor(WW, iW, OW, mW) {
-         this.x = WW, this.y = iW, this.width = OW, this.height = mW
-       }
-       toGlobal(WW, iW) {
-         return new mW(this.x * WW, this.y * iW, this.width * WW, this.height * iW)
+     var oC = lC(81);
+     const aC = new Set,
+       PC = new Set;
+ 
+     function AC() {
+       for (const CC of PC) CC()
+     }
+ 
+     function KC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       (0, oC.useEffect)((() => CC ? function() {
+         const CC = {
+           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
+         };
+         return aC.add(CC), AC(), () => {
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L195-L196` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L523-L525) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L195-L196)

```diff
-       toGlobalToRef(WW, iW, OW) {
-         return OW.x = this.x * WW, OW.y = this.y * iW, OW.width = this.width * WW, OW.height = this.height * iW, this
+       return {
+         anywhere: !1,
+         boxes: CC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L198-L199` → after: `L527-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L527-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L527-L531) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L198-L199)

```diff
-       clone() {
-         return new mW(this.x, this.y, this.width, this.height)
+     }
+ 
+     function vC(CC) {
+       return PC.add(CC), () => {
+         PC.delete(CC)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L203` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L535) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L203)

```diff
-   53951: (WW, iW, OW) => {
+   38638: (CC, DC, lC) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L205` → after: `L537-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L537-L538) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L205)

```diff
-       b: () => wW
+       d: () => aC,
+       g: () => PC
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L207-L215` → after: `L540-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L540-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L540-L543) · [Before (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L207-L215)

```diff
-     var mW = OW(38241),
-       EW = OW(38285),
-       NW = OW(41506),
-       PW = OW(38249),
-       LW = OW(38372);
-     class cW {
-       constructor(WW, iW, OW, mW) {
-         this.name = WW, this.worldAxisForNormal = iW, this.worldAxisForFileX = OW, this.worldAxisForFileY = mW
-       }
+     let oC = !1;
+ 
+     function aC() {
+       return oC
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L217-L244` → after: `L545-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L545-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L545-L590) · [Before (L217-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L217-L244)

```diff
-     class wW {
-       static _NearestPow2Floor(WW) {
-         return WW <= 1 ? 1 : 1 << Math.floor(Math.log2(WW))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(WW) {
-         if (!WW.isCube) return null;
-         WW.bD()?.VA().flushFramebuffer();
-         const iW = WW.getSize().width,
-           OW = WW._sphericalPolynomialTargetSize,
-           mW = OW > 0 ? this._NearestPow2Floor(OW) : 0,
-           EW = !WW.noMipmap && !0 === WW._texture?.generateMipMaps,
-           NW = mW > 0 && mW < iW && EW,
-           PW = NW ? Math.max(0, Math.round(Math.log2(iW / mW))) : 0,
-           LW = NW ? Math.max(1, Math.floor(iW / Math.pow(2, PW))) : iW,
-           cW = WW.readPixels(0, PW, void 0, !1),
-           wW = WW.readPixels(1, PW, void 0, !1);
- ... (12 more removed lines; see GitHub link above)
+ 
+     function PC(CC) {
+       return oC !== CC && (oC = CC, !0)
+     }
+   },
+   43177: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       startPadGameplay: () => xC
+     });
+     lC(43067);
+     var oC = lC(43072),
+       aC = lC(2656),
+       PC = lC(22),
+       AC = lC(41175),
+       KC = lC(2536),
+       LC = lC(41202),
+ ... (30 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L246-L282` → after: `L592-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L592-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L592-L601) · [Before (L246-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L246-L282)

```diff
-             const xW = {
-               size: ZW,
-               right: NW,
-               left: EW,
-               up: PW,
-               down: cW,
-               front: wW,
-               back: tW,
-               format: 5,
-               type: EW instanceof Float32Array ? 1 : 0,
-               gammaSpace: AW
-             };
-             WW(this.ConvertCubeMapToSphericalPolynomial(xW))
-           }))
-         }))
-       }
- ... (21 more removed lines; see GitHub link above)
+           };
+           return {
+             update: (CC, aC, AC, KC) => {
+               CC.camera.M_ !== PC && (CC.camera.M_ = PC), oC = !0, DC = (0, kC.n)(lC, aC, AC, KC, performance.now())
+             },
+             release: () => {
+               oC = !1, DC = QC, lC.reset()
+             },
+             uninstall: CC => {
+               CC.camera.M_ === PC && (CC.camera.M_ = null)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L285-L302` → after: `L604-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L604-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L604-L612) · [Before (L285-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L285-L302)

```diff
-         }
-         if (WW instanceof Float32Array) return PW;
-         const wW = new(0, WW.constructor)(NW);
-         for (let tW = 0; tW < NW; tW++) wW[tW] = PW[tW] + .5 | 0;
-         return wW
-       }
-       static ConvertCubeMapToSphericalPolynomial(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const OW = iW > 0 ? this._NearestPow2Floor(iW) : 0;
-         if (OW > 0 && WW.size > OW) {
-           const iW = 5 === WW.format ? 4 : 3,
-             mW = ["right", "left", "up", "down", "front", "back"],
-             EW = {};
-           for (const NW of mW) EW[NW] = this._DownsampleFace(WW[NW], WW.size, OW, iW);
-           WW = {
-             ...WW,
- ... (2 more removed lines; see GitHub link above)
+         })();
+         return {
+           update: (DC, lC, oC) => {
+             CC.update((0, bC.e)(), DC, lC, oC)
+           },
+           release: CC.release,
+           uninstall: () => {
+             const DC = (0, bC.e)();
+             DC && CC.uninstall(DC)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L305-L335` → after: `L615-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L615-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L615-L714) · [Before (L305-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L305-L335)

```diff
-         const mW = new NW.e;
-         let cW = 0;
-         const wW = 2 / WW.size,
-           tW = wW,
-           ZW = .5 * wW,
-           xW = ZW - 1;
-         for (let NW = 0; NW < 6; NW++) {
-           const iW = this._FileFaces[NW],
-             OW = WW[iW.name];
-           let lW = xW;
-           const AW = 5 === WW.format ? 4 : 3;
-           for (let NW = 0; NW < WW.size; NW++) {
-             let bW = xW;
-             for (let tW = 0; tW < WW.size; tW++) {
-               const xW = iW.worldAxisForFileX.scale(bW).add(iW.worldAxisForFileY.scale(lW)).add(iW.worldAxisForNormal);
-               xW.normalize();
- ... (15 more removed lines; see GitHub link above)
+       };
+     var EC = lC(43089);
+     lC(39772), lC(10130);
+     lC(10139).c;
+     const xC = () => {
+       const CC = (0, EC.b)((() => {
+           const CC = {
+             x: 0,
+             y: 0,
+             magnitude: 0,
+             headingOffset: 0,
+             jumpHeld: !1,
+             jumpPressedSinceTick: !1,
+             crouchHeld: !1,
+             running: !1,
+             sprintHeld: !1
+ ... (84 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L339-L341` → after: `L717-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L717-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L717-L722) · [Before (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L339-L341)

```diff
-         }
-         const lW = 6 * (4 * Math.PI) / 6 / cW;
-         return mW.scaleInPlace(lW), mW.convertIncidentRadianceToIrradiance(), mW.convertIrradianceToLambertianRadiance(), NW.f.FromHarmonics(mW)
+         })()),
+         DC = (0, oC.c)(),
+         lC = null,
+         PC = null;
+       return () => {
+         CC(), DC(), null === lC || void 0 === lC || lC(), null === PC || void 0 === PC || PC()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L346` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L726) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L346)

```diff
-   53812: (WW, iW, OW) => {
+   38804: (CC, DC, lC) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L348-L349` → after: `L728-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L728-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L728-L738) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L348-L349)

```diff
-       e: () => mW.i,
-       f: () => mW.s
+       B: () => bC,
+       c: () => oC,
+       f: () => kC,
+       i: () => hC,
+       j: () => AC,
+       m: () => rC,
+       n: () => cC,
+       o: () => LC,
+       s: () => yC,
+       v: () => vC,
+       y: () => KC
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L351-L359` → after: `L740-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L740-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L740-L790) · [Before (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L351-L359)

```diff
-     var mW = OW(41558);
-     (0, mW.z)()
-   },
-   39088: (WW, iW, OW) => {
-     function mW() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (WW => {
-         const iW = 16 * Math.random() | 0;
-         return ("x" === WW ? iW : 3 & iW | 8).toString(16)
-       }))
+     const oC = Math.PI / 2 - .001,
+       aC = 2 * Math.PI,
+       PC = 1e-9;
+ 
+     function AC(CC, DC) {
+       DC.heading = CC.heading, DC.pitch = CC.pitch
+     }
+ 
+     function KC(CC, DC) {
+       const lC = DC - CC;
+       return lC - aC * Math.floor((lC + Math.PI) / aC)
+     }
+ 
+     function LC(CC, DC, lC) {
+       return CC + KC(CC, DC) * lC
+     }
+ ... (35 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L365` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L793) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L365)

```diff
-   53986: (WW, iW, OW) => {
+   38636: (CC, DC, lC) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L369-L407` → after: `L797-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L797-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L797-L809) · [Before (L369-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L369-L407)

```diff
-     var mW = OW(53977),
-       EW = OW(53995);
-     class NW {
-       static ExpandRGBDTexture(WW) {
-         const iW = WW._texture;
-         if (!iW || !WW.isRGBD) return;
-         const EW = iW.VA(),
-           NW = EW.getCaps(),
-           PW = iW.isReady;
-         let LW = !1;
-         NW.textureHalfFloatRender && NW.textureHalfFloatLinearFiltering ? (LW = !0, iW.type = 2) : NW.textureFloatRender && NW.textureFloatLinearFiltering && (LW = !0, iW.type = 1), LW && (iW.isReady = !1, iW._isRGBD = !1, iW.invertY = !1);
-         const cW = async () => {
-           const NW = EW.isWebGPU,
-             PW = NW ? 1 : 0;
-           iW.isReady = !1, NW ? await OW.e(660).then((() => OW(64519))) : await OW.e(642).then((() => OW(64523)));
-           const LW = new mW.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, EW, !1, void 0, iW.type, void 0, null, !1, void 0, PW);
- ... (23 more removed lines; see GitHub link above)
+     var oC = lC(368),
+       aC = lC(22),
+       PC = lC(38638),
+       AC = lC(1885),
+       KC = lC(2282);
+ 
+     function LC(CC, DC) {
+       var lC, LC, vC;
+       if (!aC.e.get("isKeydownEnabled") || CC.repeat) return;
+       const bC = CC.code;
+       "Escape" === CC.key ? (0, AC.f)(CC) : null !== (lC = KC.x.OpenSettings) && void 0 !== lC && lC.includes(bC) ? (0, AC.G)(CC, oC.n.SETTINGS) : null !== (LC = KC.x.OpenCharacterCustomization) && void 0 !== LC && LC.includes(bC) ? (0, PC.d)() || (0, AC.G)(CC, oC.n.CUSTOMISATION … [truncated]
+         showDebugOverlay: !aC.e.get("showDebugOverlay")
+       })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L410-L420` → after: `L812-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L812-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L812-L820) · [Before (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L410-L420)

```diff
-   64385: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       AsyncLoop: () => mW.b,
-       RegisterTools: () => mW.c,
-       Tools: () => mW.f,
-       className: () => mW.h
-     });
-     var mW = OW(41620);
-     (0, mW.c)()
-   },
-   54026: (WW, iW, OW) => {
+   41104: (CC, DC, lC) => {
+     function oC(CC, DC, lC, oC, aC) {
+       var PC = {};
+       return Object.keys(oC).forEach((function(CC) {
+         PC[CC] = oC[CC]
+       })), PC.enumerable = !!PC.enumerable, PC.configurable = !!PC.configurable, ("value" in PC || PC.initializer) && (PC.writable = !0), PC = lC.slice().reverse().reduce((function(lC, oC) {
+         return oC(CC, DC, lC) || lC
+       }), PC), aC && void 0 !== PC.initializer && (PC.value = PC.initializer ? PC.initializer.call(aC) : void 0, PC.initializer = void 0), void 0 === PC.initializer && (Object.defineProperty(CC, DC, PC), PC = null), PC
+     }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L423-L484` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L823) · [Before (L423-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L423-L484)

```diff
-     });
-     class mW {
-       constructor(WW) {
-         this._pendingActions = new Array, this._workerInfos = WW.map((WW => ({
-           workerPromise: Promise.resolve(WW),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const WW of this._workerInfos) WW.workerPromise.then((WW => {
-           WW.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(WW) {
-         this._executeOnIdleWorker(WW) || this._pendingActions.push(WW)
- ... (46 more removed lines; see GitHub link above)
+     })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L486-L1603` → after: `L825-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L825-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L825-L832) · [Before (L486-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L486-L1603)

```diff
-   64419: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       AbstractThreeMfSerializer: () => aL,
-       BVHExporter: () => HP,
-       ContentTypeFileName: () => jL,
-       DefaultXmlSerializerFormatOptions: () => qP,
-       DefaultXmlSerializerNumberOptions: () => BP,
-       EXT_lights_area: () => sE,
-       EXT_mesh_gpu_instancing: () => Cm,
-       EXT_texture_avif: () => LP,
-       EXT_texture_webp: () => mP,
-       GLTF2Export: () => Vm,
-       GLTFData: () => wW,
-       GetXmlFieldMeta: () => VP,
-       GetXmlName: () => pP,
-       IsQualifiedName: () => nP,
- ... (1102 more removed lines; see GitHub link above)
+   41098: (CC, DC, lC) => {
+     function oC(CC, DC, lC, oC) {
+       lC && Object.defineProperty(CC, DC, {
+         enumerable: lC.enumerable,
+         configurable: lC.configurable,
+         writable: lC.writable,
+         value: lC.initializer ? lC.initializer.call(oC) : void 0
+       })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L1605-L16197` → after: `L834-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L834-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/262.js#L834-L836) · [Before (L1605-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/262.js#L1605-L16197)

```diff
-     let Ei = (() => {
-       var WW, iW, OW, mW;
-       let EW, NW, PW, LW, cW, wW = CW.e,
-         tW = [],
-         ZW = [],
-         xW = [],
-         lW = [],
-         AW = [],
-         bW = [],
-         jW = [],
-         UW = [],
-         kW = [],
-         sW = [];
-       return WW = class extends wW {
-         get isEnabled() {
-           return (0, TW.b)(this, iW, "f")
- ... (14577 more removed lines; see GitHub link above)
+     lC.d(DC, {
+       c: () => oC
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L4-L6)

```diff
-   38270: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => EW
+   43414: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       LobbyManageView: () => RD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L11` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L27) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L11)

```diff
-     var mW = OW(38276);
-     class EW {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+     var oC = lC(81),
+       aC = lC(1727),
+       PC = lC(39073),
+       AC = lC(3582),
+       KC = lC(3589),
+       LC = lC(3564),
+       vC = lC(38714);
+ 
+     function bC() {
+       const [CC, DC] = (0, oC.useState)(new Map);
+       return {
+         get: DC => CC.get(DC),
+         hold: (0, oC.useCallback)(((CC, lC, oC) => {
+           DC((DC => new Map(DC).set(CC, lC))), oC.then((() => {
+             DC((DC => {
+               const lC = new Map(DC);
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L13-L14` → after: `L29-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L29-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L29-L1497) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L13-L14)

```diff
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
+     }
+     var cC = lC(1214),
+       hC = lC.n(cC),
+       kC = lC(1312),
+       QC = lC(1581),
+       rC = lC(1572),
+       yC = lC(3939),
+       iC = lC(4426),
+       XC = lC(4928);
+     var RC = lC(2256),
+       EC = lC(1700),
+       xC = lC(38723),
+       nC = lC(3930),
+       wC = lC(4027),
+       uC = lC(38842),
+       jC = lC(4563),
+ ... (1453 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L17` → after: `L1500-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1500-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1500-L1556) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L17)

```diff
-     EW.Instances = [], EW.OnEnginesDisposedObservable = new mW.e, EW._LastCreatedScene = null, EW.UseFallbackTexture = !0, EW.FallbackTexture = ""
+ 
+     function RD(CC) {
+       let {
+         leaderboard: DC
+       } = CC;
+       const lC = function() {
+           const CC = (0, LC.h)("lobbyManage"),
+             [DC, lC] = (0, oC.useReducer)((CC => CC + 1), 0),
+             [aC] = (0, oC.useState)((() => new vC.b(lC)));
+           return (0, oC.useEffect)((() => {
+             const CC = aC.nextDeadline();
+             if (null === CC) return;
+             const DC = setTimeout((() => {
+               aC.expire(Date.now()), lC()
+             }), Math.max(0, CC - Date.now()));
+             return () => {
+ ... (41 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L19` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1558) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L19)

```diff
-   38262: (WW, iW, OW) => {
+   38714: (CC, DC, lC) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L24-L32` → after: `L1598-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1598-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1598-L1646) · [Before (L24-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L24-L32)

```diff
-       static SetMatrixPrecision(WW) {
-         if (mW.MatrixTrackPrecisionChange = !1, WW && !mW.MatrixUse64Bits && mW.MatrixTrackedMatrices)
-           for (let iW = 0; iW < mW.MatrixTrackedMatrices.length; ++iW) {
-             const WW = mW.MatrixTrackedMatrices[iW],
-               OW = WW._m;
-             WW._m = new Array(16);
-             for (let iW = 0; iW < 16; ++iW) WW._m[iW] = OW[iW]
-           }
-         mW.MatrixUse64Bits = WW, mW.MatrixCurrentType = mW.MatrixUse64Bits ? Array : Float32Array, mW.MatrixTrackedMatrices = null
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LC;
+         this.onChange = CC, this.sendAction = DC, this.pending = new Map, this.statuses = new Map
+       }
+       send(CC, DC, lC) {
+         var oC;
+         return this.statuses.delete(DC), this.pending.set(DC, (null !== (oC = this.pending.get(DC)) && void 0 !== oC ? oC : 0) + 1), this.sendAction(CC).then((CC => {
+           var oC;
+           const aC = null !== CC && void 0 !== CC ? CC : {
+               requestId: -1,
+               ok: !1,
+               message: vC
+             },
+             PC = (null !== (oC = this.pending.get(DC)) && void 0 !== oC ? oC : 1) - 1;
+           PC > 0 ? this.pending.set(DC, PC) : this.pending.delete(DC);
+           const AC = !aC.ok || aC.message.length > 0 ? aC.message : null === lC ? null : [lC];
+ ... (33 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L37` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1650) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L37)

```diff
-   38291: (WW, iW, OW) => {
+   38723: (CC, DC, lC) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L40` → after: `L1653-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1653-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1653-L1654) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L40)

```diff
-       f: () => wW,
+       g: () => cC,
+       h: () => bC,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L46` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1660) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L46)

```diff
-     class mW {}
+     const oC = 2;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L48-L49` → after: `L1662-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1662-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1662-L1666) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L48-L49)

```diff
-     function EW(WW) {
-       WW.updateFlag = mW._UpdateFlagSeed++
+     function aC(CC, DC, lC) {
+       const oC = CC.filter((CC => CC.name !== DC)),
+         aC = oC.filter((CC => "none" === CC.role)).sort(((CC, DC) => DC.at - CC.at)),
+         PC = oC.filter((CC => "none" !== CC.role)).sort(((CC, DC) => lC.indexOf(CC.role) - lC.indexOf(DC.role) || DC.at - CC.at));
+       return [...CC.some((CC => CC.name === DC)) && null !== DC ? [DC] : [], ...[...aC, ...PC].map((CC => CC.name))]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L52-L88` → after: `L1669-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1669-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1669-L1676) · [Before (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L52-L88)

```diff
-     function NW(WW, iW, OW) {
-       let mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const EW = WW.wEW(),
-         NW = iW.wEW(),
-         PW = EW[0],
-         LW = EW[1],
-         cW = EW[2],
-         wW = EW[3],
-         tW = EW[4],
-         ZW = EW[5],
-         xW = EW[6],
-         lW = EW[7],
-         AW = EW[8],
-         bW = EW[9],
-         jW = EW[10],
-         UW = EW[11],
- ... (21 more removed lines; see GitHub link above)
+     function PC(CC, DC) {
+       const lC = CC.banned.map((CC => CC.name)),
+         oC = new Set(lC);
+       return {
+         here: aC(CC.here, DC, CC.roles.map((CC => CC.role))),
+         away: CC.away.filter((CC => !oC.has(CC.name))).map((CC => CC.name)),
+         banned: lC
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L92-L93` → after: `L1680-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1680-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1680-L1691) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L92-L93)

```diff
-       let mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       NW(WW, iW, OW.wEW(), mW), EW(OW)
+       const oC = new Set([...CC.here, ...CC.away, ...CC.banned]),
+         aC = PC(DC, lC),
+         AC = DC => {
+           const lC = aC[DC].filter((CC => !oC.has(CC)));
+           for (const CC of lC) oC.add(CC);
+           return [...CC[DC], ...lC]
+         };
+       return {
+         here: AC("here"),
+         away: AC("away"),
+         banned: AC("banned")
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L97-L99` → after: `L1695-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1695-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1695-L1724) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L97-L99)

```diff
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const mW = WW.wEW();
-       iW[OW] = mW[0], iW[OW + 1] = mW[1], iW[OW + 2] = mW[2], iW[OW + 3] = mW[3], iW[OW + 4] = mW[4], iW[OW + 5] = mW[5], iW[OW + 6] = mW[6], iW[OW + 7] = mW[7], iW[OW + 8] = mW[8], iW[OW + 9] = mW[9], iW[OW + 10] = mW[10], iW[OW + 11] = mW[11], iW[OW + 12] = mW[12], iW[OW + 13]  … [truncated]
+       const lC = CC.here.find((CC => CC.name === DC));
+       if (lC) return {
+         section: "here",
+         player: lC
+       };
+       const oC = CC.banned.find((CC => CC.name === DC));
+       if (oC) return {
+         section: "banned",
+         bannedAt: oC.at
+       };
+       const aC = CC.away.find((CC => CC.name === DC));
+       return aC ? {
+         section: "away",
+         player: aC
+       } : {
+         section: "gone"
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L103-L104` → after: `L1728-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1728-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1728-L1743) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L103-L104)

```diff
-       const OW = wW(WW, iW.wEW());
-       return OW && EW(iW), OW
+       if ("banned" === CC.section) return {
+         ...LC,
+         unban: !0
+       };
+       if ("gone" === CC.section) return LC;
+       const {
+         player: lC
+       } = CC, oC = "here" === CC.section, aC = vC(lC), PC = oC && DC && null !== lC.gamemode && lC.can.gamemode;
+       return {
+         gamemode: PC,
+         roles: aC,
+         fixedRole: 0 !== aC.length || "none" === lC.role && !PC ? null : lC.role,
+         kick: oC && lC.can.kick,
+         ban: lC.can.ban,
+         unban: !1
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L108-L162` → after: `L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1747) · [Before (L108-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L108-L162)

```diff
-       const OW = WW.wEW(),
-         mW = OW[0],
-         EW = OW[1],
-         NW = OW[2],
-         PW = OW[3],
-         LW = OW[4],
-         cW = OW[5],
-         wW = OW[6],
-         tW = OW[7],
-         ZW = OW[8],
-         xW = OW[9],
-         lW = OW[10],
-         AW = OW[11],
-         bW = OW[12],
-         jW = OW[13],
-         UW = OW[14],
- ... (39 more removed lines; see GitHub link above)
+       return CC.here.filter((CC => CC.name !== DC && "none" === CC.role && CC.can.kick)).length
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L166` → after: `L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1750) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L166)

```diff
-   38241: (WW, iW, OW) => {
+   38849: (CC, DC, lC) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L168-L174` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1752) · [Before (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L168-L174)

```diff
-       d: () => bW,
-       g: () => AW,
-       j: () => MW,
-       l: () => UW,
-       m: () => ZW,
-       q: () => xW,
-       r: () => lW
+       b: () => cC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L176-L299` → after: `L1754-L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1754-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L1754-L2047) · [Before (L176-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L176-L299)

```diff
-     var mW = OW(38249),
-       EW = OW(38253),
-       NW = OW(38262),
-       PW = OW(38270),
-       LW = OW(38285),
-       cW = OW(38291),
-       wW = OW(38299);
-     const tW = WW => parseInt(WW.toString().replace(/\W/g, ""));
-     class ZW {
-       constructor() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = WW, this.y = iW
-       }
-       toString() {
-         return `{X: ${this.x} Y: ${this.y}}`
- ... (108 more removed lines; see GitHub link above)
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(1929),
+       KC = lC(1700),
+       LC = lC(1572),
+       vC = lC(1581),
+       bC = lC(1431);
+ 
+     function cC(CC) {
+       let {
+         label: DC,
+         icon: lC,
+         placeholder: aC,
+         onSubmit: cC
+       } = CC;
+ ... (278 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L301-L302` → after: `L2049-L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2049-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L2049-L2212) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L301-L302)

```diff
-       scaleToRef(WW, iW) {
-         return iW.x = this.x * WW, iW.y = this.y * WW, iW
+     }
+ 
+     function hC(CC) {
+       let {
+         player: DC,
+         isFriend: lC = !1,
+         status: oC,
+         showLocation: LC = void 0 === oC,
+         jc: cC,
+         onSendFriendRequest: hC,
+         actions: kC,
+         zIndex: QC
+       } = CC;
+       const {
+         t: rC
+       } = (0, aC.E)();
+ ... (148 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L304-L305` → after: `L2214-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2214-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L2214-L2288) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L304-L305)

```diff
-       scaleAndAddToRef(WW, iW) {
-         return iW.x += this.x * WW, iW.y += this.y * WW, iW
+     }
+   },
+   38855: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC,
+       h: () => PC
+     });
+     var oC = lC(191);
+     const aC = new Map;
+ 
+     function PC(CC, DC) {
+       var lC;
+       const oC = null !== (lC = aC.get(CC)) && void 0 !== lC ? lC : new Map;
+       oC.set(DC, Date.now()), aC.set(CC, oC)
+     }
+ 
+ ... (59 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L307-L2733` → after: `L2290-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2290-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L2290-L2292) · [Before (L307-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L307-L2733)

```diff
-       equals(WW) {
-         return WW && this.x === WW.x && this.y === WW.y
-       }
-       equalsWithEpsilon(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mW.e;
-         return WW && (0, LW.WithinEpsilon)(this.x, WW.x, iW) && (0, LW.WithinEpsilon)(this.y, WW.y, iW)
-       }
-       jLW(WW, iW) {
-         return this.x === WW && this.y === iW
-       }
-       floor() {
-         return new ZW(Math.floor(this.x), Math.floor(this.y))
-       }
-       floorToRef(WW) {
-         return WW.x = Math.floor(this.x), WW.y = Math.floor(this.y), WW
-       }
- ... (2411 more removed lines; see GitHub link above)
+       return {
+         ...CC,
+         whitelist: CC.whitelist.filter((CC => !oC(DC, CC)))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2744-L2780` → after: `L2296-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2296-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L2296-L2299) · [Before (L2744-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L2744-L2780)

```diff
-     function MW() {
-       sW || (sW = !0, Object.defineProperties(ZW.prototype, {
-         dimension: {
-           value: [2]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(xW.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(lW.prototype, {
- ... (21 more removed lines; see GitHub link above)
+     function vC(CC, DC) {
+       const lC = [];
+       for (let oC = 0; oC < CC.length; oC += DC) lC.push(CC.slice(oC, oC + DC));
+       return lC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2783` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L2311) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L2783)

```diff
-   38276: (WW, iW, OW) => {
+   39073: (CC, DC, lC) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2785` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L2313) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L2785)

```diff
-       e: () => PW
+       b: () => PC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2787-L2916` → after: `L2315-L2331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2315-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/263.js#L2315-L2331) · [Before (L2787-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/263.js#L2787-L2916)

```diff
-     const mW = "undefined" !== typeof WeakRef;
-     class EW {
-       constructor(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           OW = arguments.length > 2 ? arguments[2] : void 0,
-           mW = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(WW, iW, OW, mW)
-       }
-       initialize(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           OW = arguments.length > 2 ? arguments[2] : void 0,
-           mW = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = WW, this.skipNextObservers = iW, this.target = OW, this.currentTarget = mW, this
-       }
-     }
-     class NW {
- ... (114 more removed lines; see GitHub link above)
+     var oC = lC(81),
+       aC = lC(3564);
+ 
+     function PC() {
+       const CC = (0, aC.h)("lobbyLeaderboardInfo");
+       return (0, oC.useMemo)((() => function(CC) {
+         if (null === CC) return null;
+         const DC = Object.entries(CC),
+           lC = DC.filter((CC => {
+             let [, DC] = CC;
+             return void 0 !== DC
+           }));
+         if (lC.length === DC.length) return CC;
+         const oC = Object.fromEntries(lC),
+           aC = Object.keys(CC).filter((CC => !Object.hasOwn(oC, CC)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${aC.join(", ")}`), oC
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L4)

```diff
-   38372: (WW, iW, OW) => {
+   38983: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L7) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L8-L9)

```diff
-       f: () => bW,
-       j: () => lW
+       h: () => EC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L11-L14` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L9-L26) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L11-L14)

```diff
-     var mW = OW(38253),
-       EW = OW(38249),
-       NW = OW(38285),
-       PW = OW(38299);
+     var oC = lC(3333),
+       aC = lC(1692),
+       PC = lC(81),
+       AC = lC(7668),
+       KC = lC(3183),
+       LC = lC(1438),
+       vC = lC(2215),
+       bC = lC(2186),
+       cC = lC(1700),
+       hC = lC(1312),
+       kC = lC(38991),
+       QC = lC(1214),
+       rC = lC.n(QC),
+       yC = lC(1523),
+       iC = lC(1581),
+       XC = lC(1413),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L16-L22` → after: `L28-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L28-L31) · [Before (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L16-L22)

```diff
-     function LW(WW) {
-       return Math.pow(WW, EW.i)
-     }
- 
-     function cW(WW) {
-       return WW <= .04045 ? .0773993808 * WW : Math.pow(.947867299 * (WW + .055), 2.4)
-     }
+     function xC() {
+       const {
+         t: CC
+       } = (0, hC.E)(), [DC, lC] = (0, PC.useState)(!1), [QC, xC] = (0, PC.useState)(null), [wC, uC] = (0, PC.useState)(1), [jC, SC] = (0, PC.useState)(!1), [BC, sC] = (0, PC.useState)(!1), ZC = (0, PC.useRef)(0), UC = (0, PC.useRef)(!1), TC = (0, PC.useRef)(!1), dC = (0, PC.useRe … [truncated]
```
