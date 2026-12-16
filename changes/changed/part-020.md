# Changed — Bundle Modifications Report (Part 020 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `20 / 83` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 13. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L209-L226` → after: `L16218-L16360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R16218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L16218-L16360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L16218-L16360) · [Before (L209-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L209-L226)

```diff
-         }), [YD, DJ]);
-         const kJ = (0, kD.useCallback)((DD => {
-             if (!TD.current) return;
-             const JD = TD.current.querySelectorAll(".DocsHighlight");
-             if (0 === JD.length) return;
-             const FD = (KD + DD + JD.length) % JD.length;
-             ED(FD), MD(FD)
-           }), [KD]),
-           sJ = (0, kD.useCallback)((DD => {
-             var JD;
-             const FD = null === (JD = fD[DD]) || void 0 === JD ? void 0 : JD.tabStep;
-             FD && FD === vD && (0, SD.e)(FD), DD !== ZD ? (aD(!0), VD(DD), ED(0), TD.current && (TD.current.scrollTop = 0), QD && MD(0)) : aD(!ND)
-           }), [QD, ZD, ND, vD]),
-           UJ = (0, kD.useCallback)((DD => {
-             var JD;
-             const FD = Array.from((null === (JD = TD.current) || void 0 === JD ? void 0 : JD.querySelectorAll(".DocsH2, .DocsH3")) || []).find((JD => {
- ... (2 more removed lines; see GitHub link above)
+         })), {
+           userEvent: "delete.dedent"
+         })), !0)
+       },
+       SJ = [{
+         key: "Alt-ArrowLeft",
+         mac: "Ctrl-ArrowLeft",
+         run: II => aI(II, (JI => zI(II.state, JI, !RI(II)))),
+         shift: II => wJ(II, (JI => zI(II.state, JI, !RI(II))))
+       }, {
+         key: "Alt-ArrowRight",
+         mac: "Ctrl-ArrowRight",
+         run: II => aI(II, (JI => zI(II.state, JI, RI(II)))),
+         shift: II => wJ(II, (JI => zI(II.state, JI, RI(II))))
+       }, {
+         key: "Alt-ArrowUp",
+ ... (127 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L228-L252` → after: `L16362-L16628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R16362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L16362-L16628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L16362-L16628) · [Before (L228-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L228-L252)

```diff
-             FD && FD.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
-             })
-           }), [TD]),
-           xJ = (0, kD.useCallback)((DD => {
-             var JD, FD;
-             const kD = null !== (JD = null === (FD = bD.current) || void 0 === FD ? void 0 : FD.clientWidth) && void 0 !== JD ? JD : window.innerWidth,
-               sD = Math.max(120, kD - 200);
-             return Math.min(Math.max(DD, 120), sD)
-           }), []),
-           dJ = (0, kD.useCallback)((() => {
-             var DD;
-             oD.current && (oD.current = !1, null === (DD = bD.current) || void 0 === DD || DD.classList.remove("DocsSidebarResizing"))
-           }), []),
-           uJ = (0, kD.useCallback)((DD => {
- ... (9 more removed lines; see GitHub link above)
+           return mI.changes.empty || iI(JI.update(mI, {
+             userEvent: "indent"
+           })), !0
+         }
+       }, {
+         key: "Shift-Mod-k",
+         run: II => {
+           if (II.state.readOnly) return !1;
+           let {
+             state: JI
+           } = II, iI = JI.changes(bJ(JI).map((II => {
+             let {
+               from: iI,
+               to: pI
+             } = II;
+             return iI > 0 ? iI-- : pI < JI.doc.length && pI++, {
+ ... (251 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L254-L264` → after: `L16630-L16768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R16630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L16630-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L16630-L16768) · [Before (L254-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L254-L264)

```diff
-           return window.addEventListener("mousemove", JD), window.addEventListener("mouseup", dJ), () => {
-             window.removeEventListener("mousemove", JD), window.removeEventListener("mouseup", dJ), null === DD || void 0 === DD || DD.classList.remove("DocsSidebarResizing")
-           }
-         }), [xJ, dJ]);
-         const pJ = (0, kD.useCallback)((DD => {
-           if (DD) {
-             const [JD, FD] = DD.slice(1).split("-");
-             FD && (gD.current = {
-               docId: JD,
-               subsection: FD
-             }), JD && sJ(JD)
+             let iI = II.from,
+               pI = JI.doc.lineAt(iI),
+               rI = iI == pI.from ? iI - 1 : (0, EI.Q)(pI.text, iI - pI.from, !1) + pI.from,
+               mI = iI == pI.to ? iI + 1 : (0, EI.Q)(pI.text, iI - pI.from, !0) + pI.from;
+             return {
+               changes: {
+                 from: rI,
+                 to: mI,
+                 insert: JI.doc.slice(iI, mI).append(JI.doc.slice(rI, iI))
+               },
+               range: EI.k.cursor(mI)
+             }
+           }));
+           return !pI.changes.empty && (iI(JI.update(pI, {
+             scrollIntoView: !0,
+             userEvent: "move.character"
+ ... (123 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L266-L277` → after: `L16770-L16846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R16770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L16770-L16846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L16770-L16846) · [Before (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L266-L277)

```diff
-         }), [sJ]);
-         (0, kD.useEffect)((() => {
-           const DD = gD.current;
-           DD && ZD === DD.docId && (setTimeout((() => {
-             UJ(DD.subsection)
-           }), 0), gD.current = null)
-         })), (0, kD.useEffect)((() => {
-           if (!TD.current) return;
-           TD.current.querySelectorAll("a.DocsAnchor").forEach((DD => {
-             DD.addEventListener("click", (JD => {
-               JD.preventDefault(), pJ(DD.dataset.id)
-             }))
+         }
+       }, {
+         dark: !0
+       }),
+       ki = wI.c.define([{
+         tag: RJ.n.keyword,
+         color: ri
+       }, {
+         tag: [RJ.n.name, RJ.n.deleted, RJ.n.character, RJ.n.propertyName, RJ.n.macroName],
+         color: UJ
+       }, {
+         tag: [RJ.n.function(RJ.n.variableName), RJ.n.labelName],
+         color: Ii
+       }, {
+         tag: [RJ.n.color, RJ.n.constant(RJ.n.name), RJ.n.standard(RJ.n.name)],
+         color: ii
+ ... (61 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L279-L421` → after: `L16848-L17010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R16848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L16848-L17010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L16848-L17010) · [Before (L279-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L279-L421)

```diff
-         }), [ZD, pJ]);
-         const zJ = Object.values(fD).find((DD => (null === DD || void 0 === DD ? void 0 : DD.pageStep) === vD));
-         return (0, eD.jsx)(LD.f, {
-           tutorial: "docsOverview",
-           step: null !== (nD = null === zJ || void 0 === zJ ? void 0 : zJ.pageStep) && void 0 !== nD ? nD : "docsPanel",
-           text: WD(null !== (qD = null === zJ || void 0 === zJ ? void 0 : zJ.pageText) && void 0 !== qD ? qD : "codeEditor:tutorialDocsPanel"),
-           enabled: CD,
-           placement: "left",
-           onPrevious: zJ ? void 0 : cD,
-           children: (0, eD.jsxs)("div", {
-             className: "DocsPanel",
-             ref: bD,
-             children: [(0, eD.jsx)("div", {
-               className: "DocsPanelHeader",
-               "data-panel-drag": !0,
-               children: (0, eD.jsx)("span", {
- ... (127 more removed lines; see GitHub link above)
+         }
+       }
+       cancel() {
+         this.isCancelled = !0, this.callbacks.length = 0
+       }
+       reset() {
+         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
+       }
+       get isDone() {
+         return this.isCancelled || this.isTimeExhausted
+       }
+     }
+     class Li {
+       constructor() {
+         this.interval = null, this.latches = new Set
+       }
+ ... (147 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L423` → after: `L17012-L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R17012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L17012-L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L17012-L17228) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L423)

```diff
-       }))
+       }), [kI, uI, eI, PI, DI, LI, XI, HI, qI, hI, ZI, KI, yI, pI, MI]), (0, mI.useEffect)((() => {
+         if (void 0 !== JI) {
+           var II = NI ? NI.state.doc.toString() : "";
+           if (NI && JI !== II) {
+             var iI = () => {
+               NI && JI !== NI.state.doc.toString() && NI.dispatch({
+                 changes: {
+                   from: 0,
+                   to: NI.state.doc.toString().length,
+                   insert: JI || ""
+                 },
+                 annotations: [Hi.of(!0)]
+               })
+             };
+             WI.current && !WI.current.isDone ? GI.current = iI : iI()
+           }
+ ... (201 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L6)

```diff
-   55808: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       openSeasonPassRewardsCreditedPopup: () => xD
+   56141: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => HJ,
+       h: () => bI,
+       ChangeSet: () => WI,
+       i: () => AJ,
+       k: () => TI,
+       l: () => GJ,
+       n: () => OI,
+       o: () => VI,
+       r: () => rJ,
+       v: () => TJ,
+       u: () => dJ,
+       w: () => oJ,
+       x: () => ZJ,
+       z: () => zI,
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L20` → after: `L30-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L30-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/371.js#L30-L1495) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/371.js#L8-L20)

```diff
-     var kD = FD(1748),
-       sD = FD(1755),
-       UD = FD(1349);
- 
-     function xD(DD) {
-       kD.NotificationProvider.showCustomPopup({
-         body: JD => (0, UD.jsx)(sD.g, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: JD
+     let pI = [],
+       rI = [];
+ 
+     function mI(II) {
+       if (II < 768) return !1;
+       for (let JI = 0, iI = pI.length;;) {
+         let mI = JI + iI >> 1;
+         if (II < pI[mI]) iI = mI;
+         else {
+           if (!(II >= rI[mI])) return !0;
+           JI = mI + 1
+         }
+         if (JI == iI) return !1
+       }
+     }
+ 
+ ... (1450 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L22-L36` → after: `L1497-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L1497-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/371.js#L1497-L2145) · [Before (L22-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/371.js#L22-L36)

```diff
-           children: (0, UD.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: DD.map((DD => {
-               let {
-                 name: JD,
-                 amount: FD
-               } = DD;
-               return (0, UD.jsx)("li", {
-                 children: `+${FD.toLocaleString()} ${JD}`
-               }, JD)
-             }))
-           })
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
+           range: TI.cursor(JI.from + II.length)
+         })))
+       }
+       changeByRange(II) {
+         let JI = this.selection,
+           iI = II(JI.Lk[0]),
+           pI = this.changes(iI.changes),
+           rI = [iI.range],
+           mI = NJ(iI.effects);
+         for (let EI = 1; EI < JI.Lk.length; EI++) {
+           let iI = II(JI.Lk[EI]),
+             gI = this.changes(iI.changes),
+             wI = gI.map(pI);
+           for (let II = 0; II < EI; II++) rI[II] = rI[II].map(wI);
+           let MI = pI.mapDesc(gI, !0);
+           rI.push(iI.range.map(MI)), pI = pI.compose(wI), mI = ZJ.mapEffects(mI, wI).concat(ZJ.mapEffects(NJ(iI.effects), MI))
+ ... (633 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/372.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/372.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659)

#### 1. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/372.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/372.js#L4)

```diff
-   55819: (DD, JD, FD) => {
+   56218: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/372.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/372.js#L6)

```diff
-       ensureLocalBloxdTypes: () => GD
+       b: () => pI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L108` → after: `L8-L7380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L8-L7380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L7380) · [Before (L8-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L108)

```diff
-     var kD = FD(7511),
-       sD = FD(55524),
-       UD = FD(55517),
-       xD = FD(42277),
-       dD = FD(42287),
-       uD = FD(42301);
-     const pD = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
- 
-     function zD(DD) {
-       return DD.replace(/^\//, "")
-     }
- 
-     function jD(DD) {
- ... (85 more removed lines; see GitHub link above)
+     const pI = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (7357 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/373.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/373.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35)

#### 1. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/373.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/373.js#L4)

```diff
-   56019: (DD, JD, FD) => {
+   56224: (II, JI, iI) => {
+     function pI() {
+       return pI = Object.assign ? Object.assign.bind() : function(II) {
+         for (var JI = 1; JI < arguments.length; JI++) {
+           var iI = arguments[JI];
+           for (var pI in iI)({}).hasOwnProperty.call(iI, pI) && (II[pI] = iI[pI])
+         }
+         return II
+       }, pI.apply(null, arguments)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/373.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/373.js#L6)

```diff
-       d: () => pD
+       e: () => kI,
+       i: () => gI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L57` → after: `L18-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L18-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/373.js#L18-L76) · [Before (L8-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/373.js#L8-L57)

```diff
-     var kD = FD(43276),
-       sD = FD(43292),
-       UD = FD(43271),
-       xD = FD(43283),
-       dD = FD(43340);
-     class uD {
-       constructor(DD, JD, FD, kD) {
-         this.name = DD, this.worldAxisForNormal = JD, this.worldAxisForFileX = FD, this.worldAxisForFileY = kD
-       }
-     }
-     class pD {
-       static _NearestPow2Floor(DD) {
-         return DD <= 1 ? 1 : 1 << Math.floor(Math.log2(DD))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(DD) {
-         if (!DD.isCube) return null;
- ... (34 more removed lines; see GitHub link above)
+     var rI = !1;
+     try {
+       rI = "undefined" !== typeof localStorage
+     } catch (PI) {}
+     var mI = "undefined" !== typeof process,
+       EI = rI && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || mI && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(II) {
+         return ""
+       };
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L59` → after: `L78-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L78-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/373.js#L78-L158) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/373.js#L59)

```diff
-             DD(this.ConvertCubeMapToSphericalPolynomial(tD))
+           return DI
+         }(II, JI, EI, iI, mI),
+         wI = gI.languageServiceHost,
+         MI = gI.updateFile,
+         xI = gI.deleteFile,
+         kI = iI.createLanguageService(wI),
+         PI = kI.getCompilerOptionsDiagnostics();
+       if (PI.length) {
+         var DI = eI(II, rI, iI);
+         throw new Error(iI.formatDiagnostics(PI, DI.compilerHost))
+       }
+       return {
+         name: "vfs",
+         sys: II,
+         languageService: kI,
+         getSourceFile: function(II) {
+ ... (65 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L61-L84` → after: `L160-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L160-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/373.js#L160-L218) · [Before (L61-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/373.js#L61-L84)

```diff
-         }))
-       }
-       static _AreaElement(DD, JD) {
-         return Math.atan2(DD * JD, Math.sqrt(DD * DD + JD * JD + 1))
-       }
-       static _DownsampleFace(DD, JD, FD, kD) {
-         const sD = DD instanceof Float32Array ? DD : Float32Array.from(DD),
-           UD = FD * FD * kD,
-           xD = new Float32Array(UD),
-           dD = JD / FD,
-           uD = 1 / (dD * dD);
-         for (let zD = 0; zD < FD; zD++) {
-           const DD = Math.floor(zD * dD),
-             UD = Math.floor((zD + 1) * dD);
-           for (let pD = 0; pD < FD; pD++) {
-             const jD = Math.floor(pD * dD),
- ... (8 more removed lines; see GitHub link above)
+         })),
+         exit: function() {
+           return wI("exit")
+         },
+         fileExists: MI("fileExists", (function(JI) {
+           return II.has(JI) || II.has(xI(JI))
+         })),
+         getCurrentDirectory: function() {
+           return "/"
+         },
+         getDirectories: function() {
+           return []
+         },
+         getExecutingFilePath: function() {
+           return wI("getExecutingFilePath")
+         },
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L86-L429` → after: `L220-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L220-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/373.js#L220-L230) · [Before (L86-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/373.js#L86-L429)

```diff
-         }
-         if (DD instanceof Float32Array) return xD;
-         const pD = new(0, DD.constructor)(UD);
-         for (let zD = 0; zD < UD; zD++) pD[zD] = xD[zD] + .5 | 0;
-         return pD
-       }
-       static ConvertCubeMapToSphericalPolynomial(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const FD = JD > 0 ? this._NearestPow2Floor(JD) : 0;
-         if (FD > 0 && DD.size > FD) {
-           const JD = 5 === DD.format ? 4 : 3,
-             kD = ["right", "left", "up", "down", "front", "back"],
-             sD = {};
-           for (const UD of kD) sD[UD] = this._DownsampleFace(DD[UD], DD.size, FD, JD);
-           DD = {
-             ...DD,
- ... (328 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(JI) {
+           var iI = rI.has(JI.fileName);
+           return II.writeFile(JI.fileName, JI.text), rI.set(JI.fileName, JI), iI
+         },
+         deleteFile: function(JI) {
+           var iI = rI.has(JI.fileName);
+           return rI.delete(JI.fileName), II.deleteFile(JI.fileName), iI
+         }
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/374.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/374.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936)

#### 1. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L2)

```diff
- export const ids = [373, 374];
+ export const ids = [374];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L18` → after: `L4-L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L4-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L2289) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L18)

```diff
-   56028: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       _DDSTextureLoader: () => UD
-     });
-     var kD = FD(43271),
-       sD = FD(56012);
-     class UD {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(DD, JD, FD, UD) {
-         const xD = JD.vG();
-         let dD, uD = !1,
-           pD = 1e3;
-         if (Array.isArray(DD))
+   56242: (II, JI, iI) => {
+     var pI = "/index.js",
+       rI = {};
+     (II => {
+       var JI = Object.defineProperty,
+         rI = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (II, iI) => {
+           for (var pI in iI) JI(II, pI, {
+             get: iI[pI],
+             enumerable: !0
+           })
+         }),
+         mI = {};
+       rI(mI, {
+         ANONYMOUS: () => R9,
+         AccessFlags: () => Mm,
+         AssertionLevel: () => Zi,
+ ... (2270 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L21-L24` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2337) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L21-L24)

```diff
-             dD = sD.DDSTools.GetDDSInfo(FD), JD.width = dD.width, JD.height = dD.height, uD = (dD.isRGB || dD.isLuminance || dD.mipmapCount > 1) && JD.generateMipMaps, xD._unpackFlipY(dD.isCompressed), sD.DDSTools.UploadDDSLevels(xD, JD, FD, dD, uD, 6, -1, kD), dD.isFourCC || 1 ! … [truncated]
-           } else {
-             const UD = DD;
-             dD = sD.DDSTools.GetDDSInfo(UD), JD.width = dD.width, JD.height = dD.height, FD && (dD.sphericalPolynomial = new kD.c), uD = (dD.isRGB || dD.isLuminance || dD.mipmapCount > 1) && JD.generateMipMaps, xD._unpackFlipY(dD.isCompressed), sD.DDSTools.UploadDDSLevels(xD, JD, … [truncated]
+             if (JI(iI, pI)) return iI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L34-L84` → after: `L2340-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2340-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2340-L2395) · [Before (L34-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L34-L84)

```diff
-       loadData(DD, JD, FD) {
-         const kD = sD.DDSTools.GetDDSInfo(DD),
-           UD = (kD.isRGB || kD.isLuminance || kD.mipmapCount > 1) && JD.generateMipMaps && Math.max(kD.width, kD.height) >> kD.mipmapCount - 1 === 1;
-         FD(kD.width, kD.height, UD, kD.isFourCC, (() => {
-           sD.DDSTools.UploadDDSLevels(JD.vG(), JD, DD, kD, UD, 1)
-         }))
-       }
-     }
-   },
-   56019: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => pD
-     });
-     var kD = FD(43276),
-       sD = FD(43292),
-       UD = FD(43271),
- ... (35 more removed lines; see GitHub link above)
+ 
+       function ZI(II, JI, iI) {
+         if (void 0 !== II)
+           for (let pI = iI ?? II.length - 1; pI >= 0; pI--) {
+             const iI = II[pI];
+             if (JI(iI, pI)) return iI
+           }
+       }
+ 
+       function KI(II, JI, iI) {
+         if (void 0 === II) return -1;
+         for (let pI = iI ?? 0; pI < II.length; pI++)
+           if (JI(II[pI], pI)) return pI;
+         return -1
+       }
+ 
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L86-L100` → after: `L2397-L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2397-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2397-L2406) · [Before (L86-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L86-L100)

```diff
-             const tD = {
-               size: jD,
-               right: UD,
-               left: sD,
-               up: xD,
-               down: uD,
-               front: pD,
-               back: zD,
-               format: 5,
-               type: sD instanceof Float32Array ? 1 : 0,
-               gammaSpace: yD
-             };
-             DD(this.ConvertCubeMapToSphericalPolynomial(tD))
-           }))
-         }))
+             return rI
+           }
+         }
+         return II
+       }
+ 
+       function NI(II, JI) {
+         let iI = 0;
+         for (let pI = 0; pI < II.length; pI++) JI(II[pI], pI, II) && (II[iI] = II[pI], iI++);
+         II.length = iI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L102-L103` → after: `L2408-L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2408-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2408-L2410) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L102-L103)

```diff
-       static _AreaElement(DD, JD) {
-         return Math.atan2(DD * JD, Math.sqrt(DD * DD + JD * JD + 1))
+ 
+       function AI(II) {
+         II.length = 0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L105-L122` → after: `L2412-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2412-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2412-L2434) · [Before (L105-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L105-L122)

```diff
-       static _DownsampleFace(DD, JD, FD, kD) {
-         const sD = DD instanceof Float32Array ? DD : Float32Array.from(DD),
-           UD = FD * FD * kD,
-           xD = new Float32Array(UD),
-           dD = JD / FD,
-           uD = 1 / (dD * dD);
-         for (let zD = 0; zD < FD; zD++) {
-           const DD = Math.floor(zD * dD),
-             UD = Math.floor((zD + 1) * dD);
-           for (let pD = 0; pD < FD; pD++) {
-             const jD = Math.floor(pD * dD),
-               tD = Math.floor((pD + 1) * dD),
-               eD = (zD * FD + pD) * kD;
-             for (let FD = 0; FD < kD; FD++) {
-               let dD = 0;
-               for (let xD = DD; xD < UD; xD++)
- ... (2 more removed lines; see GitHub link above)
+ 
+       function VI(II, JI) {
+         let iI;
+         if (void 0 !== II) {
+           iI = [];
+           for (let pI = 0; pI < II.length; pI++) iI.push(JI(II[pI], pI))
+         }
+         return iI
+       }
+ 
+       function* bI(II, JI) {
+         for (const iI of II) yield JI(iI)
+       }
+ 
+       function WI(II, JI) {
+         if (void 0 !== II)
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L131-L142` → after: `L2448-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2448-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2448-L2482) · [Before (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L131-L142)

```diff
-       static ConvertCubeMapToSphericalPolynomial(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const FD = JD > 0 ? this._NearestPow2Floor(JD) : 0;
-         if (FD > 0 && DD.size > FD) {
-           const JD = 5 === DD.format ? 4 : 3,
-             kD = ["right", "left", "up", "down", "front", "back"],
-             sD = {};
-           for (const UD of kD) sD[UD] = this._DownsampleFace(DD[UD], DD.size, FD, JD);
-           DD = {
-             ...DD,
-             ...sD,
-             size: FD
+ 
+       function jI(II, JI) {
+         let iI;
+         if (void 0 !== II)
+           for (let pI = 0; pI < II.length; pI++) {
+             const rI = JI(II[pI], pI);
+             rI && (iI = ii(rI) ? uJ(iI, rI) : gJ(iI, rI))
+           }
+         return iI ?? MI
+       }
+ 
+       function oI(II, JI) {
+         const iI = [];
+         if (void 0 !== II)
+           for (let pI = 0; pI < II.length; pI++) {
+             const rI = JI(II[pI], pI);
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L145-L223` → after: `L2494-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2494-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2494-L2539) · [Before (L145-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L145-L223)

```diff
-         const kD = new UD.b;
-         let uD = 0;
-         const pD = 2 / DD.size,
-           zD = pD,
-           jD = .5 * pD,
-           tD = jD - 1;
-         for (let UD = 0; UD < 6; UD++) {
-           const JD = this._FileFaces[UD],
-             FD = DD[JD.name];
-           let eD = tD;
-           const yD = 5 === DD.format ? 4 : 3;
-           for (let UD = 0; UD < DD.size; UD++) {
-             let hD = tD;
-             for (let zD = 0; zD < DD.size; zD++) {
-               const tD = JD.worldAxisForFileX.scale(hD).add(JD.worldAxisForFileY.scale(eD)).add(JD.worldAxisForNormal);
-               tD.normalize();
- ... (63 more removed lines; see GitHub link above)
+         return iI
+       }
+ 
+       function SI(II, JI) {
+         const iI = [];
+         if (void 0 !== II)
+           for (let pI = 0; pI < II.length; pI++) {
+             const rI = JI(II[pI], pI);
+             void 0 !== rI && iI.push(rI)
+           }
+         return iI
+       }
+ 
+       function* TI(II, JI) {
+         for (const iI of II) {
+           const II = JI(iI);
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L225-L227` → after: `L2541-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2541-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2541-L2543) · [Before (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L225-L227)

```diff
-             if (2 === UD) {
-               xD = 1;
-               break
+             if (gI < wI) {
+               const JI = iI(II.slice(gI, wI), mI, gI, wI);
+               JI && pI.push(JI), gI = wI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L230-L240` → after: `L2548-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2548-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2548-L2564) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L230-L240)

```diff
-         return {
-           width: JD[4],
-           height: JD[3],
-           mipmapCount: kD,
-           isFourCC: 4 === (4 & JD[20]),
-           isRGB: 64 === (64 & JD[20]),
-           isLuminance: (JD[20] & uD) === uD,
-           isCube: 512 === (512 & JD[28]),
-           isCompressed: sD === zD || sD === jD || sD === tD,
-           dxgiFormat: UD,
-           textureType: xD
+         return pI
+       }
+ 
+       function RI(II, JI) {
+         if (void 0 === II) return;
+         const iI = new Map;
+         return II.forEach(((II, pI) => {
+           const [rI, mI] = JI(pI, II);
+           iI.set(rI, mI)
+         })), iI
+       }
+ 
+       function QI(II, JI) {
+         if (void 0 !== II) {
+           if (void 0 === JI) return II.length > 0;
+           for (let iI = 0; iI < II.length; iI++)
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L243-L251` → after: `L2568-L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2568-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2568-L2579) · [Before (L243-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L243-L251)

```diff
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
-         const dD = new Float32Array(kD),
-           uD = new Uint16Array(sD, FD);
-         let pD = 0;
-         for (let zD = 0; zD < JD; zD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = 4 * (JD + zD * DD);
-             dD[pD] = (0, xD.c)(uD[FD]), dD[pD + 1] = (0, xD.c)(uD[FD + 1]), dD[pD + 2] = (0, xD.c)(uD[FD + 2]), yD.StoreLODInAlphaChannel ? dD[pD + 3] = UD : dD[pD + 3] = (0, xD.c)(uD[FD + 3]), pD += 4
-           }
+ 
+       function UI(II, JI, iI) {
+         let pI;
+         for (let rI = 0; rI < II.length; rI++) JI(II[rI]) ? pI = void 0 === pI ? rI : pI : void 0 !== pI && (iI(pI, rI), pI = void 0);
+         void 0 !== pI && iI(pI, II.length)
+       }
+ 
+       function lI(II, JI) {
+         return void 0 === JI || 0 === JI.length ? II : void 0 === II || 0 === II.length ? JI : [...II, ...JI]
+       }
+ 
+       function vI(II, JI) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L254-L263` → after: `L2582-L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2582-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2582-L2605) · [Before (L254-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L254-L263)

```diff
-       static _GetHalfFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
-         if (yD.StoreLODInAlphaChannel) {
-           const dD = new Uint16Array(kD),
-             uD = new Uint16Array(sD, FD);
-           let pD = 0;
-           for (let FD = 0; FD < JD; FD++)
-             for (let JD = 0; JD < DD; JD++) {
-               const kD = 4 * (JD + FD * DD);
-               dD[pD] = uD[kD], dD[pD + 1] = uD[kD + 1], dD[pD + 2] = uD[kD + 2], dD[pD + 3] = (0, xD.g)(UD), pD += 4
-             }
+ 
+       function zI(II) {
+         return II.map(vI)
+       }
+ 
+       function BI(II, JI, iI) {
+         const pI = zI(II);
+         ! function(II, JI, iI) {
+           JI.sort(((JI, pI) => iI(II[JI], II[pI]) || Ci(JI, pI)))
+         }(II, pI, iI);
+         let rI = II[pI[0]];
+         const mI = [pI[0]];
+         for (let EI = 1; EI < pI.length; EI++) {
+           const iI = pI[EI],
+             gI = II[iI];
+           JI(rI, gI) || (mI.push(iI), rI = gI)
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L266` → after: `L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2625) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L266)

```diff
-         return new Uint16Array(sD, FD, kD)
+         return !!rI && (II.splice(mI, 0, JI), !0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L268-L276` → after: `L2627-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2627-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2627-L2640) · [Before (L268-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L268-L276)

```diff
-       static _GetFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
-         if (yD.StoreLODInAlphaChannel) {
-           const xD = new Float32Array(kD),
-             dD = new Float32Array(sD, FD);
-           let uD = 0;
-           for (let FD = 0; FD < JD; FD++)
-             for (let JD = 0; JD < DD; JD++) {
-               const kD = 4 * (JD + FD * DD);
-               xD[uD] = dD[kD], xD[uD + 1] = dD[kD + 1], xD[uD + 2] = dD[kD + 2], xD[uD + 3] = UD, uD += 4
+ 
+       function pJ(II, JI, iI) {
+         return function(II, JI) {
+           if (0 === II.length) return MI;
+           let iI = II[0];
+           const pI = [iI];
+           for (let rI = 1; rI < II.length; rI++) {
+             const mI = II[rI];
+             switch (JI(mI, iI)) {
+               case !0:
+               case 0:
+                 continue;
+               case -1:
+                 return hp.fail("Array is unsorted.")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L279-L280` → after: `L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2645) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L279-L280)

```diff
-         }
-         return new Float32Array(sD, FD, kD)
+         }(eJ(II, JI), iI ?? JI ?? Wi)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L282-L288` → after: `L2647-L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2647-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2647-L2654) · [Before (L282-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L282-L288)

```diff
-       static _GetFloatAsHalfFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
-         const dD = new Uint16Array(kD),
-           uD = new Float32Array(sD, FD);
-         let pD = 0;
-         for (let zD = 0; zD < JD; zD++)
-           for (let JD = 0; JD < DD; JD++) dD[pD] = (0, xD.g)(uD[pD]), dD[pD + 1] = (0, xD.g)(uD[pD + 1]), dD[pD + 2] = (0, xD.g)(uD[pD + 2]), yD.StoreLODInAlphaChannel ? dD[pD + 3] = (0, xD.g)(UD) : dD[pD + 3] = (0, xD.g)(uD[pD + 3]), pD += 4;
-         return dD
+ 
+       function rJ(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ki;
+         if (void 0 === II || void 0 === JI) return II === JI;
+         if (II.length !== JI.length) return !1;
+         for (let pI = 0; pI < II.length; pI++)
+           if (!iI(II[pI], JI[pI], pI)) return !1;
+         return !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L290-L297` → after: `L2656-L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2656-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2656-L2662) · [Before (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L290-L297)

```diff
-       static _GetFloatAsUIntRGBAArrayBuffer(DD, JD, FD, sD, UD, xD) {
-         const dD = new Uint8Array(sD),
-           uD = new Float32Array(UD, FD);
-         let pD = 0;
-         for (let zD = 0; zD < JD; zD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = 4 * (JD + zD * DD);
-             dD[pD] = 255 * (0, kD.c)(uD[FD]), dD[pD + 1] = 255 * (0, kD.c)(uD[FD + 1]), dD[pD + 2] = 255 * (0, kD.c)(uD[FD + 2]), yD.StoreLODInAlphaChannel ? dD[pD + 3] = xD : dD[pD + 3] = 255 * (0, kD.c)(uD[FD + 3]), pD += 4
+ 
+       function mJ(II) {
+         let JI;
+         if (void 0 !== II)
+           for (let iI = 0; iI < II.length; iI++) {
+             const pI = II[iI];
+             (JI ?? !pI) && (JI ?? (JI = II.slice(0, iI)), pI && JI.push(pI))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L299` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2664) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L299)

```diff
-         return dD
+         return JI ?? II
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L301-L308` → after: `L2666-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2666-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2666-L2679) · [Before (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L301-L308)

```diff
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(DD, JD, FD, sD, UD, dD) {
-         const uD = new Uint8Array(sD),
-           pD = new Uint16Array(UD, FD);
-         let zD = 0;
-         for (let jD = 0; jD < JD; jD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = 4 * (JD + jD * DD);
-             uD[zD] = 255 * (0, kD.c)((0, xD.c)(pD[FD])), uD[zD + 1] = 255 * (0, kD.c)((0, xD.c)(pD[FD + 1])), uD[zD + 2] = 255 * (0, kD.c)((0, xD.c)(pD[FD + 2])), yD.StoreLODInAlphaChannel ? uD[zD + 3] = dD : uD[zD + 3] = 255 * (0, kD.c)((0, xD.c)(pD[FD + 3])), zD += 4
+ 
+       function EJ(II, JI, iI) {
+         if (!JI || !II || 0 === JI.length || 0 === II.length) return JI;
+         const pI = [];
+         II: for (let rI = 0, mI = 0; mI < JI.length; mI++) {
+           mI > 0 && hp.assertGreaterThanOrEqual(iI(JI[mI], JI[mI - 1]), 0);
+           JI: for (const EI = rI; rI < II.length; rI++) switch (rI > EI && hp.assertGreaterThanOrEqual(iI(II[rI], II[rI - 1]), 0), iI(JI[mI], II[rI])) {
+             case -1:
+               pI.push(JI[mI]);
+               continue II;
+             case 0:
+               continue II;
+             case 1:
+               continue JI
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L312-L320` → after: `L2684-L2701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2684-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2684-L2701) · [Before (L312-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L312-L320)

```diff
-       static _GetRGBAArrayBuffer(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-         const pD = new Uint8Array(kD),
-           zD = new Uint8Array(sD, FD);
-         let jD = 0;
-         for (let tD = 0; tD < JD; tD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = 4 * (JD + tD * DD);
-             pD[jD] = zD[FD + UD], pD[jD + 1] = zD[FD + xD], pD[jD + 2] = zD[FD + dD], pD[jD + 3] = zD[FD + uD], jD += 4
-           }
+ 
+       function gJ(II, JI) {
+         return void 0 === JI ? II : void 0 === II ? [JI] : (II.push(JI), II)
+       }
+ 
+       function wJ(II, JI) {
+         return void 0 === II ? JI : void 0 === JI ? II : ii(II) ? ii(JI) ? lI(II, JI) : gJ(II, JI) : ii(JI) ? gJ(JI, II) : [II, JI]
+       }
+ 
+       function MJ(II, JI) {
+         return JI < 0 ? II.length + JI : JI
+       }
+ 
+       function uJ(II, JI, iI, pI) {
+         if (void 0 === JI || 0 === JI.length) return II;
+         if (void 0 === II) return JI.slice(iI, pI);
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L323-L324` → after: `L2704-L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2704-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2704-L2706) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L323-L324)

```diff
-       static _ExtractLongWordOrder(DD) {
-         return 0 === DD || 255 === DD || -16777216 === DD ? 0 : 1 + yD._ExtractLongWordOrder(DD >> 8)
+ 
+       function xJ(II, JI, iI) {
+         return !cI(II, JI, iI) && (II.push(JI), !0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L326-L333` → after: `L2708-L2792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2708-L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2708-L2792) · [Before (L326-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L326-L333)

```diff
-       static _GetRGBArrayBuffer(DD, JD, FD, kD, sD, UD, xD, dD) {
-         const uD = new Uint8Array(kD),
-           pD = new Uint8Array(sD, FD);
-         let zD = 0;
-         for (let jD = 0; jD < JD; jD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = 3 * (JD + jD * DD);
-             uD[zD] = pD[FD + UD], uD[zD + 1] = pD[FD + xD], uD[zD + 2] = pD[FD + dD], zD += 3
+ 
+       function kJ(II, JI, iI) {
+         return void 0 !== II ? (xJ(II, JI, iI), II) : [JI]
+       }
+ 
+       function eJ(II, JI) {
+         return 0 === II.length ? MI : II.slice().sort(JI)
+       }
+ 
+       function* PJ(II) {
+         for (let JI = II.length - 1; JI >= 0; JI--) yield II[JI]
+       }
+ 
+       function DJ(II, JI, iI, pI) {
+         for (; iI < pI;) {
+           if (II[iI] !== JI[iI]) return !1;
+ ... (69 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L335` → after: `L2794-L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2794-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2794-L2795) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L335)

```diff
-         return uD
+         }
+         return ~mI
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L337-L344` → after: `L2797-L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2797-L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2797-L2806) · [Before (L337-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L337-L344)

```diff
-       static _GetLuminanceArrayBuffer(DD, JD, FD, kD, sD) {
-         const UD = new Uint8Array(kD),
-           xD = new Uint8Array(sD, FD);
-         let dD = 0;
-         for (let uD = 0; uD < JD; uD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = JD + uD * DD;
-             UD[dD] = xD[FD], dD++
+ 
+       function AJ(II, JI, iI, pI, rI) {
+         if (II && II.length > 0) {
+           const mI = II.length;
+           if (mI > 0) {
+             let EI = void 0 === pI || pI < 0 ? 0 : pI;
+             const gI = void 0 === rI || EI + rI > mI - 1 ? mI - 1 : EI + rI;
+             let wI;
+             for (arguments.length <= 2 ? (wI = II[EI], EI++) : wI = iI; EI <= gI;) wI = JI(wI, II[EI], EI), EI++;
+             return wI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L348-L390` → after: `L2811-L122891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2811-L122891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L2811-L122891) · [Before (L348-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L348-L390)

```diff
-       static UploadDDSLevels(DD, JD, FD, kD, xD, uD) {
-         let pD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           hD = arguments.length > 7 ? arguments[7] : void 0,
-           rD = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           GD = null;
-         kD.sphericalPolynomial && (GD = []);
-         const BD = !!DD.getCaps().s3tc;
-         JD.generateMipMaps = xD;
-         const LD = new Int32Array(FD.buffer, FD.byteOffset, 31);
-         let SD, fD, nD, qD, ID, cD, CD, ZD = 0,
-           VD = 0,
-           bD = 1;
-         if (542327876 !== LD[0]) return void sD.b.Error("Invalid magic number in DDS header");
-         if (!kD.isFourCC && !kD.isRGB && !kD.isLuminance) return void sD.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (kD.isCompressed && !BD) return void sD.b.Error("Compressed textures are not supported on this platform.");
-         let TD = LD[22];
- ... (27 more removed lines; see GitHub link above)
+       var VJ = Object.prototype.hasOwnProperty;
+ 
+       function bJ(II, JI) {
+         return VJ.call(II, JI)
+       }
+ 
+       function WJ(II, JI) {
+         return VJ.call(II, JI) ? II[JI] : void 0
+       }
+ 
+       function GJ(II) {
+         const JI = [];
+         for (const iI in II) VJ.call(II, iI) && JI.push(iI);
+         return JI
+       }
+ 
+ ... (120065 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L392-L393` → after: `L122893-L124107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R122893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L122893-L124107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L122893-L124107) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L392-L393)

```diff
-               case 88:
-                 kD.isRGB = !0, kD.isFourCC = !1, TD = 32, DD = !0
+               case hZI:
+                 this.event({
+                   projectName: II.data.project.getProjectName()
+                 }, II.eventName);
+                 break;
+               case ZZI:
+               case CZI:
+               case FZI:
+               case NZI:
+                 this.event(II.data, II.eventName);
+                 break;
+               case KZI:
+                 this.event({
+                   triggerFile: II.data.triggerFile,
+                   configFile: II.data.configFileName,
+                   diagnostics: VI(II.data.diagnostics, (II => AKI(II, !0)))
+ ... (1199 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L397-L398` → after: `L124110-L124817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R124110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L124110-L124817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L124110-L124817) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L397-L398)

```diff
-           default:
-             return void sD.b.Error(["Unsupported FourCC code:", (mD = SD, String.fromCharCode(255 & mD, mD >> 8 & 255, mD >> 16 & 255, mD >> 24 & 255))])
+           getDiagnostics(II, JI, iI) {
+             this.suppressDiagnosticEvents || iI.length > 0 && this.updateErrorCheck(II, iI, JI)
+           }
+           change(II) {
+             const JI = this.projectService.getScriptInfo(II.file);
+             hp.assert(!!JI), JI.textStorage.switchToScriptVersionCache();
+             const iI = JI.lineOffsetToPosition(II.line, II.offset),
+               pI = JI.lineOffsetToPosition(II.endLine, II.endOffset);
+             iI >= 0 && (this.changeSeq++, this.projectService.applyChangesToFile(JI, OI({
+               span: {
+                 start: iI,
+                 length: pI - iI
+               },
+               GE: II.insertString
+             })))
+           }
+ ... (692 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L400-L440` → after: `L124819-L124862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R124819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L124819-L124862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L124819-L124862) · [Before (L400-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L400-L440)

```diff
-         var mD;
-         const KD = yD._ExtractLongWordOrder(LD[23]),
-           ED = yD._ExtractLongWordOrder(LD[24]),
-           YD = yD._ExtractLongWordOrder(LD[25]),
-           MD = yD._ExtractLongWordOrder(LD[26]);
-         iD && (VD = DD._getRGBABufferInternalSizedFormat(kD.textureType)), cD = 1, LD[2] & dD && !1 !== xD && (cD = Math.max(1, LD[7]));
-         const ND = hD || 0,
-           aD = DD.getCaps();
-         for (let sD = ND; sD < uD; sD++) {
-           for (fD = LD[4], nD = LD[3], CD = 0; CD < cD; ++CD) {
-             if (-1 === pD || pD === CD) {
-               const UD = -1 === pD ? CD : 0;
-               if (!kD.isCompressed && kD.isFourCC) {
-                 JD.format = 5, ZD = fD * nD * 4;
-                 let kD = null;
-                 if (DD._badOS || DD._badDesktopOS || !aD.textureHalfFloat && !aD.textureFloat) 128 === TD ? (kD = yD._GetFloatAsUIntRGBAArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, UD), GD && 0 == UD && GD.push(yD._GetFloatRGBAArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, … [truncated]
- ... (25 more removed lines; see GitHub link above)
+       }
+ 
+       function zKI(II, JI) {
+         return {
+           start: JI.positionToLineOffset(II.start),
+           end: JI.positionToLineOffset(Bw(II))
+         }
+       }
+ 
+       function BKI(II, JI, iI) {
+         const pI = zKI(II, iI),
+           rI = JI && zKI(JI, iI);
+         return rI ? {
+           ...pI,
+           contextStart: rI.start,
+           contextEnd: rI.end
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L442-L445` → after: `L124864-L124922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R124864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L124864-L124922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L124864-L124922) · [Before (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L442-L445)

```diff
-                 kD && DD._uploadDataToTextureDirectly(JD, kD, sD, UD)
-               } else if (kD.isRGB) JD.type = 0, 24 === TD ? (JD.format = 4, ZD = fD * nD * 3, ID = yD._GetRGBArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, KD, ED, YD), DD._uploadDataToTextureDirectly(JD, ID, sD, UD)) : (JD.format = 5, ZD = fD * nD * 4, ID = yD._GetRGBAAr … [truncated]
-               else if (kD.isLuminance) {
-                 const kD = DD._getUnpackAlignement(),
+             return II
+           }(II, JI, pI),
+           {
+             line: mI,
+             character: EI
+           } = mw(Jw(rI), iI);
+         return {
+           line: mI + 1,
+           offset: EI + 1
+         }
+       }
+ 
+       function iyI(II, JI, iI) {
+         let {
+           fileName: pI,
+           textSpan: rI,
+ ... (43 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L447-L465` → after: `L124924-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R124924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L124924-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L124924-L125584) · [Before (L447-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L447-L465)

```diff
-                 ZD = Math.floor((fD + kD - 1) / kD) * kD * (nD - 1) + xD, ID = yD._GetLuminanceArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer), JD.format = 1, JD.type = 0, DD._uploadDataToTextureDirectly(JD, ID, sD, UD)
-               } else ZD = Math.max(4, fD) / 4 * Math.max(4, nD) / 4 * bD, ID = new Uint8Array(FD.buffer, FD.byteOffset + qD, ZD), JD.type = 0, DD._uploadCompressedDataToTextureDirectly(JD, VD, fD, nD, ID, sD, UD)
-             }
-             qD += TD ? fD * nD * (TD / 8) : ZD, fD *= .5, nD *= .5, fD = Math.max(1, fD), nD = Math.max(1, nD)
-           }
-           if (void 0 !== hD) break
-         }
-         GD && GD.length > 0 ? kD.sphericalPolynomial = UD.d.ConvertCubeMapToSphericalPolynomial({
-           size: LD[4],
-           right: GD[0],
-           left: GD[1],
-           up: GD[2],
-           down: GD[3],
-           front: GD[4],
-           back: GD[5],
-           format: 5,
- ... (3 more removed lines; see GitHub link above)
+                 for (let mI = 1; mI < iI.length; mI++) II[mI - 1] = new kyI(iI[mI]);
+                 let pI = this.startPath.length - 2;
+                 for (; pI >= 0;) {
+                   const iI = this.startPath[pI];
+                   II = iI.insertAt(JI, II), pI--, JI = iI
+                 }
+                 let rI = II.length;
+                 for (; rI > 0;) {
+                   const JI = new xyI;
+                   JI.add(this.lineIndex.root), II = JI.insertAt(this.lineIndex.root, II), rI = II.length, this.lineIndex.root = JI
+                 }
+                 this.lineIndex.root.updateCounts()
+               } else
+                 for (let EI = this.startPath.length - 2; EI >= 0; EI--) this.startPath[EI].updateCounts();
+             else {
+               this.startPath[this.startPath.length - 2].remove(mI);
+ ... (645 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L467-L468` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/374.js#L125586) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/374.js#L467-L468)

```diff
-     }
-     yD.StoreLODInAlphaChannel = !1
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/375.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/375.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L6)

```diff
-   56040: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       _ENVTextureLoader: () => AD
+   56512: (II, JI, iI) => {
+     iI.d(JI, {
+       collectImportedWorldCodePluginNames: () => MI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L1420` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L11) · [Before (L8-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L1420)

```diff
-     var kD = FD(43231),
-       sD = FD(43276),
-       UD = FD(43292),
-       xD = FD(43271),
-       dD = FD(43105),
-       uD = FD(43305),
-       pD = (FD(43390), FD(43307)),
-       zD = FD(43410),
-       jD = FD(43112),
-       tD = FD(43122),
-       eD = FD(43310),
-       yD = FD(43329),
-       hD = FD(43300),
-       rD = FD(43182),
-       GD = FD(56049);
-     let BD = (() => {
- ... (1397 more removed lines; see GitHub link above)
+     var pI = iI(4373),
+       rI = iI(42630),
+       mI = iI(56242),
+       EI = iI.n(mI);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1423-L1468` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/375.js#L14-L22) · [Before (L1423-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/375.js#L1423-L1468)

```diff
-       const JD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
-       let FD = 0;
-       for (let xD = 0; xD < aD.length; xD++)
-         if (JD.getUint8(FD++) !== aD[xD]) return fD.b.Error("Not a babylon environment map"), null;
-       let kD, sD = "";
-       for (; kD = JD.getUint8(FD++);) sD += String.fromCharCode(kD);
-       let UD = JSON.parse(sD);
-       return UD = HD(UD), UD.binaryDataPosition = FD, UD.specular && (UD.specular.lodGenerationScale = UD.specular.lodGenerationScale || .8), UD
-     }
- 
-     function HD(DD) {
-       if (DD.version > 2) throw new Error(`Unsupported babylon environment map version "${DD.version}". Latest supported version is "2".`);
-       return 2 === DD.version ? DD : DD = {
-         ...DD,
-         version: 2,
-         imageType: ND
- ... (30 more removed lines; see GitHub link above)
+       return EI().isImportDeclaration(II) && EI().isStringLiteral(II.moduleSpecifier) && function(II) {
+         const JI = II.importClause;
+         if (!JI) return !0;
+         if (JI.isTypeOnly) return !1;
+         const iI = JI.namedBindings;
+         return !(iI && !EI().isNamespaceImport(iI)) || !!JI.name || iI.elements.some((II => !II.isTypeOnly))
+       }(II) || EI().isExportDeclaration(II) && II.moduleSpecifier && EI().isStringLiteral(II.moduleSpecifier) && function(II) {
+         return !II.isTypeOnly && (!II.exportClause || !EI().isNamedExports(II.exportClause) || 0 === II.exportClause.elements.length || II.exportClause.elements.some((II => !II.isTypeOnly)))
+       }(II) ? II.moduleSpecifier.text : EI().isImportEqualsDeclaration(II) && !II.isTypeOnly && EI().isExternalModuleReference(II.moduleReference) && II.moduleReference.expression && EI().isStringLiteral(II.moduleReference.expression) ? II.moduleReference.expression.text : EI().i … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1472-L1579` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/375.js#L26-L31) · [Before (L1472-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/375.js#L1472-L1579)

```diff
-       const kD = (FD = HD(FD)).specular;
-       if (!kD) return Promise.resolve([]);
-       DD._lodGenerationScale = kD.lodGenerationScale;
-       const UD = [],
-         xD = oD(JD, FD);
-       UD.push(lD(DD, xD, FD.imageType));
-       const dD = FD.irradiance?.irradianceTexture;
-       if (dD) {
-         const kD = gD(JD, FD);
-         let xD = null;
-         FD.irradiance?.irradianceTexture?.dominantDirection && (xD = sD.l.FromArray(FD.irradiance.irradianceTexture.dominantDirection)), UD.push(OD(DD, kD, dD.size, FD.imageType, xD))
-       }
-       return Promise.all(UD)
-     }
-     async function PD(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD) {
-       return await new Promise(((jD, tD) => {
- ... (92 more removed lines; see GitHub link above)
+       if (!JI.startsWith("./") && !JI.startsWith("../")) return;
+       const rI = ((II.includes("/") ? II.slice(0, II.lastIndexOf("/") + 1) : "") + JI).split("/"),
+         mI = [];
+       for (const pI of rI)
+         if ("" !== pI && "." !== pI)
+           if (".." !== pI) mI.push(pI);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1581-L1615` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/375.js#L33-L37) · [Before (L1581-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/375.js#L1581-L1615)

```diff
-             const JD = new Image;
-             JD.src = uD, pD = new Promise(((sD, UD) => {
-               JD.onload = () => {
-                 PD(JD, zD, jD, eD, uD, kD, FD, tD, hD, yD, DD).then((() => sD())).catch((DD => {
-                   UD(DD)
-                 }))
-               }, JD.onerror = DD => {
-                 UD(DD)
-               }
-             }))
-           }
-           LD.push(pD)
-         }
-       if (await Promise.all(LD), JD.length < pD) {
-         let FD;
-         const kD = Math.pow(2, pD - 1 - JD.length),
- ... (19 more removed lines; see GitHub link above)
+             if (0 === mI.length) return;
+             mI.pop()
+           } const EI = mI.join("/");
+       for (const gI of [EI, `${EI}.ts`, `${EI}.js`])
+         if (gI in iI && !(0, pI.p)(gI)) return gI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1618-L1989` → after: `L40-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L40-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/375.js#L40-L57) · [Before (L1618-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/375.js#L1618-L1989)

```diff
-     function XD(DD, JD) {
-       const FD = (JD = HD(JD)).irradiance;
-       if (!FD) return;
-       const kD = new xD.c;
-       sD.l.FromArrayToRef(FD.x, 0, kD.x), sD.l.FromArrayToRef(FD.y, 0, kD.y), sD.l.FromArrayToRef(FD.z, 0, kD.z), sD.l.FromArrayToRef(FD.xx, 0, kD.xx), sD.l.FromArrayToRef(FD.yy, 0, kD.yy), sD.l.FromArrayToRef(FD.zz, 0, kD.zz), sD.l.FromArrayToRef(FD.yz, 0, kD.yz), sD.l.FromArray … [truncated]
-     }
-     var wD = FD(56019);
-     let WD = !1;
-     class AD {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(DD, JD, FD, kD, sD) {
-         if (Array.isArray(DD)) return;
-         const UD = RD(DD);
-         if (UD) {
- ... (356 more removed lines; see GitHub link above)
+     function MI(II) {
+       const JI = new Set,
+         iI = (0, rI.e)(II);
+       if (!iI) return [];
+       const pI = [iI],
+         mI = new Set;
+       for (; pI.length > 0;) {
+         const iI = pI.pop();
+         if (!iI || mI.has(iI)) continue;
+         mI.add(iI);
+         const MI = EI().createSourceFile(iI, II[iI], EI().ScriptTarget.Latest, !1),
+           uI = MI => {
+             const xI = gI(MI),
+               kI = xI ? (0, rI.q)(xI) : null;
+             if (kI) JI.add(kI);
+             else if (xI) {
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1991-L1995` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/375.js#L59-L61) · [Before (L1991-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/375.js#L1991-L1995)

```diff
-             eD += zD
-           }
-         }
-         const eD = 6 * (4 * Math.PI) / 6 / uD;
-         return kD.scaleInPlace(eD), kD.convertIncidentRadianceToIrradiance(), kD.convertIrradianceToLambertianRadiance(), UD.c.FromHarmonics(kD)
+             EI().forEachChild(MI, uI)
+           };
+         uI(MI)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L2000-L2146` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/375.js#L66-L69) · [Before (L2000-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/375.js#L2000-L2146)

```diff
-   56054: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       Dispose: () => BD,
-       DumpData: () => GD,
-       DumpDataAsync: () => rD,
-       DumpFramebuffer: () => hD,
-       DumpTools: () => LD,
-       EncodeImageAsync: () => yD,
-       RegisterDumpTools: () => fD
-     });
-     var kD = FD(43307),
-       sD = FD(56049),
-       UD = FD(43397),
-       xD = FD(43292),
-       dD = FD(43115),
-       uD = FD(43127),
- ... (131 more removed lines; see GitHub link above)
+   56284: II => {
+     function JI(II) {
+       var JI = new Error("Cannot find module '" + II + "'");
+       throw JI.code = "MODULE_NOT_FOUND", JI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L2148` → after: `L71-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/375.js#L71-L79) · [Before (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/375.js#L2148)

```diff
-   }
+     JI.keys = () => [], JI.resolve = JI, JI.id = 56284, II.exports = JI
+   },
+   56271: () => {},
+   56249: () => {},
+   56289: () => {},
+   56263: () => {},
+   56256: () => {},
+   56247: () => {},
+   56279: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/376.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/376.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/376.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/376.js#L4)

```diff
-   56022: (DD, JD, FD) => {
+   56309: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/376.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/376.js#L6)

```diff
-       _IESTextureLoader: () => dD
+       default: () => KI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L8` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L18) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/376.js#L8)

```diff
-     var kD = FD(43292);
+     var pI = iI(66),
+       rI = iI(7788),
+       mI = iI(2346),
+       EI = iI(1427),
+       gI = iI.n(EI),
+       wI = iI(2008),
+       MI = iI(1566),
+       uI = iI(7764),
+       xI = iI(7774),
+       kI = iI(7783),
+       eI = iI(1453);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L11` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/376.js#L21-L27) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/376.js#L11)

```diff
-       return DD.split(" ").filter((DD => "" !== DD)).map((DD => parseFloat(DD)))
+       return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+     uI.d.registerLanguage("javascript", xI.d), uI.d.registerLanguage("typescript", kI.e);
+ 
+     function DI(II, JI) {
+       const iI = PI(II).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${JI}" title="${iI}" aria-label="${iI}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L14-L17` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/376.js#L30-L44) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/376.js#L14-L17)

```diff
-     function UD(DD, JD, FD) {
-       for (; FD.length !== JD;) {
-         const JD = sD(DD.lines[DD.index++]);
-         FD.push(...JD)
+     function LI(II, JI) {
+       const iI = [],
+         pI = II.toLowerCase(),
+         rI = JI.toLowerCase();
+       let mI = 0;
+       for (; mI < II.length;) {
+         const EI = pI.indexOf(rI, mI);
+         if (-1 === EI) {
+           iI.push(II.slice(mI));
+           break
+         }
+         EI > mI && iI.push(II.slice(mI, EI)), iI.push((0, eI.jsx)("mark", {
+           className: "DocsHighlight",
+           children: II.slice(EI, EI + JI.length)
+         }, EI)), mI = EI + JI.length
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L20-L65` → after: `L48-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L48-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/376.js#L48-L252) · [Before (L20-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/376.js#L20-L65)

```diff
- 
-     function xD(DD, JD, FD) {
-       let sD = 0,
-         UD = 0,
-         xD = 0,
-         dD = 0,
-         uD = 0,
-         pD = 0;
-       for (let kD = 0; kD < DD.numberOfHorizontalAngles - 1; kD++)
-         if (FD < DD.horizontalAngles[kD + 1] || kD === DD.numberOfHorizontalAngles - 2) {
-           UD = kD, xD = DD.horizontalAngles[kD], dD = DD.horizontalAngles[kD + 1];
-           break
-         } for (let kD = 0; kD < DD.numberOfVerticalAngles - 1; kD++)
-         if (JD < DD.verticalAngles[kD + 1] || kD === DD.numberOfVerticalAngles - 2) {
-           sD = kD, uD = DD.verticalAngles[kD], pD = DD.verticalAngles[kD + 1];
-           break
- ... (30 more removed lines; see GitHub link above)
+     var XI = iI(1908),
+       HI = iI(1868),
+       qI = iI(38574),
+       hI = iI(38581);
+     const ZI = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+ ... (189 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L67-L88` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/376.js#L254-L255) · [Before (L67-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/376.js#L67-L88)

```diff
-           for (JD.index = 1; JD.lines.length > 0 && !JD.lines[JD.index].includes("TILT=");) JD.index++;
-           JD.lines[JD.index].includes("INCLUDE"), JD.index++;
-           const kD = sD(JD.lines[JD.index++]);
-           FD.numberOfLights = kD[0], FD.lumensPerLamp = kD[1], FD.numberOfVerticalAngles = kD[3], FD.numberOfHorizontalAngles = kD[4], FD.photometricType = kD[5], FD.unitsType = kD[6], FD.width = kD[7], FD.length = kD[8], FD.height = kD[9], JD.index++;
-           for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++) FD.candelaValues[sD] = [];
-           UD(JD, FD.numberOfVerticalAngles, FD.verticalAngles), UD(JD, FD.numberOfHorizontalAngles, FD.horizontalAngles);
-           for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++) UD(JD, FD.numberOfVerticalAngles, FD.candelaValues[sD]);
-           let dD = -1;
-           for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++)
-             for (let DD = 0; DD < FD.numberOfVerticalAngles; DD++) dD = Math.max(dD, FD.candelaValues[sD][DD]);
-           if (dD > 0)
-             for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++)
-               for (let DD = 0; DD < FD.numberOfVerticalAngles; DD++) FD.candelaValues[sD][DD] /= dD;
-           const uD = 180,
-             pD = 360,
-             zD = new Float32Array(64800),
- ... (6 more removed lines; see GitHub link above)
+           return window.addEventListener("mousemove", JI), window.addEventListener("mouseup", gJ), () => {
+             window.removeEventListener("mousemove", JI), window.removeEventListener("mouseup", gJ), null === II || void 0 === II || II.classList.remove("DocsSidebarResizing")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L90-L93` → after: `L257-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/376.js#L257-L264) · [Before (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/376.js#L90-L93)

```diff
-           return {
-             width: 180,
-             height: 1,
-             data: zD
+         }), [EJ, gJ]);
+         const MJ = (0, pI.useCallback)((II => {
+           if (II) {
+             const [JI, iI] = II.slice(1).split("-");
+             iI && (aI.current = {
+               docId: JI,
+               subsection: iI
+             }), JI && rJ(JI)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L95-L101` → after: `L266-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L266-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/376.js#L266-L423) · [Before (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/376.js#L95-L101)

```diff
-         }(new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength));
-         FD(kD.width, kD.height, !!JD.useMipMaps, !1, (() => {
-           const DD = JD.vG();
-           JD.type = 1, JD.format = 6, JD._gammaSpace = !1, DD._uploadDataToTextureDirectly(JD, kD.data)
-         }))
-       }
-     }
+         }), [rJ]);
+         (0, pI.useEffect)((() => {
+           const II = aI.current;
+           II && FI === II.docId && (setTimeout((() => {
+             mJ(II.subsection)
+           }), 0), aI.current = null)
+         })), (0, pI.useEffect)((() => {
+           if (!VI.current) return;
+           VI.current.querySelectorAll("a.DocsAnchor").forEach((II => {
+             II.addEventListener("click", (JI => {
+               JI.preventDefault(), MJ(II.dataset.id)
+             }))
+           }))
+         }), [FI, MJ]);
+         const uJ = Object.values(ZI).find((II => (null === II || void 0 === II ? void 0 : II.pageStep) === OI));
+         return (0, eI.jsx)(qI.l, {
+ ... (142 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/377.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/377.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/377.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/377.js#L4)

```diff
-   56036: (DD, JD, FD) => {
+   56497: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/377.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/377.js#L6)

```diff
-       _BasisTextureLoader: () => BD
+       openSeasonPassRewardsCreditedPopup: () => EI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L11` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L10) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L11)

```diff
-     var kD, sD = FD(43397),
-       UD = FD(43127),
-       xD = FD(45703),
-       dD = FD(43105);
+     var pI = iI(1857),
+       rI = iI(1866),
+       mI = iI(1453);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L13-L129` → after: `L12-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L12-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/377.js#L12-L32) · [Before (L13-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/377.js#L13-L129)

```diff
-     function uD() {
-       const DD = 0,
-         JD = 1,
-         FD = 2,
-         kD = 3,
-         sD = 6,
-         UD = 8,
-         xD = 9,
-         dD = 10,
-         uD = 14;
-       let pD = null;
- 
-       function zD(DD, JD, FD, kD, sD) {
-         const UD = DD.getImageTranscodedSizeInBytes(JD, FD, kD);
-         let xD = new Uint8Array(UD);
-         if (!DD.transcodeImage(xD, JD, FD, kD, 1, 0)) return null;
- ... (101 more removed lines; see GitHub link above)
+     function EI(II) {
+       pI.NotificationProvider.showCustomPopup({
+         body: JI => (0, mI.jsx)(rI.f, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: JI
+           },
+           children: (0, mI.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: II.map((II => {
+               let {
+                 name: JI,
+                 amount: iI
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L131-L284` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/377.js#L34-L36) · [Before (L131-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/377.js#L131-L284)

```diff
-         }
-       }
-     }! function(DD) {
-       DD[DD.cTFETC1 = 0] = "cTFETC1", DD[DD.cTFETC2 = 1] = "cTFETC2", DD[DD.cTFBC1 = 2] = "cTFBC1", DD[DD.cTFBC3 = 3] = "cTFBC3", DD[DD.cTFBC4 = 4] = "cTFBC4", DD[DD.cTFBC5 = 5] = "cTFBC5", DD[DD.cTFBC7 = 6] = "cTFBC7", DD[DD.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", DD[DD.cTFPVR … [truncated]
-     }(kD || (kD = {}));
-     const pD = {
-       JSModuleURL: `${sD.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${sD.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let zD = null,
-       jD = null,
-       tD = 0;
-     const eD = async () => (zD || (zD = new Promise(((DD, JD) => {
-       jD ? DD(jD) : sD.g.LoadFileAsync(sD.g.GetBabylonScriptURL(pD.WasmModuleURL)).then((FD => {
-         if ("function" !== typeof URL) return JD("Basis transcoder requires an environment with a URL constructor");
-         const kD = URL.createObjectURL(new Blob([`(${uD})()`], {
- ... (138 more removed lines; see GitHub link above)
+         }),
+         unlockPointerKey: "seasonPassRewardsCredited"
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/378.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/378.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L6)

```diff
-   56056: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       _HDRTextureLoader: () => zD
+   56515: (II, JI, iI) => {
+     iI.d(JI, {
+       ensureLocalBloxdTypes: () => XI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L29` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L42) · [Before (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L29)

```diff
-     var kD = FD(43276);
-     class sD {
-       static ConvertPanoramaToCubemap(DD, JD, FD, kD) {
-         let sD, UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           xD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!DD) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (DD.length != JD * FD * 3) {
-           if (DD.length != JD * FD * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           sD = 4
-         } else sD = 3;
-         return {
-           front: this.CreateCubemapTexture(kD, this.FACE_FRONT, DD, JD, FD, UD, xD, sD),
-           back: this.CreateCubemapTexture(kD, this.FACE_BACK, DD, JD, FD, UD, xD, sD),
-           left: this.CreateCubemapTexture(kD, this.FACE_LEFT, DD, JD, FD, UD, xD, sD),
-           right: this.CreateCubemapTexture(kD, this.FACE_RIGHT, DD, JD, FD, UD, xD, sD),
-           up: this.CreateCubemapTexture(kD, this.FACE_UP, DD, JD, FD, UD, xD, sD),
- ... (6 more removed lines; see GitHub link above)
+     var pI = iI(7820),
+       rI = iI(56218),
+       mI = iI(56212),
+       EI = iI(42622),
+       gI = iI(42630),
+       wI = iI(42644);
+     const MI = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function uI(II) {
+       return II.replace(/^\//, "")
+     }
+ 
+     function xI(II) {
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L31-L54` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/378.js#L44-L59) · [Before (L31-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/378.js#L31-L54)

```diff
-       static CreateCubemapTexture(DD, JD, FD, kD, sD, UD, xD, dD) {
-         const uD = new ArrayBuffer(DD * DD * 4 * 3),
-           pD = new Float32Array(uD),
-           zD = UD ? Math.max(1, Math.round(kD / 4 / DD)) : 1,
-           jD = 1 / zD,
-           tD = jD * jD,
-           eD = JD[1].subtract(JD[0]).scale(jD / DD),
-           yD = JD[3].subtract(JD[2]).scale(jD / DD),
-           hD = 1 / DD;
-         let rD = 0;
-         for (let GD = 0; GD < DD; GD++)
-           for (let UD = 0; UD < zD; UD++) {
-             let UD = JD[0],
-               uD = JD[2];
-             for (let JD = 0; JD < DD; JD++)
-               for (let jD = 0; jD < zD; jD++) {
- ... (8 more removed lines; see GitHub link above)
+       return iI
+     }
+     async function DI(II, JI, iI) {
+       const pI = xI(JI),
+         rI = await (0, wI.j)(II, pI);
+       if (!rI) return;
+       const mI = new Set([kI(JI), "package.json"]);
+       if (iI)
+         for (const wI of Object.keys(JI.files)) mI.add(wI);
+       const EI = await PI(rI),
+         gI = new Set;
+       for (const xI of EI) {
+         if (mI.has(xI)) continue;
+         await (0, wI.B)(II, `${pI}/${xI}`);
+         const JI = xI.split("/");
+         for (let II = 1; II < JI.length; II++) gI.add(JI.slice(0, II).join("/"))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L56-L73` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/378.js#L61-L66) · [Before (L56-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/378.js#L56-L73)

```diff
-       static CalcProjectionSpherical(DD, JD, FD, kD, sD, UD) {
-         let xD = Math.atan2(DD.z, DD.x);
-         const dD = Math.acos(DD.y);
-         for (; xD < -Math.PI;) xD += 2 * Math.PI;
-         for (; xD > Math.PI;) xD -= 2 * Math.PI;
-         let uD = xD / Math.PI;
-         const pD = dD / Math.PI;
-         uD = .5 * uD + .5;
-         let zD = Math.round(uD * FD);
-         zD < 0 ? zD = 0 : zD >= FD && (zD = FD - 1);
-         let jD = Math.round(pD * kD);
-         jD < 0 ? jD = 0 : jD >= kD && (jD = kD - 1);
-         const tD = UD ? kD - jD - 1 : jD;
-         return {
-           r: JD[tD * FD * sD + zD * sD + 0],
-           g: JD[tD * FD * sD + zD * sD + 1],
- ... (2 more removed lines; see GitHub link above)
+       const MI = [...gI].sort(((II, JI) => JI.split("/").length - II.split("/").length));
+       for (const xI of MI) try {
+         await (0, wI.B)(II, `${pI}/${xI}`)
+       } catch (uI) {
+         if (uI instanceof DOMException && "InvalidModificationError" === uI.name) continue;
+         throw uI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L77-L80` → after: `L70-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L70-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/378.js#L70-L94) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/378.js#L77-L80)

```diff
-     function UD(DD, JD, FD, kD, sD, UD) {
-       sD > 0 ? (sD = function(DD, JD) {
-         return JD > 1023 ? DD * Math.pow(2, 1023) * Math.pow(2, JD - 1023) : JD < -1074 ? DD * Math.pow(2, -1074) * Math.pow(2, JD + 1074) : DD * Math.pow(2, JD)
-       }(1, sD - 136), DD[UD + 0] = JD * sD, DD[UD + 1] = FD * sD, DD[UD + 2] = kD * sD) : (DD[UD + 0] = 0, DD[UD + 1] = 0, DD[UD + 2] = 0)
+     function LI(II) {
+       const JI = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const pI of Object.values(EI.i)) JI[pI.specifier] = [`.${pI.typesVfsPath}`];
+       const iI = [];
+       for (const pI of II)
+         for (const II of Object.keys(pI.files)) iI.push(uI((0, gI.u)(pI.name, II)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L82-L171` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/378.js#L96-L107) · [Before (L82-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/378.js#L82-L171)

```diff
- 
-     function xD(DD, JD) {
-       let FD, kD = "";
-       for (let sD = JD; sD < DD.length - JD && (FD = String.fromCharCode(DD[sD]), "\n" != FD); sD++) kD += FD;
-       return kD
-     }
- 
-     function dD(DD) {
-       let JD = xD(DD, 0);
-       if ("#" != JD[0] || "?" != JD[1]) throw "Bad HDR Format.";
-       let FD = !1,
-         kD = !1,
-         sD = 0;
-       do {
-         sD += JD.length + 1, JD = xD(DD, sD), "FORMAT=32-bit_rle_rgbe" == JD ? kD = !0 : 0 == JD.length && (FD = !0)
-       } while (!FD);
- ... (74 more removed lines; see GitHub link above)
+     async function XI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const iI = new Set(JI.map((II => II.name))),
+         kI = Object.values(EI.i).flatMap((JI => {
+           const pI = uI(JI.typesVfsPath),
+             rI = `${xI(JI)}/package.json`;
+           return [...iI.has(JI.name) ? Object.entries(JI.files).map((iI => {
+             let [pI, rI] = iI;
+             return (0, wI.J)(II, uI((0, gI.u)(JI.name, pI)), rI)
+           })) : [], (0, wI.J)(II, pI, JI.types), (0, wI.J)(II, rI, eI(JI))]
+         }));
+       await Promise.all([(0, wI.J)(II, "node_modules/@bloxd/index.d.ts", pI.default), (0, wI.J)(II, "node_modules/@bloxd/globals.d.ts", mI.c), (0, wI.J)(II, "node_modules/@bloxd/lib.d.ts", rI.b), (0, wI.J)(II, "node_modules/@bloxd/package.json", MI), (0, wI.J)(II, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/379.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/379.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21)

#### 1. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/379.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/379.js#L4-L6)

```diff
-   56058: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       _KTXTextureLoader: () => hD
+   56709: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => MI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/379.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/379.js#L8)

```diff
-     var kD = FD(43127);
+     var pI = iI(43596),
+       rI = iI(43620),
+       mI = iI(43587),
+       EI = iI(43605),
+       gI = iI(43672);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L10-L46` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/379.js#L14-L15) · [Before (L10-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/379.js#L10-L46)

```diff
-       constructor(DD, JD) {
-         if (this.data = DD, this.isInvalid = !1, !sD.IsValid(DD)) return this.isInvalid = !0, void kD.b.Error("texture missing KTX identifier");
-         const FD = Uint32Array.BYTES_PER_ELEMENT,
-           UD = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * FD),
-           xD = 67305985 === UD.getUint32(0, !0);
-         return this.glType = UD.getUint32(1 * FD, xD), this.glTypeSize = UD.getUint32(2 * FD, xD), this.glFormat = UD.getUint32(3 * FD, xD), this.glInternalFormat = UD.getUint32(4 * FD, xD), this.glBaseInternalFormat = UD.getUint32(5 * FD, xD), this.pixelWidth = UD.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(DD, JD) {
-         switch (this.loadType) {
-           case sD.COMPRESSED_2D:
-             this._upload2DCompressedLevels(DD, JD);
-           case sD.TEX_2D:
-           case sD.COMPRESSED_3D:
-           case sD.TEX_3D:
-         }
-       }
- ... (21 more removed lines; see GitHub link above)
+       constructor(II, JI, iI, pI) {
+         this.name = II, this.worldAxisForNormal = JI, this.worldAxisForFileX = iI, this.worldAxisForFileY = pI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L51-L75` → after: `L19-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L19-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/379.js#L19-L59) · [Before (L51-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/379.js#L51-L75)

```diff
-       constructor(DD) {
-         this._pendingActions = new Array, this._workerInfos = DD.map((DD => ({
-           workerPromise: Promise.resolve(DD),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const DD of this._workerInfos) DD.workerPromise.then((DD => {
-           DD.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(DD) {
-         this._executeOnIdleWorker(DD) || this._pendingActions.push(DD)
-       }
-       _executeOnIdleWorker(DD) {
- ... (9 more removed lines; see GitHub link above)
+       static _NearestPow2Floor(II) {
+         return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(II) {
+         if (!II.isCube) return null;
+         II.k_()?.DH().flushFramebuffer();
+         const JI = II.getSize().width,
+           iI = II._sphericalPolynomialTargetSize,
+           pI = iI > 0 ? this._NearestPow2Floor(iI) : 0,
+           rI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
+           mI = pI > 0 && pI < JI && rI,
+           EI = mI ? Math.max(0, Math.round(Math.log2(JI / pI))) : 0,
+           gI = mI ? Math.max(1, Math.floor(JI / Math.pow(2, EI))) : JI,
+           wI = II.readPixels(0, EI, void 0, !1),
+           MI = II.readPixels(1, EI, void 0, !1);
+         let uI, xI;
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L80-L116` → after: `L145-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L145-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/379.js#L145-L156) · [Before (L80-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/379.js#L80-L116)

```diff
-     class xD extends UD {
-       constructor(DD, JD) {
-         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xD.DefaultOptions;
-         super([]), this._maxWorkers = DD, this._createWorkerAsync = JD, this._options = FD
-       }
-       push(DD) {
-         if (!this._executeOnIdleWorker(DD))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const JD = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(JD), this._execute(JD, DD)
-           } else this._pendingActions.push(DD)
-       }
-       _execute(DD, JD) {
- ... (21 more removed lines; see GitHub link above)
+     MI._FileFaces = [new wI("right", new pI.v(1, 0, 0), new pI.v(0, 0, -1), new pI.v(0, -1, 0)), new wI("left", new pI.v(-1, 0, 0), new pI.v(0, 0, 1), new pI.v(0, -1, 0)), new wI("up", new pI.v(0, 1, 0), new pI.v(1, 0, 0), new pI.v(0, 0, 1)), new wI("down", new pI.v(0, -1, 0), ne … [truncated]
+   },
+   56704: (II, JI, iI) => {
+     iI.d(JI, {
+       DDSTools: () => PI
+     });
+     var pI = iI(43620),
+       rI = iI(43461),
+       mI = iI(56709),
+       EI = iI(43710);
+     const gI = 131072,
+       wI = 131072;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L119-L164` → after: `L159-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/379.js#L159-L164) · [Before (L119-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/379.js#L119-L164)

```diff
-       let JD;
-       "undefined" === typeof DD && "undefined" !== typeof KTX2DECODER && (DD = KTX2DECODER), onmessage = FD => {
-         if (FD.data) switch (FD.data.action) {
-           case "init": {
-             const kD = FD.data.urls;
-             kD && (kD.jsDecoderModule && "undefined" === typeof DD && (importScripts(kD.jsDecoderModule), DD = KTX2DECODER), jD(kD)), FD.data.wasmBinaries && jD(void 0, {
-               ...FD.data.wasmBinaries,
-               jsDecoderModule: DD
-             }), JD = new DD.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             DD.KTX2Decoder.DefaultDecoderOptions = FD.data.options;
-             break;
- ... (30 more removed lines; see GitHub link above)
+       return II.charCodeAt(0) + (II.charCodeAt(1) << 8) + (II.charCodeAt(2) << 16) + (II.charCodeAt(3) << 24)
+     }
+     const uI = MI("DXT1"),
+       xI = MI("DXT3"),
+       kI = MI("DXT5"),
+       eI = MI("DX10");
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L166-L284` → after: `L166-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L166-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/379.js#L166-L357) · [Before (L166-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/379.js#L166-L284)

```diff
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(DD) {
-         if (eD._WorkerPoolPromise || eD._DecoderModulePromise) return;
-         const JD = {
-           wasmBaseUrl: zD.g.ScriptBaseUrl,
-           jsDecoderModule: zD.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
-           wasmUASTCToASTC: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
-           wasmUASTCToBC7: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
-           wasmUASTCToRGBA_UNORM: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
-           wasmUASTCToRGBA_SRGB: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
-           wasmUASTCToR8_UNORM: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
-           wasmUASTCToRG8_UNORM: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
-           jsMSCTranscoder: zD.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
-           wasmMSCTranscoder: zD.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
- ... (103 more removed lines; see GitHub link above)
+       static GetDDSInfo(II) {
+         const JI = new Int32Array(II.buffer, II.byteOffset, 31),
+           iI = new Int32Array(II.buffer, II.byteOffset, 35);
+         let pI = 1;
+         JI[2] & gI && (pI = Math.max(1, JI[7]));
+         const rI = JI[21],
+           mI = rI === eI ? iI[32] : 0;
+         let EI = 0;
+         switch (rI) {
+           case 113:
+             EI = 2;
+             break;
+           case 116:
+             EI = 1;
+             break;
+           case eI:
+ ... (176 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L286-L301` → after: `L359-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L359-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/379.js#L359-L426) · [Before (L286-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/379.js#L286-L301)

```diff
-             JD.format = DD.transcodedFormat, kD = !1
-         }
-         if (JD._gammaSpace = DD.isInGammaSpace, JD.generateMipMaps = DD.mipmaps.length > 1, JD.width = DD.mipmaps[0].width, JD.height = DD.mipmaps[0].height, DD.errors) throw new Error("KTX2 container - could not transcode the data. " + DD.errors);
-         for (let sD = 0; sD < DD.mipmaps.length; ++sD) {
-           const FD = DD.mipmaps[sD];
-           if (!FD || !FD.data) throw new Error("KTX2 container - could not transcode one of the image");
-           kD ? (JD.width = FD.width, JD.height = FD.height, this._engine._uploadDataToTextureDirectly(JD, FD.data, 0, sD, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(JD, DD.transcodedFormat, FD.width, FD.height, FD.data, 0, sD)
-         }
-         JD._extension = ".ktx2", JD.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(DD) {
-         if (DD.byteLength >= 12) {
-           const JD = new Uint8Array(DD.buffer, DD.byteOffset, 12);
-           if (171 === JD[0] && 75 === JD[1] && 84 === JD[2] && 88 === JD[3] && 32 === JD[4] && 50 === JD[5] && 48 === JD[6] && 187 === JD[7] && 13 === JD[8] && 10 === JD[9] && 26 === JD[10] && 10 === JD[11]) return !0
-         }
-         return !1
+             return void rI.e.Error(["Unsupported FourCC code:", (WI = hI, String.fromCharCode(255 & WI, WI >> 8 & 255, WI >> 16 & 255, WI >> 24 & 255))])
+         }
+         var WI;
+         const GI = PI._ExtractLongWordOrder(qI[23]),
+           jI = PI._ExtractLongWordOrder(qI[24]),
+           oI = PI._ExtractLongWordOrder(qI[25]),
+           fI = PI._ExtractLongWordOrder(qI[26]);
+         bI && (NI = II._getRGBABufferInternalSizedFormat(pI.textureType)), nI = 1, qI[2] & gI && !1 !== EI && (nI = Math.max(1, qI[7]));
+         const sI = DI || 0,
+           tI = II.getCaps();
+         for (let rI = sI; rI < wI; rI++) {
+           for (ZI = qI[4], KI = qI[3], CI = 0; CI < nI; ++CI) {
+             if (-1 === MI || MI === CI) {
+               const mI = -1 === MI ? CI : 0;
+               if (!pI.isCompressed && pI.isFourCC) {
+                 JI.format = 5, FI = ZI * KI * 4;
+ ... (52 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L304-L452` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/379.js#L429) · [Before (L304-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/379.js#L304-L452)

```diff
- 
-     function yD(DD) {
-       switch (DD) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
- ... (133 more removed lines; see GitHub link above)
+     PI.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/380.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/380.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/380.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/380.js#L2)

```diff
- export const ids = [380];
+ export const ids = [379, 380];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/380.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/380.js#L4)

```diff
-   56065: (DD, JD, FD) => {
+   56725: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/380.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/380.js#L6)

```diff
-       _TGATextureLoader: () => dD
+       _DDSTextureLoader: () => mI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/380.js#L8-L195) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/380.js#L8)

```diff
-     var kD = FD(43127);
+     var pI = iI(43587),
+       rI = iI(56704);
+     class mI {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(II, JI, iI, mI) {
+         const EI = JI.DH();
+         let gI, wI = !1,
+           MI = 1e3;
+         if (Array.isArray(II))
+           for (let pI = 0; pI < II.length; pI++) {
+             const iI = II[pI];
+             gI = rI.DDSTools.GetDDSInfo(iI), JI.width = gI.width, JI.height = gI.height, wI = (gI.isRGB || gI.isLuminance || gI.mipmapCount > 1) && JI.generateMipMaps, EI._unpackFlipY(gI.isCompressed), rI.DDSTools.UploadDDSLevels(EI, JI, iI, gI, wI, 6, -1, pI), gI.isFourCC || 1 ! … [truncated]
+           } else {
+             const mI = II;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L11-L24` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/380.js#L198) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/380.js#L11-L24)

```diff
-       let JD = 0;
-       return {
-         id_length: DD[JD++],
-         colormap_type: DD[JD++],
-         image_type: DD[JD++],
-         colormap_index: DD[JD++] | DD[JD++] << 8,
-         colormap_length: DD[JD++] | DD[JD++] << 8,
-         colormap_size: DD[JD++],
-         origin: [DD[JD++] | DD[JD++] << 8, DD[JD++] | DD[JD++] << 8],
-         width: DD[JD++] | DD[JD++] << 8,
-         height: DD[JD++] | DD[JD++] << 8,
-         pixel_size: DD[JD++],
-         flags: DD[17]
-       }
+       return II.charCodeAt(0) + (II.charCodeAt(1) << 8) + (II.charCodeAt(2) << 16) + (II.charCodeAt(3) << 24)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L26-L85` → after: `L200-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/380.js#L200-L466) · [Before (L26-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/380.js#L26-L85)

```diff
- 
-     function UD(DD, JD) {
-       if (JD.length < 19) return void kD.b.Error("Unable to load TGA file - Not enough data to contain header");
-       let FD = 18;
-       const UD = sD(JD);
-       if (UD.id_length + FD > JD.length) return void kD.b.Error("Unable to load TGA file - Not enough data");
-       FD += UD.id_length;
-       let dD, uD = !1,
-         pD = !1,
-         zD = !1;
-       switch (UD.image_type) {
-         case 9:
-           uD = !0;
-         case 1:
-           pD = !0;
-           break;
- ... (44 more removed lines; see GitHub link above)
+     const uI = MI("DXT1"),
+       xI = MI("DXT3"),
+       kI = MI("DXT5"),
+       eI = MI("DX10");
+     class PI {
+       static GetDDSInfo(II) {
+         const JI = new Int32Array(II.buffer, II.byteOffset, 31),
+           iI = new Int32Array(II.buffer, II.byteOffset, 35);
+         let pI = 1;
+         JI[2] & gI && (pI = Math.max(1, JI[7]));
+         const rI = JI[21],
+           mI = rI === eI ? iI[32] : 0;
+         let EI = 0;
+         switch (rI) {
+           case 113:
+             EI = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L87-L172` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/380.js#L468) · [Before (L87-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/380.js#L87-L172)

```diff
-     const xD = {
-       GetTGAHeader: sD,
-       UploadContent: UD,
-       _getImageData8bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-         const pD = FD,
-           zD = JD,
-           jD = DD.width,
-           tD = DD.height;
-         let eD, yD, hD, rD = 0;
-         const GD = new Uint8Array(jD * tD * 4);
-         for (hD = kD; hD !== UD; hD += sD)
-           for (yD = xD; yD !== uD; yD += dD, rD++) eD = pD[rD], GD[4 * (yD + jD * hD) + 3] = 255, GD[4 * (yD + jD * hD) + 2] = zD[3 * eD + 0], GD[4 * (yD + jD * hD) + 1] = zD[3 * eD + 1], GD[4 * (yD + jD * hD) + 0] = zD[3 * eD + 2];
-         return GD
-       },
-       _getImageData16bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-         const pD = FD,
- ... (70 more removed lines; see GitHub link above)
+     PI.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/381.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/381.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L4)

```diff
-   56067: (DD, JD, FD) => {
+   56732: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L6-L7)

```diff
-       ReadExrDataAsync: () => jJ,
-       _ExrTextureLoader: () => zJ
+       _ENVTextureLoader: () => BI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L9-L99` → after: `L8-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L8-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L8-L142) · [Before (L9-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L9-L99)

```diff
-     var kD = FD(43127),
-       sD = FD(43292),
-       UD = FD(43370);
-     const xD = 4,
-       dD = 4,
-       uD = 1,
-       pD = 2,
-       zD = 8,
-       jD = 65536,
-       tD = jD >> 3,
-       eD = 14,
-       yD = 65537,
-       hD = 1 << eD,
-       rD = hD - 1,
-       GD = 59,
-       BD = 63,
- ... (75 more removed lines; see GitHub link above)
+     var pI = iI(43554),
+       rI = iI(43596),
+       mI = iI(43620),
+       EI = iI(43587),
+       gI = iI(43435),
+       wI = iI(43635),
+       MI = (iI(43732), iI(43640)),
+       uI = iI(43747),
+       xI = iI(43440),
+       kI = iI(43454),
+       eI = iI(43642),
+       PI = iI(43662),
+       DI = iI(43627),
+       LI = iI(43520),
+       XI = iI(56740);
+     let HI = (() => {
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L101-L105` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L144-L160) · [Before (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L101-L105)

```diff
-                 pixelType: kD,
-                 pLinear: UD,
-                 xSampling: xD,
-                 ySampling: dD
-               })
+                 useShaderStore: !0,
+                 useAsPostProcess: !0,
+                 fragmentShader: iI,
+                 engine: kI || gI?.k_().DH(),
+                 uniforms: pI,
+                 samplers: mI,
+                 uniformBuffers: CI,
+                 defines: PI,
+                 vertexUrl: LI,
+                 indexParameters: HI,
+                 blockCompilation: !0,
+                 shaderLanguage: KI,
+                 extraInitializations: void 0
+               }), this.name = JI, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != gI ? (this.biI = gI, this._scene = gI.k_(), gI.attachPostProcess(this), this._engine = this._scene.DH(), this._scene.addPostProcess(this), this.uniqueId = thi … [truncated]
+               this._webGPUReady = 1 === this._shaderLanguage;
+               const JI = [];
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L107-L119` → after: `L162-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L162-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L162-L260) · [Before (L107-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L107-L119)

```diff
-             return JD.value += 1, sD
-           }(DD, JD, kD);
-         case "chromaticities":
-           return function(DD, JD) {
-             return {
-               redX: bD(DD, JD),
-               redY: bD(DD, JD),
-               greenX: bD(DD, JD),
-               greenY: bD(DD, JD),
-               blueX: bD(DD, JD),
-               blueY: bD(DD, JD),
-               whiteX: bD(DD, JD),
-               whiteY: bD(DD, JD)
+           }
+           _gatherImports() {
+             let II = arguments.length > 1 ? arguments[1] : void 0;
+             arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? II.push(Promise.all([iI.e(413).then((() => iI(67550)))])) : II.push(Promise.all([iI.e(414).then((() => iI(67553)))]))
+           }
+           getClassName() {
+             return "PostProcess"
+           }
+           DH() {
+             return this._engine
+           }
+           getEffect() {
+             return this._effectWrapper.drawWrapper.effect
+           }
+           shareOutputWith(II) {
+             return this._disposeTextures(), this._shareOutputWithPostProcess = II, this
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L121-L132` → after: `L262-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L262-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L262-L283) · [Before (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L121-L132)

```diff
-           }(DD, JD);
-         case "compression":
-           return function(DD, JD) {
-             return cD(DD, JD)
-           }(DD, JD);
-         case "box2i":
-           return function(DD, JD) {
-             return {
-               xMin: qD(DD, JD),
-               yMin: qD(DD, JD),
-               xMax: qD(DD, JD),
-               yMax: qD(DD, JD)
+             return II
+           }
+           activate(II) {
+             let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               iI = arguments.length > 2 ? arguments[2] : void 0;
+             const rI = null === II || void 0 !== II.cameraRigMode ? II || this.biI : null,
+               mI = rI?.k_() ?? II,
+               EI = mI.DH(),
+               gI = EI.getCaps().maxTextureSize,
+               wI = (JI ? JI.width : this._engine.getRenderWidth(!0)) * this._options | 0,
+               MI = (JI ? JI.height : this._engine.getRenderHeight(!0)) * this._options | 0;
+             let uI = this._options.width || wI,
+               xI = this._options.height || MI;
+             const kI = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
+             let eI = null;
+             if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L134-L165` → after: `L285-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L285-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L285-L553) · [Before (L134-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L134-L165)

```diff
-           }(DD, JD);
-         case "lineOrder":
-           return function(DD, JD) {
-             const FD = cD(DD, JD);
-             return fD[FD]
-           }(DD, JD);
-         case "float":
-           return bD(DD, JD);
-         case "v2f":
-           return function(DD, JD) {
-             return [bD(DD, JD), bD(DD, JD)]
-           }(DD, JD);
-         case "v3f":
-           return function(DD, JD) {
-             return [bD(DD, JD), bD(DD, JD), bD(DD, JD)]
-           }(DD, JD);
- ... (16 more removed lines; see GitHub link above)
+             return eI || (eI = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.WiI(wI / uI, MI / xI), this._engine.bindFramebuffer(eI, 0, wI, MI, this.forceFullscreenViewport)) : (this._scaleRatio.WiI(1, 1), this._engine.bindFramebuffer(eI, 0, void 0, void 0,  … [truncated]
+           }
+           get isSupported() {
+             return this._effectWrapper.drawWrapper.effect.isSupported
+           }
+           get aspectRatio() {
+             return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.aspectRatio : this._forcedOutputTexture ? this._forcedOutputTexture.width / this._forcedOutputTexture.height : this.width / this.height
+           }
+           isReady() {
+             return this._effectWrapper.isReady()
+           }
+           apply() {
+             if (!this._effectWrapper.isReady()) return null;
+             let II;
+             return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.DH().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaCo … [truncated]
+           }
+ ... (253 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L167-L171` → after: `L555-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L555-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L555-L565) · [Before (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L167-L171)

```diff
-     function KD(DD) {
-       for (let JD = 1; JD < DD.length; JD++) {
-         const FD = DD[JD - 1] + DD[JD] - 128;
-         DD[JD] = FD
-       }
+     function hI() {
+       qI || (qI = !0, LI.d.prototype.setTextureFromPostProcess = function(II, JI, iI) {
+         let pI = null;
+         JI && (JI._forcedOutputTexture ? pI = JI._forcedOutputTexture : JI._textures.data[JI._currentRenderTextureInd] && (pI = JI._textures.data[JI._currentRenderTextureInd])), this._bindTexture(II, pI?.texture ?? null, iI)
+       }, LI.d.prototype.setTextureFromPostProcessOutput = function(II, JI, iI) {
+         this._bindTexture(II, JI?._outputTexture?.texture ?? null, iI)
+       }, kI.b.prototype.setTextureFromPostProcess = function(II, JI) {
+         this._engine.setTextureFromPostProcess(this._samplers[II], JI, II)
+       }, kI.b.prototype.setTextureFromPostProcessOutput = function(II, JI) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[II], JI, II)
+       }, (0, DI.g)("BABYLON.PostProcess", HI))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L173-L207` → after: `L567-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L567-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L567-L577) · [Before (L173-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L173-L207)

```diff
- 
-     function ED(DD, JD) {
-       let FD = 0,
-         kD = Math.floor((DD.length + 1) / 2),
-         sD = 0;
-       const UD = DD.length - 1;
-       for (; !(sD > UD) && (JD[sD++] = DD[FD++], !(sD > UD));) JD[sD++] = DD[kD++]
-     }! function(DD) {
-       DD[DD.NO_COMPRESSION = 0] = "NO_COMPRESSION", DD[DD.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", DD[DD.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", DD[DD.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", DD[DD.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", DD[DD.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(SD || (SD = {})),
-     function(DD) {
-       DD[DD.INCREASING_Y = 0] = "INCREASING_Y", DD[DD.DECREASING_Y = 1] = "DECREASING_Y"
-     }(fD || (fD = {}));
-     const YD = 20000630;
- 
-     function MD(DD, JD) {
- ... (19 more removed lines; see GitHub link above)
+     var ZI = iI(43461),
+       KI = iI(46174),
+       yI = iI(43782),
+       cI = iI(43766),
+       nI = iI(43797),
+       CI = iI(43613),
+       FI = iI(43515),
+       NI = iI(43854);
+     class AI {
+       get renderList() {
+         return this._renderList
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L209-L213` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L579-L580) · [Before (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L209-L213)

```diff
-       if (0 != (-5 & sD)) throw new Error("Unsupported file format");
-       return {
-         version: FD,
-         spec: UD,
-         ...xD
+       set renderList(II) {
+         this._renderList !== II && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), II && (this._unObserveRenderList = (0, CI.k)(II, this._renderListHasChanged)), this._renderList = II)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L215-L224` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L582-L583) · [Before (L215-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L215-L224)

```diff
-     }
-     const ND = 32768,
-       aD = 65535;
- 
-     function RD(DD, JD, FD, kD, sD) {
-       for (; FD < DD;) JD = JD << 8 | ZD(kD, sD), FD += 8;
-       return {
-         l: JD >> (FD -= DD) & (1 << DD) - 1,
-         c: JD,
-         lc: FD
+       get disableImageProcessing() {
+         return this._disableImageProcessing
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L226-L231` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L585-L586) · [Before (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L226-L231)

```diff
-     }
- 
-     function HD(DD, JD, FD, kD) {
-       return {
-         c: DD = DD << 8 | ZD(FD, kD),
-         lc: JD += 8
+       set disableImageProcessing(II) {
+         II !== this._disableImageProcessing && (this._disableImageProcessing = II, this._scene.markAllMaterialsAsDirty(64))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L233-L251` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L588-L589) · [Before (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L233-L251)

```diff
-     }
- 
-     function oD(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-       if (DD == JD) {
-         if (kD < 8) {
-           const DD = HD(FD, kD, sD, UD);
-           FD = DD.c, kD = DD.lc
-         }
-         let DD = FD >> (kD -= 8);
-         if (DD = new Uint8Array([DD])[0], dD.value + DD > uD) return null;
-         const JD = xD[dD.value - 1];
-         for (; DD-- > 0;) xD[dD.value++] = JD
-       } else {
-         if (!(dD.value < uD)) return null;
-         xD[dD.value++] = DD
-       }
- ... (3 more removed lines; see GitHub link above)
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L253-L283` → after: `L591-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L591-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L591-L605) · [Before (L253-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L253-L283)

```diff
-     }
-     const gD = new Array(59);
- 
-     function vD(DD, JD, FD, kD, sD, UD) {
-       const xD = JD;
-       let dD = 0,
-         uD = 0;
-       for (; kD <= sD; kD++) {
-         if (xD.value - JD.value > FD) return;
-         let pD = RD(6, dD, uD, DD, xD);
-         const zD = pD.l;
-         if (dD = pD.c, uD = pD.lc, UD[kD] = zD, zD == BD) {
-           if (xD.value - JD.value > FD) throw new Error("Error in HufUnpackEncTable");
-           pD = RD(8, dD, uD, DD, xD);
-           let zD = pD.l + LD;
-           if (dD = pD.c, uD = pD.lc, kD + zD > sD + 1) throw new Error("Error in HufUnpackEncTable");
- ... (15 more removed lines; see GitHub link above)
+       set disableDepthPrePass(II) {
+         this._disableDepthPrePass = II, this._renderingManager.disableDepthPrePass = II
+       }
+       get name() {
+         return this._name
+       }
+       set name(II) {
+         if (this._name !== II) {
+           if (this._name = II, this._sceneUBOs)
+             for (let II = 0; II < this._sceneUBOs.length; ++II) this._sceneUBOs[II].name = `Scene ubo #${II} for ${this.name}`;
+           if (this._scene)
+             for (let II = 0; II < this._renderPassIds.length; ++II) {
+               const JI = this._renderPassIds[II];
+               this._engine._renderPassNames[JI] = `${this._name}#${II}`
+             }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L285-L287` → after: `L607-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L607-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L607-L706) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L285-L287)

```diff
-         for (let FD = 0; FD < yD; ++FD) {
-           const JD = DD[FD];
-           JD > 0 && (DD[FD] = JD | gD[JD]++ << 6)
+       }
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(II, JI) {
+         let iI;
+         iI = Array.isArray(II) ? II : [II];
+         for (let pI = 0; pI < iI.length; ++pI)
+           for (let II = 0; II < this.options.numPasses; ++II) {
+             let rI = iI[pI];
+ ... (84 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L289-L332` → after: `L708-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L708-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L708-L763) · [Before (L289-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L289-L332)

```diff
-       }(UD)
-     }
- 
-     function PD(DD) {
-       return 63 & DD
-     }
- 
-     function lD(DD) {
-       return DD >> 6
-     }
- 
-     function OD(DD, JD, FD, kD, sD, UD) {
-       const xD = FD.value,
-         dD = ID(JD, FD),
-         uD = ID(JD, FD);
-       FD.value += 4;
- ... (28 more removed lines; see GitHub link above)
+         if (this.renderListPredicate) {
+           this.renderList ? this.renderList.length = 0 : this.renderList = [];
+           const II = this._scene.meshes;
+           for (let JI = 0; JI < II.length; JI++) {
+             const iI = II[JI];
+             this.renderListPredicate(iI) && this.renderList.push(iI)
+           }
+         }
+         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
+       }
+       initRender(II, JI) {
+         const iI = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
+       }
+       finishRender() {
+         const II = this._scene;
+ ... (40 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L336-L360` → after: `L784-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L784-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L784-L838) · [Before (L336-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L336-L360)

```diff
-       }(zD, dD, uD, jD),
-       function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-         let pD = 0,
-           zD = 0;
-         const jD = xD,
-           tD = Math.trunc(kD.value + (sD + 7) / 8);
-         for (; kD.value < tD;) {
-           let sD = HD(pD, zD, FD, kD);
-           for (pD = sD.c, zD = sD.lc; zD >= eD;) {
-             const xD = JD[pD >> zD - eD & rD];
-             if (xD.len) {
-               zD -= xD.len;
-               const DD = oD(xD.lit, UD, pD, zD, FD, kD, dD, uD, jD);
-               DD && (pD = DD.c, zD = DD.lc)
-             } else {
-               if (!xD.p) throw new Error("hufDecode issues");
- ... (9 more removed lines; see GitHub link above)
+         return this._engine.currentRenderPassId = JI, iI
+       }
+       _prepareRenderingManager() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const iI = this._scene;
+         let pI, rI, mI = null;
+         const EI = this.renderList ? this.renderList : iI.frameGraph ? iI.meshes : iI.getActiveMeshes().data,
+           gI = this.renderList || iI.frameGraph ? EI.length : iI.getActiveMeshes().length;
+         if (this.getCustomRenderList && (mI = this.getCustomRenderList(II, EI, gI)), mI) pI = mI.length, rI = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !JI && !this._engine.isWebGPU) return EI;
+           this._defaultRenderListPrepared = !0, mI = EI, pI = gI, rI = !this.renderList || this.forceLayerMaskCheck
+         }
+         const wI = iI.activeCamera,
+           MI = this.cameraForLOD ?? wI,
+ ... (39 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L367-L374` → after: `L845-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L845-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L845-L848) · [Before (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L367-L374)

```diff
-         const yD = 8 - sD & 7;
-         for (pD >>= yD, zD -= yD; zD > 0;) {
-           const DD = JD[pD << eD - zD & rD];
-           if (!DD.len) throw new Error("HufDecode issues");
-           {
-             zD -= DD.len;
-             const JD = oD(DD.lit, UD, pD, zD, FD, kD, dD, uD, jD);
-             JD && (pD = JD.c, zD = JD.lc)
+         if (this.enableBoundingBoxRendering && uI && JI)
+           for (let xI = 0; xI < uI.renderList.length; xI++) {
+             const II = uI.renderList.data[xI];
+             this._activeBoundingBoxes.push(II)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L377-L379` → after: `L887-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L887-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L887-L896) · [Before (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L377-L379)

```diff
-       }(zD, jD, DD, FD, pD, uD, UD, sD, {
-         value: 0
-       })
+         if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(),  … [truncated]
+           for (const iI of this._sceneUBOs) iI.dispose();
+         this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
+       }
+       _rebuild() {
+         this.refreshRate === AI.REFRESHRATE_RENDER_ONCE && (this.refreshRate = AI.REFRESHRATE_RENDER_ONCE)
+       }
+       freeRenderingGroups() {
+         this._renderingManager && this._renderingManager.freeRenderingGroups()
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L381-L383` → after: `L898-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L898-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L898-L1358) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L381-L383)

```diff
- 
-     function QD(DD) {
-       return 65535 & DD
+     AI.REFRESHRATE_RENDER_ONCE = 0, AI.REFRESHRATE_RENDER_ONEVERYFRAME = 1, AI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var VI = iI(43498);
+     class bI extends KI.h {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(II) {
+         this._objectRenderer.renderListPredicate = II
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(II) {
+         this._objectRenderer.renderList = II
+       }
+       get particleSystemList() {
+ ... (445 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L387-L388` → after: `L1423-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1423-L1430) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L387-L388)

```diff
-       const JD = QD(DD);
-       return JD > 32767 ? JD - 65536 : JD
+       const JI = new DataView(II.buffer, II.byteOffset, II.byteLength);
+       let iI = 0;
+       for (let EI = 0; EI < tI.length; EI++)
+         if (JI.getUint8(iI++) !== tI[EI]) return ZI.e.Error("Not a babylon environment map"), null;
+       let pI, rI = "";
+       for (; pI = JI.getUint8(iI++);) rI += String.fromCharCode(pI);
+       let mI = JSON.parse(rI);
+       return mI = TI(mI), mI.binaryDataPosition = iI, mI.specular && (mI.specular.lodGenerationScale = mI.specular.lodGenerationScale || .8), mI
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L391-L397` → after: `L1433-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1433-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1433-L1438) · [Before (L391-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L391-L397)

```diff
-     function wD(DD, JD) {
-       const FD = XD(DD),
-         kD = XD(JD),
-         sD = FD + (1 & kD) + (kD >> 1);
-       return {
-         a: sD,
-         b: sD - kD
+     function TI(II) {
+       if (II.version > 2) throw new Error(`Unsupported babylon environment map version "${II.version}". Latest supported version is "2".`);
+       return 2 === II.version ? II : II = {
+         ...II,
+         version: 2,
+         imageType: sI
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L402-L407` → after: `L1443-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1443-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1443-L1452) · [Before (L402-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L402-L407)

```diff
-       const FD = QD(DD),
-         kD = QD(JD),
-         sD = FD - (kD >> 1) & aD;
-       return {
-         a: kD + sD - ND & aD,
-         b: sD
+       const iI = (JI = TI(JI)).specular;
+       let pI = Math.log2(JI.width);
+       if (pI = Math.round(pI) + 1, iI.mipmaps.length !== 6 * pI) throw new Error(`Unsupported specular mipmaps number "${iI.mipmaps.length}"`);
+       const rI = new Array(pI);
+       for (let mI = 0; mI < pI; mI++) {
+         rI[mI] = new Array(6);
+         for (let pI = 0; pI < 6; pI++) {
+           const EI = iI.mipmaps[6 * mI + pI];
+           rI[mI][pI] = new Uint8Array(II.buffer, II.byteOffset + JI.binaryDataPosition + EI.position, EI.length)
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L411-L452` → after: `L1457-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1457-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1457-L1465) · [Before (L411-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L411-L452)

```diff
-     function AD(DD, JD, FD, kD, sD, UD, xD) {
-       const dD = xD < 16384,
-         uD = FD > sD ? sD : FD;
-       let pD, zD, jD = 1;
-       for (; jD <= uD;) jD <<= 1;
-       for (jD >>= 1, pD = jD, jD >>= 1; jD >= 1;) {
-         zD = 0;
-         const xD = zD + UD * (sD - pD),
-           uD = UD * jD,
-           tD = UD * pD,
-           eD = kD * jD,
-           yD = kD * pD;
-         let hD, rD, GD, BD;
-         for (; zD <= xD; zD += tD) {
-           let sD = zD;
-           const UD = zD + kD * (FD - pD);
- ... (26 more removed lines; see GitHub link above)
+     function aI(II, JI) {
+       JI = TI(JI);
+       const iI = new Array(6),
+         pI = JI.irradiance?.irradianceTexture;
+       if (pI) {
+         if (6 !== pI.faces.length) throw new Error(`Incorrect irradiance texture faces number "${pI.faces.length}"`);
+         for (let rI = 0; rI < 6; rI++) {
+           const mI = pI.faces[rI];
+           iI[rI] = new Uint8Array(II.buffer, II.byteOffset + JI.binaryDataPosition + mI.position, mI.length)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L459-L460` → after: `L1471-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1471-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1471-L1484) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L459-L460)

```diff
-     function DJ(DD) {
-       return new DataView(DD.array.buffer, DD.offset.value, DD.size)
+     function OI(II, JI, iI) {
+       const pI = (iI = TI(iI)).specular;
+       if (!pI) return Promise.resolve([]);
+       II._lodGenerationScale = pI.lodGenerationScale;
+       const mI = [],
+         EI = dI(JI, iI);
+       mI.push(RI(II, EI, iI.imageType));
+       const gI = iI.irradiance?.irradianceTexture;
+       if (gI) {
+         const pI = aI(JI, iI);
+         let EI = null;
+         iI.irradiance?.irradianceTexture?.dominantDirection && (EI = rI.v.FromArray(iI.irradiance.irradianceTexture.dominantDirection)), mI.push(QI(II, pI, gI.size, iI.imageType, EI))
+       }
+       return Promise.all(mI)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L462-L481` → after: `L1486-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1486-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1486-L1502) · [Before (L462-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L462-L481)

```diff
- 
-     function JJ(DD) {
-       const JD = DD.viewer.buffer.slice(DD.offset.value, DD.offset.value + DD.size),
-         FD = new Uint8Array(function(DD) {
-           let JD = DD.byteLength;
-           const FD = [];
-           let kD = 0;
-           const sD = new DataView(DD);
-           for (; JD > 0;) {
-             const DD = sD.getInt8(kD++);
-             if (DD < 0) {
-               const UD = -DD;
-               JD -= UD + 1;
-               for (let DD = 0; DD < UD; DD++) FD.push(sD.getUint8(kD++))
-             } else {
-               const UD = DD;
- ... (4 more removed lines; see GitHub link above)
+     async function YI(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI) {
+       return await new Promise(((xI, kI) => {
+         if (iI) {
+           const iI = JI.createTexture(null, !0, !0, null, 1, null, (II => {
+             kI(II)
+           }), II);
+           pI?.onEffectCreatedObservable.addOnce((gI => {
+             gI.executeWhenCompiled((() => {
+               pI.externalTextureSamplerBinding = !0, pI.onApply = pI => {
+                 pI._bindTexture("textureSampler", iI), pI.setFloat2("scale", 1, JI._features.needsInvertingBitmap && II instanceof ImageBitmap ? -1 : 1)
+               }, JI.scenes.length && (JI.scenes[0].postProcessManager.directRender([pI], MI, !0, mI, EI), JI.restoreDefaultFramebuffer(), iI.dispose(), URL.revokeObjectURL(rI), xI())
+             }))
+           }))
+         } else {
+           if (JI._uploadImageToTexture(uI, II, mI, EI), gI) {
+             const iI = wI[EI];
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L483-L486` → after: `L1504-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1504-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1504-L1506) · [Before (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L483-L486)

```diff
-           return FD
-         }(JD)),
-         kD = new Uint8Array(FD.length);
-       return KD(FD), ED(FD, kD), new DataView(kD.buffer)
+           xI()
+         }
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L488-L493` → after: `L1508-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1508-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1508-L1511) · [Before (L488-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L488-L493)

```diff
- 
-     function FJ(DD) {
-       const JD = DD.array.slice(DD.offset.value, DD.offset.value + DD.size),
-         FD = fflate.unzlibSync(JD),
-         kD = new Uint8Array(FD.length);
-       return KD(FD), ED(FD, kD), new DataView(kD.buffer)
+     async function RI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sI;
+       const pI = II.DH();
+       II.format = 5, II.type = 0, II.generateMipMaps = !0, II._cachedAnisotropicFilteringLevel = null, pI.updateTextureSamplingMode(3, II), await UI(II, JI, !0, iI), II.isReady = !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L495-L507` → after: `L1513-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1513-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1513-L1557) · [Before (L495-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L495-L507)

```diff
- 
-     function kJ(DD) {
-       const JD = DD.array.slice(DD.offset.value, DD.offset.value + DD.size),
-         FD = fflate.unzlibSync(JD),
-         kD = DD.lines * DD.channels * DD.width,
-         sD = 1 == DD.type ? new Uint16Array(kD) : new Uint32Array(kD);
-       let UD = 0,
-         xD = 0;
-       const dD = new Array(4);
-       for (let uD = 0; uD < DD.lines; uD++)
-         for (let JD = 0; JD < DD.channels; JD++) {
-           let JD = 0;
-           switch (DD.type) {
+     async function QI(II, JI, iI) {
+       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sI,
+         rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const mI = II.DH(),
+         EI = new gI.d(mI, 5),
+         MI = new wI.c(mI, EI);
+       II._irradianceTexture = MI, MI._dominantDirection = rI, EI.isCube = !0, EI.format = 5, EI.type = 0, EI.generateMipMaps = !0, EI._cachedAnisotropicFilteringLevel = null, EI.generateMipMaps = !0, EI.width = iI, EI.height = iI, mI.updateTextureSamplingMode(3, EI), await UI(EI, … [truncated]
+     }
+     async function UI(II, JI, rI) {
+       let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sI;
+       if (!(0, pI.l)(II.width)) throw new Error("Texture size must be a power of two");
+       const MI = (0, mI.j)(II.width) + 1,
+         uI = II.DH();
+       let xI = !1,
+         kI = !1,
+         eI = null,
+ ... (29 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L509-L512` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1559) · [Before (L509-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L509-L512)

```diff
-               dD[0] = UD, dD[1] = dD[0] + DD.width, UD = dD[1] + DD.width;
-               for (let kD = 0; kD < DD.width; ++kD) {
-                 JD += FD[dD[0]++] << 8 | FD[dD[1]++], sD[xD] = JD, xD++
-               }
+               II._lodTextureMid = eI;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L515-L517` → after: `L1562-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1562-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1562-L1588) · [Before (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L515-L517)

```diff
-               dD[0] = UD, dD[1] = dD[0] + DD.width, dD[2] = dD[1] + DD.width, UD = dD[2] + DD.width;
-               for (let kD = 0; kD < DD.width; ++kD) {
-                 JD += FD[dD[0]++] << 24 | FD[dD[1]++] << 16 | FD[dD[2]++] << 8, sD[xD] = JD, xD++
+               II._lodTextureHigh = eI
+           }
+         }
+       }
+       const qI = [];
+       for (let iI = 0; iI < JI.length; iI++)
+         for (let pI = 0; pI < 6; pI++) {
+           const rI = JI[iI][pI],
+             mI = (0, fI.h)(rI),
+             gI = new Blob([mI], {
+               type: EI
+             }),
+             wI = URL.createObjectURL(gI);
+           let MI;
+           if (uI._features.forceBitmapOverHTMLImageElement) MI = uI.createImageBitmap(gI, {
+             premultiplyAlpha: "none",
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L521` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1608-L1615) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L521)

```diff
-       return new DataView(sD.buffer)
+         for (let mI = JI.length; mI < MI; mI++)
+           for (let JI = 0; JI < 6; JI++) uI._uploadArrayBufferViewToTexture(PI?.texture || II, iI, JI, mI)
+       }
+       if (PI) {
+         const JI = II._irradianceTexture;
+         II._irradianceTexture = null, uI._releaseTexture(II), PI._swapAndDie(II), II._irradianceTexture = JI
+       }
+       eI && eI.dispose(), kI && (II._lodTextureHigh && II._lodTextureHigh._texture && (II._lodTextureHigh._texture.isReady = !0), II._lodTextureMid && II._lodTextureMid._texture && (II._lodTextureMid._texture.isReady = !0), II._lodTextureLow && II._lodTextureLow._texture && (II._ … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L524-L564` → after: `L1618-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1618-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1618-L1622) · [Before (L524-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L524-L564)

```diff
-     function sJ(DD) {
-       const JD = DD.viewer,
-         FD = {
-           value: DD.offset.value
-         },
-         kD = new Uint16Array(DD.width * DD.scanlineBlockSize * (DD.channels * DD.type)),
-         sD = new Uint8Array(tD);
-       let UD = 0;
-       const xD = new Array(DD.channels);
-       for (let pD = 0; pD < DD.channels; pD++) xD[pD] = {}, xD[pD].start = UD, xD[pD].end = xD[pD].start, xD[pD].nx = DD.width, xD[pD].ny = DD.lines, xD[pD].size = DD.type, UD += xD[pD].nx * xD[pD].ny * xD[pD].size;
-       const dD = CD(JD, FD),
-         uD = CD(JD, FD);
-       if (uD >= tD) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
-       if (dD <= uD)
-         for (let pD = 0; pD < uD - dD + 1; pD++) sD[pD + dD] = cD(JD, FD);
-       const zD = new Uint16Array(jD),
- ... (25 more removed lines; see GitHub link above)
+     function lI(II, JI) {
+       const iI = (JI = TI(JI)).irradiance;
+       if (!iI) return;
+       const pI = new EI.d;
+       rI.v.FromArrayToRef(iI.x, 0, pI.x), rI.v.FromArrayToRef(iI.y, 0, pI.y), rI.v.FromArrayToRef(iI.z, 0, pI.z), rI.v.FromArrayToRef(iI.xx, 0, pI.xx), rI.v.FromArrayToRef(iI.yy, 0, pI.yy), rI.v.FromArrayToRef(iI.zz, 0, pI.zz), rI.v.FromArrayToRef(iI.yz, 0, pI.yz), rI.v.FromArray … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L566-L683` → after: `L1624-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1624-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1624-L1664) · [Before (L566-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L566-L683)

```diff
-     var UJ, xJ = FD(43397);
-     ! function(DD) {
-       DD[DD.Float = 0] = "Float", DD[DD.HalfFloat = 1] = "HalfFloat"
-     }(UJ || (UJ = {}));
-     class dJ {}
-     async function uJ(DD, JD, FD, kD) {
-       const sD = {
-         size: 0,
-         viewer: JD,
-         array: new Uint8Array(JD.buffer),
-         offset: FD,
-         width: DD.dataWindow.xMax - DD.dataWindow.xMin + 1,
-         height: DD.dataWindow.yMax - DD.dataWindow.yMin + 1,
-         channels: DD.channels.length,
-         channelLineOffsets: {},
-         scanOrder: () => 0,
- ... (102 more removed lines; see GitHub link above)
+     var vI = iI(56709);
+     let zI = !1;
+     class BI {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(II, JI, iI, pI, rI) {
+         if (Array.isArray(II)) return;
+         const mI = SI(II);
+         if (mI) {
+           JI.width = mI.width, JI.height = mI.width;
+           try {
+             zI || (zI = !0, wI.c.prototype._sphericalPolynomialTargetSize = 0, wI.c.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(wI.c.prototype, "sphericalPolynomial", {
+               get: function() {
+ ... (25 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L689-L715` → after: `L1667-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1667-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1667-L1693) · [Before (L689-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L689-L715)

```diff
- 
-     function pJ(DD, JD, FD, kD) {
-       const sD = {
-         value: 0
-       };
-       for (let UD = 0; UD < DD.height / DD.scanlineBlockSize; UD++) {
-         const xD = qD(FD, kD) - JD.dataWindow.yMin;
-         DD.size = ID(FD, kD), DD.lines = xD + DD.scanlineBlockSize > DD.height ? DD.height - xD : DD.scanlineBlockSize;
-         const dD = DD.size < DD.lines * DD.bytesPerLine && DD.uncompress ? DD.uncompress(DD) : DJ(DD);
-         kD.value += DD.size;
-         for (let FD = 0; FD < DD.scanlineBlockSize; FD++) {
-           const kD = UD * DD.scanlineBlockSize,
-             xD = FD + DD.scanOrder(kD);
-           if (xD >= DD.height) continue;
-           const uD = FD * DD.bytesPerLine,
-             pD = (DD.height - 1 - xD) * DD.outLineWidth;
- ... (11 more removed lines; see GitHub link above)
+   },
+   56740: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => MI,
+       h: () => uI
+     });
+     var pI = iI(43780),
+       rI = iI(43884),
+       mI = iI(43440),
+       EI = iI(43454),
+       gI = iI(43962);
+     const wI = {
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class MI {
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L720` → after: `L1855-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1855-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1855-L1865) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L720)

```diff
-     dJ.DefaultOutputType = UJ.HalfFloat, dJ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     uI.ForceGLSL = !1, uI._CustomShaderCodeProcessing = {}
+   },
+   56709: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => MI
+     });
+     var pI = iI(43596),
+       rI = iI(43620),
+       mI = iI(43587),
+       EI = iI(43605),
+       gI = iI(43672);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L722-L723` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1867-L1868) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L722-L723)

```diff
-       constructor() {
-         this.supportCascades = !1
+       constructor(II, JI, iI, pI) {
+         this.name = II, this.worldAxisForNormal = JI, this.worldAxisForFileX = iI, this.worldAxisForFileY = pI
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L725-L726` → after: `L1870-L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1870-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1870-L1873) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L725-L726)

```diff
-       loadCubeData(DD, JD, FD, kD, sD) {
-         throw ".exr not supported in Cube."
+     }
+     class MI {
+       static _NearestPow2Floor(II) {
+         return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L728-L740` → after: `L1875-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1875-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1875-L1912) · [Before (L728-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L728-L740)

```diff
-       loadData(DD, JD, FD) {
-         const sD = new DataView(DD.buffer),
-           UD = {
-             value: 0
-           },
-           xD = MD(sD, UD);
-         uJ(xD, sD, UD, dJ.DefaultOutputType).then((DD => {
-           pJ(DD, xD, sD, UD);
-           const kD = xD.dataWindow.xMax - xD.dataWindow.xMin + 1,
-             dD = xD.dataWindow.yMax - xD.dataWindow.yMin + 1;
-           FD(kD, dD, JD.generateMipMaps, !1, (() => {
-             const FD = JD.vG();
-             JD.format = xD.format, JD.type = DD.textureType, JD.invertY = !1, JD._gammaSpace = !xD.linearSpace, DD.byteArray && FD._uploadDataToTextureDirectly(JD, DD.byteArray, 0, 0, void 0, !0)
+       static ConvertCubeMapTextureToSphericalPolynomial(II) {
+         if (!II.isCube) return null;
+         II.k_()?.DH().flushFramebuffer();
+         const JI = II.getSize().width,
+           iI = II._sphericalPolynomialTargetSize,
+           pI = iI > 0 ? this._NearestPow2Floor(iI) : 0,
+           rI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
+           mI = pI > 0 && pI < JI && rI,
+           EI = mI ? Math.max(0, Math.round(Math.log2(JI / pI))) : 0,
+           gI = mI ? Math.max(1, Math.floor(JI / Math.pow(2, EI))) : JI,
+           wI = II.readPixels(0, EI, void 0, !1),
+           MI = II.readPixels(1, EI, void 0, !1);
+         let uI, xI;
+         II.isRenderTarget ? (uI = II.readPixels(3, EI, void 0, !1), xI = II.readPixels(2, EI, void 0, !1)) : (uI = II.readPixels(2, EI, void 0, !1), xI = II.readPixels(3, EI, void 0, !1));
+         const kI = II.readPixels(4, EI, void 0, !1),
+           eI = II.readPixels(5, EI, void 0, !1),
+ ... (22 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L746-L765` → after: `L1916-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1916-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1916-L1995) · [Before (L746-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L746-L765)

```diff
-     }
-     async function jJ(DD) {
-       const JD = new DataView(DD),
-         FD = {
-           value: 0
-         },
-         sD = MD(JD, FD);
-       try {
-         const DD = await uJ(sD, JD, FD, UJ.Float);
-         return pJ(DD, sD, JD, FD), DD.byteArray ? {
-           width: sD.dataWindow.xMax - sD.dataWindow.xMin + 1,
-           height: sD.dataWindow.yMax - sD.dataWindow.yMin + 1,
-           data: new Float32Array(DD.byteArray)
-         } : (kD.b.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
- ... (4 more removed lines; see GitHub link above)
+       static _AreaElement(II, JI) {
+         return Math.atan2(II * JI, Math.sqrt(II * II + JI * JI + 1))
+       }
+       static _DownsampleFace(II, JI, iI, pI) {
+         const rI = II instanceof Float32Array ? II : Float32Array.from(II),
+           mI = iI * iI * pI,
+           EI = new Float32Array(mI),
+           gI = JI / iI,
+           wI = 1 / (gI * gI);
+         for (let uI = 0; uI < iI; uI++) {
+           const II = Math.floor(uI * gI),
+             mI = Math.floor((uI + 1) * gI);
+           for (let MI = 0; MI < iI; MI++) {
+             const xI = Math.floor(MI * gI),
+               kI = Math.floor((MI + 1) * gI),
+               eI = (uI * iI + MI) * pI;
+ ... (64 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L767-L770` → after: `L1997-L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1997-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/381.js#L1997-L2115) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/381.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+     }
+     MI._FileFaces = [new wI("right", new pI.v(1, 0, 0), new pI.v(0, 0, -1), new pI.v(0, -1, 0)), new wI("left", new pI.v(-1, 0, 0), new pI.v(0, 0, 1), new pI.v(0, -1, 0)), new wI("up", new pI.v(0, 1, 0), new pI.v(1, 0, 0), new pI.v(0, 0, 1)), new wI("down", new pI.v(0, -1, 0), ne … [truncated]
+   },
+   56746: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       Dispose: () => HI,
+       DumpData: () => XI,
+       DumpDataAsync: () => LI,
+       DumpFramebuffer: () => DI,
+       DumpTools: () => qI,
+       EncodeImageAsync: () => PI,
+       RegisterDumpTools: () => ZI
+     });
+     var pI = iI(43640),
+       rI = iI(56740),
+       mI = iI(43740),
+ ... (103 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/382.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/382.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/382.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/382.js#L4-L6)

```diff
-   56161: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
+   56718: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       _IESTextureLoader: () => gI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/382.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/382.js#L8-L14)

```diff
-     var kD = FD(43135);
-     const sD = "bakedVertexAnimation",
-       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+     var pI = iI(43620);
+ 
+     function rI(II) {
+       return II.split(" ").filter((II => "" !== II)).map((II => parseFloat(II)))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L16-L27` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/382.js#L13-L18) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/382.js#L16-L27)

```diff
-   },
-   56112: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "bakedVertexAnimationDeclaration",
-       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function mI(II, JI, iI) {
+       for (; iI.length !== JI;) {
+         const JI = rI(II.lines[II.index++]);
+         iI.push(...JI)
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L29-L40` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/382.js#L20-L44) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/382.js#L29-L40)

```diff
-   },
-   56104: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "bonesDeclaration",
-       UD = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function EI(II, JI, iI) {
+       let rI = 0,
+         mI = 0,
+         EI = 0,
+         gI = 0,
+         wI = 0,
+         MI = 0;
+       for (let pI = 0; pI < II.numberOfHorizontalAngles - 1; pI++)
+         if (iI < II.horizontalAngles[pI + 1] || pI === II.numberOfHorizontalAngles - 2) {
+           mI = pI, EI = II.horizontalAngles[pI], gI = II.horizontalAngles[pI + 1];
+           break
+         } for (let pI = 0; pI < II.numberOfVerticalAngles - 1; pI++)
+         if (JI < II.verticalAngles[pI + 1] || pI === II.numberOfVerticalAngles - 2) {
+           rI = pI, wI = II.verticalAngles[pI], MI = II.verticalAngles[pI + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L42-L395` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/382.js#L46-L100) · [Before (L42-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/382.js#L42-L395)

```diff
-   },
-   56153: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "bonesVertex",
-       UD = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56170: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (338 more removed lines; see GitHub link above)
+     class gI {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(II, JI, iI) {
+         const pI = function(II) {
+           const JI = {
+               lines: new TextDecoder("utf-8").decode(II).split("\n"),
+               index: 0
+             },
+             iI = {
+               version: JI.lines[0],
+               candelaValues: [],
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/383.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/383.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08)

#### 1. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L4-L57` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/383.js#L4) · [Before (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/383.js#L4-L57)

```diff
-   56095: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
-     });
-     var kD = FD(43135);
-     FD(56083), FD(56091);
-     const sD = "defaultUboDeclaration",
-       UD = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56121: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (38 more removed lines; see GitHub link above)
+   56729: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L59` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/383.js#L6) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/383.js#L59)

```diff
-       defaultPixelShader: () => KJ
+       _BasisTextureLoader: () => HI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L61-L83` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/383.js#L8-L135) · [Before (L61-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/383.js#L61-L83)

```diff
-     var kD = FD(43135);
-     const sD = "decalFragmentDeclaration",
-       UD = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-         name: sD,
-         shader: UD
-       },
-       dD = "defaultFragmentDeclaration",
-       uD = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     kD.b.IncludesShadersStore[dD] || (kD.b.IncludesShadersStore[dD] = uD);
-     const pD = {
-       name: dD,
-       shader: uD
-     };
-     var zD = FD(56083),
- ... (7 more removed lines; see GitHub link above)
+     var pI, rI = iI(43740),
+       mI = iI(43461),
+       EI = iI(46174),
+       gI = iI(43435);
+ 
+     function wI() {
+       const II = 0,
+         JI = 1,
+         iI = 2,
+         pI = 3,
+         rI = 6,
+         mI = 8,
+         EI = 9,
+         gI = 10,
+         wI = 14;
+       let MI = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L85-L86` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/383.js#L137-L138) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/383.js#L85-L86)

```diff
-       name: hD,
-       shader: rD
+       JSModuleURL: `${rI.c._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${rI.c._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L88-L95` → after: `L140-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L140-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/383.js#L140-L234) · [Before (L88-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/383.js#L88-L95)

```diff
-     var BD = FD(56121),
-       LD = FD(56101);
-     const SD = "lightFragmentDeclaration",
-       fD = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
-     kD.b.IncludesShadersStore[SD] || (kD.b.IncludesShadersStore[SD] = fD);
-     const nD = {
-         name: SD,
-         shader: fD
+     let uI = null,
+       xI = null,
+       kI = 0;
+     const eI = async () => (uI || (uI = new Promise(((II, JI) => {
+       xI ? II(xI) : rI.c.LoadFileAsync(rI.c.GetBabylonScriptURL(MI.WasmModuleURL)).then((iI => {
+         if ("function" !== typeof URL) return JI("Basis transcoder requires an environment with a URL constructor");
+         const pI = URL.createObjectURL(new Blob([`(${wI})()`], {
+           type: "application/javascript"
+         }));
+         xI = new Worker(pI), async function(II, JI, iI) {
+           return await new Promise(((pI, mI) => {
+             const EI = JI => {
+               "init" === JI.data.action ? (II.removeEventListener("message", EI), pI(II)) : "error" === JI.data.action && mI(JI.data.error || "error initializing worker")
+             };
+             II.addEventListener("message", EI), II.postMessage({
+               action: "init",
+ ... (79 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L97-L151` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/383.js#L236-L237) · [Before (L97-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/383.js#L97-L151)

```diff
-       qD = "lightUboDeclaration",
-       ID = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
-     kD.b.IncludesShadersStore[qD] || (kD.b.IncludesShadersStore[qD] = ID);
-     const cD = {
-         name: qD,
-         shader: ID
-       },
-       CD = "ltcHelperFunctions",
-       ZD = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
-     kD.b.IncludesShadersStore[CD] || (kD.b.IncludesShadersStore[CD] = ZD);
-     const VD = {
-         name: CD,
-         shader: ZD
-       },
-       bD = "clusteredLightingFunctions",
-       TD = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
- ... (39 more removed lines; see GitHub link above)
+       TranscodeAsync: PI,
+       LoadTextureFromTranscodeResult: LI
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L153-L231` → after: `L239-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L239-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/383.js#L239-L284) · [Before (L153-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/383.js#L153-L231)

```diff
-     var QD = FD(56210),
-       XD = FD(56219);
-     const wD = "textureRepetitionFunctions",
-       WD = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
-     kD.b.IncludesShadersStore[wD] || (kD.b.IncludesShadersStore[wD] = WD);
-     const AD = {
-         name: wD,
-         shader: WD
-       },
-       DJ = "bumpFragmentMainFunctions",
-       JJ = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
-     kD.b.IncludesShadersStore[DJ] || (kD.b.IncludesShadersStore[DJ] = JJ);
-     const FJ = {
-         name: DJ,
-         shader: JJ
-       },
- ... (63 more removed lines; see GitHub link above)
+     class HI {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(II, JI, iI, pI, mI) {
+         if (Array.isArray(II)) return;
+         const EI = JI.DH().getCaps(),
+           gI = {
+             supportedCompressionFormats: {
+               etc1: !!EI.etc1,
+               s3tc: !!EI.s3tc,
+               pvrtc: !!EI.pvrtc,
+               etc2: !!EI.etc2,
+               astc: !!EI.astc,
+               bc7: !!EI.bptc
+             }
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/384.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/384.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/384.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/384.js#L4-L6)

```diff
-   56234: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
+   56750: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       _HDRTextureLoader: () => uI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/384.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/384.js#L8-L14)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneFragment",
-       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+     var pI = iI(43596);
+     class rI {
+       static ConvertPanoramaToCubemap(II, JI, iI, pI) {
+         let rI, mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           EI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!II) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (II.length != JI * iI * 3) {
+           if (II.length != JI * iI * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           rI = 4
+         } else rI = 3;
+         return {
+           front: this.CreateCubemapTexture(pI, this.FACE_FRONT, II, JI, iI, mI, EI, rI),
+           back: this.CreateCubemapTexture(pI, this.FACE_BACK, II, JI, iI, mI, EI, rI),
+           left: this.CreateCubemapTexture(pI, this.FACE_LEFT, II, JI, iI, mI, EI, rI),
+           right: this.CreateCubemapTexture(pI, this.FACE_RIGHT, II, JI, iI, mI, EI, rI),
+           up: this.CreateCubemapTexture(pI, this.FACE_UP, II, JI, iI, mI, EI, rI),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/384.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/384.js#L16-L27)

```diff
-   },
-   56222: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "clipPlaneFragmentDeclaration",
-       UD = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function mI(II, JI, iI, pI, rI, mI) {
+       rI > 0 ? (rI = function(II, JI) {
+         return JI > 1023 ? II * Math.pow(2, 1023) * Math.pow(2, JI - 1023) : JI < -1074 ? II * Math.pow(2, -1074) * Math.pow(2, JI + 1074) : II * Math.pow(2, JI)
+       }(1, rI - 136), II[mI + 0] = JI * rI, II[mI + 1] = iI * rI, II[mI + 2] = pI * rI) : (II[mI + 0] = 0, II[mI + 1] = 0, II[mI + 2] = 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L29-L40` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/384.js#L82-L86) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/384.js#L29-L40)

```diff
-   },
-   56249: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "fogFragment",
-       UD = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function EI(II, JI) {
+       let iI, pI = "";
+       for (let rI = JI; rI < II.length - JI && (iI = String.fromCharCode(II[rI]), "\n" != iI); rI++) pI += iI;
+       return pI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L42-L53` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/384.js#L88-L109) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/384.js#L42-L53)

```diff
-   },
-   56226: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "fogFragmentDeclaration",
-       UD = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function gI(II) {
+       let JI = EI(II, 0);
+       if ("#" != JI[0] || "?" != JI[1]) throw "Bad HDR Format.";
+       let iI = !1,
+         pI = !1,
+         rI = 0;
+       do {
+         rI += JI.length + 1, JI = EI(II, rI), "FORMAT=32-bit_rle_rgbe" == JI ? pI = !0 : 0 == JI.length && (iI = !0)
+       } while (!iI);
+       if (!pI) throw "HDR Bad header format, unsupported FORMAT";
+       rI += JI.length + 1, JI = EI(II, rI);
+       const mI = /^-Y (.*) \+X (.*)$/g.exec(JI);
+       if (!mI || mI.length < 3) throw "HDR Bad header format, no size";
+       const gI = parseInt(mI[2]),
+         wI = parseInt(mI[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L55-L66` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/384.js#L111-L137) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/384.js#L55-L66)

```diff
-   },
-   56101: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "helperFunctions",
-       UD = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function wI(II, JI) {
+       return function(II, JI) {
+         let iI = JI.height;
+         const pI = JI.width;
+         let rI, EI, gI, wI, uI, xI, kI, eI, PI = JI.dataPosition;
+         const DI = new ArrayBuffer(4 * pI),
+           LI = new Uint8Array(DI),
+           XI = new ArrayBuffer(JI.width * JI.height * 4 * 3),
+           HI = new Float32Array(XI);
+         for (; iI > 0;) {
+           if (rI = II[PI++], EI = II[PI++], gI = II[PI++], wI = II[PI++], 2 != rI || 2 != EI || 128 & gI || JI.width < 8 || JI.width > 32767) return MI(II, JI);
+           if ((gI << 8 | wI) != pI) throw "HDR Bad header format, wrong scan line width";
+           for (xI = 0, eI = 0; eI < 4; eI++)
+             for (kI = (eI + 1) * pI; xI < kI;)
+               if (rI = II[PI++], EI = II[PI++], rI > 128) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L68-L79` → after: `L139-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/384.js#L139-L150) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/384.js#L68-L79)

```diff
-   },
-   56210: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "imageProcessingDeclaration",
-       UD = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function MI(II, JI) {
+       let iI = JI.height;
+       const pI = JI.width;
+       let rI, EI, gI, wI, MI, uI = JI.dataPosition;
+       const xI = new ArrayBuffer(JI.width * JI.height * 4 * 3),
+         kI = new Float32Array(xI);
+       for (; iI > 0;) {
+         for (MI = 0; MI < JI.width; MI++) rI = II[uI++], EI = II[uI++], gI = II[uI++], wI = II[uI++], mI(kI, rI, EI, gI, wI, (JI.height - iI) * pI * 3 + 3 * MI);
+         iI--
+       }
+       return kI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L81-L145` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/384.js#L152-L171) · [Before (L81-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/384.js#L81-L145)

```diff
-   },
-   56219: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "imageProcessingFunctions",
-       UD = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56139: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (49 more removed lines; see GitHub link above)
+     rI.FACE_LEFT = [new pI.v(-1, -1, -1), new pI.v(1, -1, -1), new pI.v(-1, 1, -1), new pI.v(1, 1, -1)], rI.FACE_RIGHT = [new pI.v(1, -1, 1), new pI.v(-1, -1, 1), new pI.v(1, 1, 1), new pI.v(-1, 1, 1)], rI.FACE_FRONT = [new pI.v(1, -1, -1), new pI.v(1, -1, 1), new pI.v(1, 1, -1), … [truncated]
+     class uI {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(II, JI, iI) {
+         const pI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
+           rI = gI(pI),
+           mI = wI(pI, rI),
+           EI = rI.width * rI.height,
+           MI = new Float32Array(4 * EI);
+         for (let gI = 0; gI < EI; gI += 1) MI[4 * gI] = mI[3 * gI], MI[4 * gI + 1] = mI[3 * gI + 1], MI[4 * gI + 2] = mI[3 * gI + 2], MI[4 * gI + 3] = 1;
+         iI(rI.width, rI.height, JI.generateMipMaps, !1, (() => {
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/385.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/385.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L6)

```diff
-   56234: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
+   56757: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       _KTXTextureLoader: () => DI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L8-L121` → after: `L8-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L8-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/385.js#L8-L451) · [Before (L8-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/385.js#L8-L121)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneFragment",
-       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56222: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "clipPlaneFragmentDeclaration",
-       UD = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (98 more removed lines; see GitHub link above)
+     var pI = iI(43461);
+     class rI {
+       constructor(II, JI) {
+         if (this.data = II, this.isInvalid = !1, !rI.IsValid(II)) return this.isInvalid = !0, void pI.e.Error("texture missing KTX identifier");
+         const iI = Uint32Array.BYTES_PER_ELEMENT,
+           mI = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * iI),
+           EI = 67305985 === mI.getUint32(0, !0);
+         return this.glType = mI.getUint32(1 * iI, EI), this.glTypeSize = mI.getUint32(2 * iI, EI), this.glFormat = mI.getUint32(3 * iI, EI), this.glInternalFormat = mI.getUint32(4 * iI, EI), this.glBaseInternalFormat = mI.getUint32(5 * iI, EI), this.pixelWidth = mI.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(II, JI) {
+         switch (this.loadType) {
+           case rI.COMPRESSED_2D:
+             this._upload2DCompressedLevels(II, JI);
+           case rI.TEX_2D:
+           case rI.COMPRESSED_3D:
+           case rI.TEX_3D:
+ ... (428 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/386.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/386.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/386.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/386.js#L4-L6)

```diff
-   56101: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
+   56764: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       _TGATextureLoader: () => gI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/386.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/386.js#L8-L11)

```diff
-     var kD = FD(43135);
-     const sD = "helperFunctions",
-       UD = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     var pI = iI(43461);
+ 
+     function rI(II) {
+       let JI = 0;
+       return {
+         id_length: II[JI++],
+         colormap_type: II[JI++],
+         image_type: II[JI++],
+         colormap_index: II[JI++] | II[JI++] << 8,
+         colormap_length: II[JI++] | II[JI++] << 8,
+         colormap_size: II[JI++],
+         origin: [II[JI++] | II[JI++] << 8, II[JI++] | II[JI++] << 8],
+         width: II[JI++] | II[JI++] << 8,
+         height: II[JI++] | II[JI++] << 8,
+         pixel_size: II[JI++],
+         flags: II[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L13-L30` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/386.js#L88-L171) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/386.js#L13-L30)

```diff
-       name: sD,
-       shader: UD
-     }
-   },
-   67059: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       rgbdDecodePixelShader: () => uD
-     });
-     var kD = FD(43135),
-       sD = FD(56101);
-     const UD = "rgbdDecodePixelShader",
-       xD = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     kD.b.ShadersStore[UD] || (kD.b.ShadersStore[UD] = xD);
-     const dD = [sD.d];
-     for (const pD of dD) kD.b.IncludesShadersStore[pD.name] || (kD.b.IncludesShadersStore[pD.name] = pD.shader);
-     const uD = {
- ... (2 more removed lines; see GitHub link above)
+       GetTGAHeader: rI,
+       UploadContent: mI,
+       _getImageData8bits: function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
+         const MI = iI,
+           uI = JI,
+           xI = II.width,
+           kI = II.height;
+         let eI, PI, DI, LI = 0;
+         const XI = new Uint8Array(xI * kI * 4);
+         for (DI = pI; DI !== mI; DI += rI)
+           for (PI = EI; PI !== wI; PI += gI, LI++) eI = MI[LI], XI[4 * (PI + xI * DI) + 3] = 255, XI[4 * (PI + xI * DI) + 2] = uI[3 * eI + 0], XI[4 * (PI + xI * DI) + 1] = uI[3 * eI + 1], XI[4 * (PI + xI * DI) + 0] = uI[3 * eI + 2];
+         return XI
+       },
+       _getImageData16bits: function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
+         const MI = iI,
+           uI = II.width,
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/387.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/387.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358)

#### 1. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/387.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/387.js#L4-L6)

```diff
-   56101: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
+   56766: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       ReadExrDataAsync: () => xJ,
+       _ExrTextureLoader: () => uJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L8-L30` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/387.js#L9-L771) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/387.js#L8-L30)

```diff
-     var kD = FD(43135);
-     const sD = "helperFunctions",
-       UD = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   67074: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       rgbdEncodePixelShader: () => uD
-     });
-     var kD = FD(43135),
-       sD = FD(56101);
-     const UD = "rgbdEncodePixelShader",
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(43461),
+       rI = iI(43620),
+       mI = iI(43710);
+     const EI = 4,
+       gI = 4,
+       wI = 1,
+       MI = 2,
+       uI = 8,
+       xI = 65536,
+       kI = xI >> 3,
+       eI = 14,
+       PI = 65537,
+       DI = 1 << eI,
+       LI = DI - 1,
+       XI = 59,
+       HI = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/388.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/388.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L4)

```diff
-   56161: (DD, JD, FD) => {
+   56856: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L6)

```diff
-       c: () => xD
+       b: () => EI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L8)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L17)

```diff
-   56112: (DD, JD, FD) => {
+   56809: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L19)

```diff
-       e: () => xD
+       c: () => EI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L21)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L30)

```diff
-   56104: (DD, JD, FD) => {
+   56806: (II, JI, iI) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L32)

```diff
-       e: () => xD
+       d: () => EI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L34)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L43)

```diff
-   56153: (DD, JD, FD) => {
+   56847: (II, JI, iI) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L45)

```diff
-       b: () => xD
+       c: () => EI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L47)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L56)

```diff
-   56170: (DD, JD, FD) => {
+   56865: (II, JI, iI) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L58)

```diff
-       e: () => xD
+       b: () => EI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L60)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L69)

```diff
-   56126: (DD, JD, FD) => {
+   56822: (II, JI, iI) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L71)

```diff
-       b: () => xD
+       d: () => EI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L73)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L82)

```diff
-   56175: (DD, JD, FD) => {
+   56794: (II, JI, iI) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L84` → after: `L84-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L84-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L84-L98) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L84)

```diff
-       c: () => xD
+       b: () => EI
+     });
+     var pI = iI(43466);
+     iI(56779), iI(56786);
+     const rI = "defaultUboDeclaration",
+       mI = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     const EI = {
+       name: rI,
+       shader: mI
+     }
+   },
+   56874: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L86` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L100) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L86)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L95` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L109) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L95)

```diff
-   56131: (DD, JD, FD) => {
+   56831: (II, JI, iI) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L97` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L111) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L97)

```diff
-       e: () => xD
+       d: () => EI
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L99` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L113) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L99)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L108` → after: `L122-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L122-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L122-L135) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L108)

```diff
-   56114: (DD, JD, FD) => {
+   56799: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI
+     });
+     var pI = iI(43466);
+     const rI = "helperFunctions",
+       mI = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     const EI = {
+       name: rI,
+       shader: mI
+     }
+   },
+   56812: (II, JI, iI) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L112` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L139) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L112)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L121` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L148) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L121)

```diff
-   56145: (DD, JD, FD) => {
+   56845: (II, JI, iI) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L123` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L150) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L123)

```diff
-       d: () => xD
+       c: () => EI
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L125` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L152) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L125)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L134` → after: `L161-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L161-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L161-L213) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L134)

```diff
-   56184: (DD, JD, FD) => {
+   56838: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => EI
+     });
+     var pI = iI(43466);
+     const rI = "logDepthDeclaration",
+       mI = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     const EI = {
+       name: rI,
+       shader: mI
+     }
+   },
+   56888: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI
+ ... (37 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L138` → after: `L217-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L217-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L217-L230) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L138)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
+     const rI = "sceneUboDeclaration",
+       mI = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     const EI = {
+       name: rI,
+       shader: mI
+     }
+   },
+   56879: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => EI
+     });
+     var pI = iI(43466);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L147` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L239) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L147)

```diff
-   56438: (DD, JD, FD) => {
+   56774: (II, JI, iI) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L149-L164` → after: `L241-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L241-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L241-L389) · [Before (L149-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L149-L164)

```diff
-       colorVertexShader: () => BD
-     });
-     var kD = FD(43135),
-       sD = FD(56104),
-       UD = FD(56112),
-       xD = FD(56126),
-       dD = FD(56131),
-       uD = FD(56114),
-       pD = FD(56145),
-       zD = FD(56153),
-       jD = FD(56161),
-       tD = FD(56170),
-       eD = FD(56175),
-       yD = FD(56184);
-     const hD = "colorVertexShader",
-       rD = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+       defaultVertexShader: () => FJ
+     });
+     var pI = iI(43466);
+     const rI = "decalVertexDeclaration",
+       mI = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     const EI = {
+         name: rI,
+         shader: mI
+       },
+       gI = "defaultVertexDeclaration",
+       wI = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     pI.b.IncludesShadersStore[gI] || (pI.b.IncludesShadersStore[gI] = wI);
+     const MI = {
+       name: gI,
+       shader: wI
+ ... (133 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L166` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/388.js#L391) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/388.js#L166)

```diff
-     const GD = [sD.e, UD.e, xD.b, dD.e, uD.b, pD.d, zD.b, jD.c, tD.e, eD.c, yD.d];
+     const CJ = [EI, MI, uI.d, xI.c, kI.b, DI, LI.b, XI.d, HI.c, qI.b, KI, yI.b, CI, AI, VI.d, bI.d, jI, sI, TI, OI, YI.d, UI, zI, BI.c, IJ.c, JJ.b, rJ, gJ, uJ, eJ, PJ.b, DJ.e, HJ, qJ.c, KJ, yJ.e];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/389.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/389.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L4)

```diff
-   56170: (DD, JD, FD) => {
+   56794: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L6)

```diff
-       e: () => xD
+       b: () => EI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L8-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L8-L11) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L8-L10)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneVertex",
-       UD = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var pI = iI(43466);
+     iI(56779), iI(56786);
+     const rI = "defaultUboDeclaration",
+       mI = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L17` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L18) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L17)

```diff
-   56126: (DD, JD, FD) => {
+   56814: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L21-L23` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L22-L24) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L21-L23)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneVertexDeclaration",
-       UD = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     var pI = iI(43466);
+     const rI = "mainUVVaryingDeclaration",
+       mI = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L30` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L31) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L30)

```diff
-   56175: (DD, JD, FD) => {
+   56786: (II, JI, iI) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L34-L36` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L35-L37) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L34-L36)

```diff
-     var kD = FD(43135);
-     const sD = "fogVertex",
-       UD = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     var pI = iI(43466);
+     const rI = "meshUboDeclaration",
+       mI = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L43` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L44) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L43)

```diff
-   56131: (DD, JD, FD) => {
+   56779: (II, JI, iI) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L45` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L46) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L45)

```diff
-       e: () => xD
+       d: () => EI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L47-L49` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L48-L50) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L47-L49)

```diff
-     var kD = FD(43135);
-     const sD = "fogVertexDeclaration",
-       UD = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     var pI = iI(43466);
+     const rI = "sceneUboDeclaration",
+       mI = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L56-L58` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L57-L59) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L56-L58)

```diff
-   56139: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
+   56897: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       defaultPixelShader: () => GJ
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L60-L62` → after: `L61-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L61-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L61-L70) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L60-L62)

```diff
-     var kD = FD(43135);
-     const sD = "logDepthDeclaration",
-       UD = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     var pI = iI(43466);
+     const rI = "decalFragmentDeclaration",
+       mI = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     const EI = {
+         name: rI,
+         shader: mI
+       },
+       gI = "defaultFragmentDeclaration",
+       wI = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L67-L75` → after: `L75-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L75-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L75-L82) · [Before (L67-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L67-L75)

```diff
-     }
-   },
-   56189: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "logDepthVertex",
-       UD = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     };
+     var uI = iI(56779),
+       xI = iI(56786),
+       kI = iI(56794),
+       eI = iI(56900),
+       PI = iI(56902);
+     const DI = "oitDeclaration",
+       LI = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L80-L94` → after: `L87-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L87-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L87-L225) · [Before (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L80-L94)

```diff
-     }
-   },
-   68821: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       particlesVertexShader: () => eD
-     });
-     var kD = FD(43135),
-       sD = FD(56126),
-       UD = FD(56131),
-       xD = FD(56139),
-       dD = FD(56170),
-       uD = FD(56175),
-       pD = FD(56189);
-     const zD = "particlesVertexShader",
-       jD = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+     };
+     var HI = iI(56814),
+       qI = iI(56799);
+     const hI = "lightFragmentDeclaration",
+       ZI = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     pI.b.IncludesShadersStore[hI] || (pI.b.IncludesShadersStore[hI] = ZI);
+     const KI = {
+         name: hI,
+         shader: ZI
+       },
+       yI = "lightUboDeclaration",
+       cI = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     pI.b.IncludesShadersStore[yI] || (pI.b.IncludesShadersStore[yI] = cI);
+     const nI = {
+         name: yI,
+         shader: cI
+ ... (123 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L96` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/389.js#L227) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/389.js#L96)

```diff
-     const tD = [sD.b, UD.e, xD.c, dD.e, uD.c, pD.d];
+     const WJ = [EI, MI, uI.d, xI.c, kI.b, eI.d, PI.e, XI, HI.b, qI.b, KI, nI, NI, bI, jI, sI, TI, OI, QI, UI.e, lI.b, BI, iJ, mJ, EJ.e, gJ.d, wJ.b, MJ.d, kJ, DJ, HJ, ZJ, cJ, nJ.e, CJ.e, AJ];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/390.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/390.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L4)

```diff
-   56170: (DD, JD, FD) => {
+   56932: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L6)

```diff
-       e: () => xD
+       d: () => EI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L8-L10)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneVertex",
-       UD = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var pI = iI(43466);
+     const rI = "clipPlaneFragment",
+       mI = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L17)

```diff
-   56126: (DD, JD, FD) => {
+   56915: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L19)

```diff
-       b: () => xD
+       e: () => EI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L21-L23)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneVertexDeclaration",
-       UD = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     var pI = iI(43466);
+     const rI = "clipPlaneFragmentDeclaration",
+       mI = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L30)

```diff
-   56175: (DD, JD, FD) => {
+   56943: (II, JI, iI) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L32)

```diff
-       c: () => xD
+       e: () => EI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L34-L36)

```diff
-     var kD = FD(43135);
-     const sD = "fogVertex",
-       UD = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     var pI = iI(43466);
+     const rI = "fogFragment",
+       mI = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L43)

```diff
-   56131: (DD, JD, FD) => {
+   56924: (II, JI, iI) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L45)

```diff
-       e: () => xD
+       b: () => EI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L47-L49)

```diff
-     var kD = FD(43135);
-     const sD = "fogVertexDeclaration",
-       UD = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     var pI = iI(43466);
+     const rI = "fogFragmentDeclaration",
+       mI = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L56)

```diff
-   56139: (DD, JD, FD) => {
+   56799: (II, JI, iI) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L58)

```diff
-       c: () => xD
+       b: () => EI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L60` → after: `L60-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L60-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L60-L99) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L60)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
+     const rI = "helperFunctions",
+       mI = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     const EI = {
+       name: rI,
+       shader: mI
+     }
+   },
+   56904: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI
+     });
+     var pI = iI(43466);
+     const rI = "imageProcessingDeclaration",
+       mI = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
+ ... (24 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L69` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L108) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L69)

```diff
-   56189: (DD, JD, FD) => {
+   56935: (II, JI, iI) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L71` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L110) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L71)

```diff
-       d: () => xD
+       e: () => EI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L73-L75` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L112-L114) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L73-L75)

```diff
-     var kD = FD(43135);
-     const sD = "logDepthVertex",
-       UD = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     var pI = iI(43466);
+     const rI = "logDepthFragment",
+       mI = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L82-L84` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L121-L123) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L82-L84)

```diff
-   68833: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       skyVertexShader: () => eD
+   56900: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => EI
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L86-L97` → after: `L125-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L125-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/390.js#L125-L142) · [Before (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/390.js#L86-L97)

```diff
-     var kD = FD(43135),
-       sD = FD(56139),
-       UD = FD(56126),
-       xD = FD(56131),
-       dD = FD(56170),
-       uD = FD(56189),
-       pD = FD(56175);
-     const zD = "skyVertexShader",
-       jD = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
-     kD.b.ShadersStore[zD] || (kD.b.ShadersStore[zD] = jD);
-     const tD = [sD.c, UD.b, xD.e, dD.e, uD.d, pD.c];
-     for (const yD of tD) kD.b.IncludesShadersStore[yD.name] || (kD.b.IncludesShadersStore[yD.name] = yD.shader);
+     var pI = iI(43466);
+     const rI = "objectIdFunctions",
+       mI = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     const EI = {
+       name: rI,
+       shader: mI
+     }
+   },
+   56902: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI
+     });
+     var pI = iI(43466);
+     iI(56900);
+     const rI = "prePassDeclaration",
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/391.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/391.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L4)

```diff
-   56234: (DD, JD, FD) => {
+   56932: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L6)

```diff
-       b: () => xD
+       d: () => EI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L8)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L17)

```diff
-   56222: (DD, JD, FD) => {
+   56915: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L19)

```diff
-       b: () => xD
+       e: () => EI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L21)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L30)

```diff
-   56249: (DD, JD, FD) => {
+   56943: (II, JI, iI) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L32)

```diff
-       d: () => xD
+       e: () => EI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L34)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L43)

```diff
-   56226: (DD, JD, FD) => {
+   56924: (II, JI, iI) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L45)

```diff
-       e: () => xD
+       b: () => EI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L47)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L56` → after: `L56-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L56-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L56-L95) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L56)

```diff
-   56444: (DD, JD, FD) => {
+   56799: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI
+     });
+     var pI = iI(43466);
+     const rI = "helperFunctions",
+       mI = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
+     const EI = {
+       name: rI,
+       shader: mI
+     }
+   },
+   56838: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => EI
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L58` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L97) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L58)

```diff
-       colorPixelShader: () => jD
+       skyPixelShader: () => XI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L60-L66` → after: `L99-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L99-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L99-L115) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L60-L66)

```diff
-     var kD = FD(43135),
-       sD = FD(56222),
-       UD = FD(56226),
-       xD = FD(56234),
-       dD = FD(56249);
-     const uD = "colorPixelShader",
-       pD = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     var pI = iI(43466),
+       rI = iI(56915),
+       mI = iI(56838),
+       EI = iI(56924),
+       gI = iI(56799),
+       wI = iI(56932),
+       MI = iI(56935),
+       uI = iI(56943);
+     const xI = "imageProcessingCompatibility",
+       kI = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     pI.b.IncludesShadersStore[xI] || (pI.b.IncludesShadersStore[xI] = kI);
+     const eI = {
+         name: xI,
+         shader: kI
+       },
+       PI = "skyPixelShader",
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L68` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/391.js#L117) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/391.js#L68)

```diff
-     const zD = [sD.b, UD.e, xD.b, dD.d];
+     const LI = [rI.e, mI.d, EI.b, gI.b, wI.d, MI.e, uI.e, eI];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/392.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/392.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610)

#### 1. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/392.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/392.js#L4)

```diff
-   56331: (DD, JD, FD) => {
+   56799: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L8-L126` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/392.js#L8) · [Before (L8-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/392.js#L8-L126)

```diff
-     var kD = FD(43135);
-     const sD = "bakedVertexAnimation",
-       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56291: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "bakedVertexAnimationDeclaration",
-       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
- ... (103 more removed lines; see GitHub link above)
+     var pI = iI(43466);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L128-L129` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/392.js#L10-L11) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/392.js#L128-L129)

```diff
-       UD = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+       mI = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L135-L239` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/392.js#L17) · [Before (L135-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/392.js#L135-L239)

```diff
-   56295: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "instancesDeclaration",
-       UD = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56323: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
- ... (89 more removed lines; see GitHub link above)
+   67541: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L241-L385` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/392.js#L19-L27) · [Before (L241-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/392.js#L241-L385)

```diff
-       defaultVertexShaderWGSL: () => IJ
-     });
-     var kD = FD(43135),
-       sD = FD(56261),
-       UD = FD(56268),
-       xD = FD(56277);
-     const dD = "uvAttributeDeclaration",
-       uD = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     kD.b.IncludesShadersStoreWGSL[dD] || (kD.b.IncludesShadersStoreWGSL[dD] = uD);
-     const pD = {
-       name: dD,
-       shader: uD
-     };
-     var zD = FD(56280),
-       jD = FD(56289),
-       tD = FD(56291),
- ... (129 more removed lines; see GitHub link above)
+       rgbdDecodePixelShader: () => wI
+     });
+     var pI = iI(43466),
+       rI = iI(56799);
+     const mI = "rgbdDecodePixelShader",
+       EI = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     pI.b.ShadersStore[mI] || (pI.b.ShadersStore[mI] = EI);
+     const gI = [rI.b];
+     for (const MI of gI) pI.b.IncludesShadersStore[MI.name] || (pI.b.IncludesShadersStore[MI.name] = MI.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/393.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/393.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L4-L70` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/393.js#L4) · [Before (L4-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/393.js#L4-L70)

```diff
-   56403: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "clipPlaneFragment",
-       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56389: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
- ... (51 more removed lines; see GitHub link above)
+   56799: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L74` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/393.js#L8) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/393.js#L74)

```diff
-     var kD = FD(43135);
+     var pI = iI(43466);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L76-L77` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/393.js#L10-L11) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/393.js#L76-L77)

```diff
-       UD = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+       mI = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L83-L214` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/393.js#L17) · [Before (L83-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/393.js#L83-L214)

```diff
-   56380: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "imageProcessingDeclaration",
-       UD = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56383: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
- ... (116 more removed lines; see GitHub link above)
+   67562: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L216-L372` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/393.js#L19-L27) · [Before (L216-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/393.js#L216-L372)

```diff
-       defaultPixelShaderWGSL: () => VJ
-     });
-     var kD = FD(43135),
-       sD = FD(56261),
-       UD = FD(56268),
-       xD = FD(56277),
-       dD = FD(56367),
-       uD = FD(56371);
-     const pD = "oitDeclaration",
-       zD = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
-     kD.b.IncludesShadersStoreWGSL[pD] || (kD.b.IncludesShadersStoreWGSL[pD] = zD);
-     const jD = {
-       name: pD,
-       shader: zD
-     };
-     var tD = FD(56297),
- ... (141 more removed lines; see GitHub link above)
+       rgbdEncodePixelShader: () => wI
+     });
+     var pI = iI(43466),
+       rI = iI(56799);
+     const mI = "rgbdEncodePixelShader",
+       EI = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     pI.b.ShadersStore[mI] || (pI.b.ShadersStore[mI] = EI);
+     const gI = [rI.b];
+     for (const MI of gI) pI.b.IncludesShadersStore[MI.name] || (pI.b.IncludesShadersStore[MI.name] = MI.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/394.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/394.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50)

#### 1. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L4)

```diff
-   56403: (DD, JD, FD) => {
+   56856: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L6)

```diff
-       d: () => xD
+       b: () => EI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L8-L11)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneFragment",
-       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "bakedVertexAnimation",
+       mI = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L17)

```diff
-   56389: (DD, JD, FD) => {
+   56809: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L21-L24)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneFragmentDeclaration",
-       UD = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "bakedVertexAnimationDeclaration",
+       mI = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L30)

```diff
-   56409: (DD, JD, FD) => {
+   56806: (II, JI, iI) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L34-L37)

```diff
-     var kD = FD(43135);
-     const sD = "fogFragment",
-       UD = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "bonesDeclaration",
+       mI = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L43)

```diff
-   56394: (DD, JD, FD) => {
+   56847: (II, JI, iI) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L45)

```diff
-       e: () => xD
+       c: () => EI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L47-L50)

```diff
-     var kD = FD(43135);
-     const sD = "fogFragmentDeclaration",
-       UD = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "bonesVertex",
+       mI = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L56)

```diff
-   56280: (DD, JD, FD) => {
+   56865: (II, JI, iI) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L60-L63)

```diff
-     var kD = FD(43135);
-     const sD = "helperFunctions",
-       UD = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "clipPlaneVertex",
+       mI = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L69)

```diff
-   56380: (DD, JD, FD) => {
+   56822: (II, JI, iI) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L71)

```diff
-       b: () => xD
+       d: () => EI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L73-L76)

```diff
-     var kD = FD(43135);
-     const sD = "imageProcessingDeclaration",
-       UD = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "clipPlaneVertexDeclaration",
+       mI = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L82)

```diff
-   56383: (DD, JD, FD) => {
+   56874: (II, JI, iI) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L84)

```diff
-       d: () => xD
+       e: () => EI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L86-L89)

```diff
-     var kD = FD(43135);
-     const sD = "imageProcessingFunctions",
-       UD = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "fogVertex",
+       mI = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L95)

```diff
-   56317: (DD, JD, FD) => {
+   56831: (II, JI, iI) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L99-L102` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L99-L102) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L99-L102)

```diff
-     var kD = FD(43135);
-     const sD = "logDepthDeclaration",
-       UD = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "fogVertexDeclaration",
+       mI = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L108)

```diff
-   56407: (DD, JD, FD) => {
+   56812: (II, JI, iI) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L110)

```diff
-       d: () => xD
+       b: () => EI
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L112-L115) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L112-L115)

```diff
-     var kD = FD(43135);
-     const sD = "logDepthFragment",
-       UD = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "instancesDeclaration",
+       mI = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L121)

```diff
-   56411: (DD, JD, FD) => {
+   56845: (II, JI, iI) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L123)

```diff
-       d: () => xD
+       c: () => EI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L125-L128` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L125-L128) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L125-L128)

```diff
-     var kD = FD(43135);
-     const sD = "meshBlendTagFragmentOutput",
-       UD = "#if SCENE_MRT_COUNT>{X}\n#if defined(PREPASS_MESH_BLEND_TAG) && PREPASS_MESH_BLEND_TAG_INDEX=={X}\nfragmentOutputs.fragData{X}=meshBlendTagOutput;\n#else\nfragmentOutputs.fragData{X}=fragData[{X}];\n#endif\n#endif\n";
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "instancesVertex",
+       mI = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L134)

```diff
-   56367: (DD, JD, FD) => {
+   56879: (II, JI, iI) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L138-L141` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L138-L141) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L138-L141)

```diff
-     var kD = FD(43135);
-     const sD = "objectIdFunctions",
-       UD = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "vertexColorMixing",
+       mI = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L147-L149` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L147-L149) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L147-L149)

```diff
-   56371: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
+   57120: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       colorVertexShader: () => HI
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L151-L189` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/394.js#L151-L167) · [Before (L151-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/394.js#L151-L189)

```diff
-     var kD = FD(43135);
-     FD(56367);
-     const sD = "prePassDeclaration",
-       UD = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   68814: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       particlesPixelShaderWGSL: () => nD
-     });
-     var kD = FD(43135),
-       sD = FD(56367),
- ... (23 more removed lines; see GitHub link above)
+     var pI = iI(43466),
+       rI = iI(56806),
+       mI = iI(56809),
+       EI = iI(56822),
+       gI = iI(56831),
+       wI = iI(56812),
+       MI = iI(56845),
+       uI = iI(56847),
+       xI = iI(56856),
+       kI = iI(56865),
+       eI = iI(56874),
+       PI = iI(56879);
+     const DI = "colorVertexShader",
+       LI = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+     pI.b.ShadersStore[DI] || (pI.b.ShadersStore[DI] = LI);
+     const XI = [rI.d, mI.c, EI.d, gI.d, wI.b, MI.c, uI.c, xI.b, kI.b, eI.e, PI.c];
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/395.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/395.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/395.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/395.js#L4)

```diff
-   56403: (DD, JD, FD) => {
+   56865: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/395.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/395.js#L6)

```diff
-       d: () => xD
+       b: () => EI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/395.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/395.js#L8-L11)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneFragment",
-       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "clipPlaneVertex",
+       mI = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/395.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/395.js#L17)

```diff
-   56389: (DD, JD, FD) => {
+   56822: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/395.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/395.js#L19)

```diff
-       c: () => xD
+       d: () => EI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/395.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/395.js#L21-L24)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneFragmentDeclaration",
-       UD = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
+     var pI = iI(43466);
+     const rI = "clipPlaneVertexDeclaration",
+       mI = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/395.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/395.js#L30)

```diff
-   56409: (DD, JD, FD) => {
+   56874: (II, JI, iI) => {
```
