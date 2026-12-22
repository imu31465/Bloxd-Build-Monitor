# Changed — Bundle Modifications Report (Part 017 / 134)

- **Updated at**: `2026-12-23T04:51 JST`
- **Part**: `17 / 134` (**432** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (txy4so.c1788b14 → 72s1ex.6adffc56 · continued)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (1253 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1094. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16047-L16087` → after: `L16047-L16087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16047-L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16047-L16087) · [Before (L16047-L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16047-L16087)

```diff
-       codeBlock: !0 === FF.codeBlock,
-       hasCode: "" !== (null !== (LF = FF.files[null !== (yF = FF.activePath) && void 0 !== yF ? yF : ""]) && void 0 !== LF ? LF : "").trim(),
-       hasBigFile: Object.values(FF.files).some((FF => FF.length > JF)),
-       wantsExport: (0, pF.y)(FF.request),
-       canAsk: !0 === FF.canAsk,
-       canRemember: !0 === (null === (EF = FF.about) || void 0 === EF ? void 0 : EF.canRemember),
-       isBigRequest: (0, ZF.c)(FF.request),
-       canLookUp: !0 === FF.canLookUp,
-       hasOtherFiles: Object.keys(FF.files).length > 1,
-       hasErrors: FF.errors.length > 0,
-       canChangeWorldCode: !0 === FF.canChangeWorldCode,
-       hasWorldCodeFiles: Object.keys(FF.files).some(UF.i),
-       addsToEntryFile: !0 === FF.addsToEntryFile,
-       offersPrefabs: (0, HF.e)(FF.request, FF.files, XF(FF)),
-       listsPrefabs: XF(FF).categories,
-       looksUpDocs: !0 === FF.looksUpDocs
- ... (25 more removed lines; see GitHub link above)
+       codeBlock: !0 === II.codeBlock,
+       hasCode: "" !== (null !== (LI = II.files[null !== (eI = II.activePath) && void 0 !== eI ? eI : ""]) && void 0 !== LI ? LI : "").trim(),
+       hasBigFile: Object.values(II.files).some((II => II.length > vI)),
+       wantsExport: (0, SI.x)(II.request),
+       canAsk: !0 === II.canAsk,
+       canRemember: !0 === (null === (AI = II.about) || void 0 === AI ? void 0 : AI.canRemember),
+       isBigRequest: (0, KI.c)(II.request),
+       canLookUp: !0 === II.canLookUp,
+       hasOtherFiles: Object.keys(II.files).length > 1,
+       hasErrors: II.errors.length > 0,
+       canChangeWorldCode: !0 === II.canChangeWorldCode,
+       hasWorldCodeFiles: Object.keys(II.files).some(aI.d),
+       addsToEntryFile: !0 === II.addsToEntryFile,
+       offersPrefabs: (0, GI.f)(II.request, II.files, FI(II)),
+       listsPrefabs: FI(II).categories,
+       looksUpDocs: !0 === II.looksUpDocs
+ ... (25 more added lines; see GitHub link above)
```

#### 1095. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16089-L16090` → after: `L16089-L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16089-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16089-L16090) · [Before (L16089-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16089-L16090)

```diff
-         docsInTurn: eF = !1,
-         OC: vF = !1
+         docsInTurn: JI = !1,
+         gH: hI = !1
```

#### 1096. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16092-L16107` → after: `L16092-L16107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16092-L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16092-L16107) · [Before (L16092-L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16092-L16107)

```diff
-     const QF = "deepseek" === JF.format,
-       MF = Object.values(LF.files).join("\n"),
-       aF = LF.history.slice(-2).map((FF => FF.text)).join("\n"),
-       RF = `${LF.request}\n${aF}\n${LF.errors.join("\n")}`,
-       qF = !0 === LF.looksUpDocs,
-       gF = qF && !0 === LF.canLookUp ? [] : FF.find(RF, MF, AF),
-       nF = FF.matchItemAndBlockNames(RF, CF),
-       IF = !0 === LF.codeBlock,
-       DF = IF ? "myId" : "playerId",
-       WF = kF(LF, JF.format),
-       KF = WF.some((FF => "use_prefab" === FF.name)),
-       cF = !KF || QF && !0 !== tF(LF).offersPrefabs ? [] : (0, HF.o)(LF.request, LF.files, XF(LF)),
-       mF = KF ? (0, HF.k)(cF, XF(LF).categories, (0, NF.t)(LF.request, 1)[0]) : "",
-       hF = IF || !0 !== XF(LF).inlineCode ? "" : (0, HF.h)(LF.request),
-       zF = [gF.length > 0 ? `## Docs for this request\n${gF.map((FF=>FF.text)).join("\n\n")}` : "", nF.length > 0 ? `## Exact item and block names that match the request\n${nF.join(", ")}` : ""].filter((FF => "" !== FF)),
-       BF = [IF ? bF(qF) : GF(qF), ...qF ? [] : [IF ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${FF.index("callback")}` : `## Callbacks (all of them)\n${FF.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${FF. … [truncated]
+     const pI = "deepseek" === vI.format,
+       zI = Object.values(LI.files).join("\n"),
+       CI = LI.history.slice(-2).map((II => II.text)).join("\n"),
+       wI = `${LI.request}\n${CI}\n${LI.errors.join("\n")}`,
+       mI = !0 === LI.looksUpDocs,
+       UI = mI && !0 === LI.canLookUp ? [] : II.find(wI, zI, TI),
+       DI = II.matchItemAndBlockNames(wI, HI),
+       OI = !0 === LI.codeBlock,
+       MI = OI ? "myId" : "playerId",
+       NI = lI(LI, vI.format),
+       ZI = NI.some((II => "use_prefab" === II.name)),
+       jI = !ZI || pI && !0 !== WI(LI).offersPrefabs ? [] : (0, GI.n)(LI.request, LI.files, FI(LI)),
+       QI = ZI ? (0, GI.j)(jI, FI(LI).categories, (0, uI.w)(LI.request, 1)[0]) : "",
+       iI = OI || !0 !== FI(LI).inlineCode ? "" : (0, GI.i)(LI.request),
+       VI = [UI.length > 0 ? `## Docs for this request\n${UI.map((II=>II.text)).join("\n\n")}` : "", DI.length > 0 ? `## Exact item and block names that match the request\n${DI.join(", ")}` : ""].filter((II => "" !== II)),
+       EI = [OI ? BI(mI) : cI(mI), ...mI ? [] : [OI ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${II.index("callback")}` : `## Callbacks (all of them)\n${II.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${II. … [truncated]
```

#### 1097. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16114-L16120` → after: `L16114-L16120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16114-L16120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16114-L16120) · [Before (L16114-L16120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16114-L16120)

```diff
-         hasWorldCodeFiles: !0 === tF(LF).hasWorldCodeFiles,
-         hasLookedUp: (null !== (yF = null === (EF = LF.lookups) || void 0 === EF ? void 0 : EF.length) && void 0 !== yF ? yF : 0) > 0,
-         movesToWorldCode: !0 === LF.canChangeWorldCode,
-         listedPrefabs: cF,
-         guidesToPrefabs: !0 === XF(LF).guide
-       })].filter((FF => "" !== FF)).join("\n\n"),
-       oF = [{
+         hasWorldCodeFiles: !0 === WI(LI).hasWorldCodeFiles,
+         hasLookedUp: (null !== (eI = null === (AI = LI.lookups) || void 0 === AI ? void 0 : AI.length) && void 0 !== eI ? eI : 0) > 0,
+         movesToWorldCode: !0 === LI.canChangeWorldCode,
+         listedPrefabs: jI,
+         guidesToPrefabs: !0 === FI(LI).guide
+       })].filter((II => "" !== II)).join("\n\n"),
+       xI = [{
```

#### 1098. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16122` → after: `L16122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16122) · [Before (L16122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16122)

```diff
-         content: (0, pF.d)(BF, WF, JF.format, JF.nativeTools)
+         content: (0, SI.e)(EI, NI, vI.format, vI.nativeTools)
```

#### 1099. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16124-L16127` → after: `L16124-L16127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16124-L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16124-L16127) · [Before (L16124-L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16124-L16127)

```diff
-     if (!QF)
-       for (const pF of LF.history) oF.push({
-         role: pF.role,
-         content: pF.text
+     if (!pI)
+       for (const SI of LI.history) xI.push({
+         role: SI.role,
+         content: SI.text
```

#### 1100. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16129-L16136` → after: `L16129-L16136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16129-L16136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16129-L16136) · [Before (L16129-L16136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16129-L16136)

```diff
-     const sF = QF && !vF && LF.history.length > 0 ? `Earlier in this chat:\n${LF.history.map((FF=>`${"user"===FF.role?"They asked":"You answered"}: ${FF.text}`)).join("\n")}\n\n` : "",
-       SF = null !== (VF = LF.about) && void 0 !== VF && VF.notes.length ? `AI notes (notes they kept):\n${LF.about.notes.map((FF=>`- ${FF}`)).join("\n")}\n\n` : "",
-       lF = null !== (UF = LF.about) && void 0 !== UF && UF.outline ? `Outline of their code:\n${LF.about.outline}\n\n` : "",
-       OF = LF.errors.length > 0 ? `\n\nErrors their world showed recently:\n${LF.errors.slice(-5).join("\n")}` : "",
-       jF = null === (ZF = LF.failedEdits) || void 0 === ZF || !ZF.length || QF && vF ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,pF.o)(LF.failedEdits,JF.format)}`,
-       YF = [...eF ? zF : [], ...QF ? [mF, hF] : []].filter((FF => "" !== FF)).map((FF => `${FF}\n\n`)).join(""),
-       xF = null === (uF = LF.lookups) || void 0 === uF || !uF.length || QF && vF ? "" : `\n\nWhat you looked up for this request:\n${(0,pF.t)(LF.lookups,JF.format)}`;
-     return oF.push({
+     const YI = pI && !hI && LI.history.length > 0 ? `Earlier in this chat:\n${LI.history.map((II=>`${"user"===II.role?"They asked":"You answered"}: ${II.text}`)).join("\n")}\n\n` : "",
+       rI = null !== (XI = LI.about) && void 0 !== XI && XI.notes.length ? `AI notes (notes they kept):\n${LI.about.notes.map((II=>`- ${II}`)).join("\n")}\n\n` : "",
+       RI = null !== (aI = LI.about) && void 0 !== aI && aI.outline ? `Outline of their code:\n${LI.about.outline}\n\n` : "",
+       qI = LI.errors.length > 0 ? `\n\nErrors their world showed recently:\n${LI.errors.slice(-5).join("\n")}` : "",
+       tI = null === (KI = LI.failedEdits) || void 0 === KI || !KI.length || pI && hI ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,SI.n)(LI.failedEdits,vI.format)}`,
+       gI = [...JI ? VI : [], ...pI ? [QI, iI] : []].filter((II => "" !== II)).map((II => `${II}\n\n`)).join(""),
+       PI = null === (fI = LI.lookups) || void 0 === fI || !fI.length || pI && hI ? "" : `\n\nWhat you looked up for this request:\n${(0,SI.t)(LI.lookups,vI.format)}`;
+     return xI.push({
```

#### 1101. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16139-L16152` → after: `L16139-L16152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16139-L16152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16139-L16152) · [Before (L16139-L16152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16139-L16152)

```diff
-     }), oF
-   }
- }, 54867: (FF, LF, yF) => {
-   yF.d(LF, {
-     C: () => JF,
-     d: () => CF,
-     g: () => rF,
-     k: () => bF,
-     l: () => AF,
-     o: () => vF,
-     s: () => eF,
-     t: () => GF,
-     u: () => HF,
-     y: () => uF
+     }), xI
+   }
+ }, 54955: (II, LI, eI) => {
+   eI.d(LI, {
+     e: () => HI,
+     f: () => yI,
+     i: () => BI,
+     m: () => TI,
+     n: () => hI,
+     r: () => JI,
+     t: () => cI,
+     v: () => GI,
+     x: () => fI,
+     y: () => vI
```

#### 1102. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16154-L16158` → after: `L16154-L16158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16154-L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16154-L16158) · [Before (L16154-L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16154-L16158)

```diff
-   var EF = yF(54841),
-     VF = yF(42723),
-     UF = yF(54831);
-   const ZF = 7,
-     pF = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
+   var AI = eI(54934),
+     XI = eI(42623),
+     aI = eI(54909);
+   const KI = 7,
+     SI = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
```

#### 1103. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16160-L16161` → after: `L16160-L16161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16160-L16161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16160-L16161) · [Before (L16160-L16161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16160-L16161)

```diff
-   function uF(FF) {
-     return pF.test(FF)
+   function fI(II) {
+     return SI.test(II)
```

#### 1104. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16164-L16168` → after: `L16164-L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16164-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16164-L16168) · [Before (L16164-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16164-L16168)

```diff
-   function HF(FF) {
-     const LF = (FF.hasCode || FF.hasBigFile) && !FF.codeBlock || !0 === FF.hasWorldCodeFiles || !0 === FF.addsToEntryFile,
-       yF = !0 === FF.canLookUp,
-       EF = FF.codeBlock && !0 === FF.canChangeWorldCode && !0 !== FF.hasWorldCodeFiles && yF,
-       VF = {
+   function GI(II) {
+     const LI = (II.hasCode || II.hasBigFile) && !II.codeBlock || !0 === II.hasWorldCodeFiles || !0 === II.addsToEntryFile,
+       eI = !0 === II.canLookUp,
+       AI = II.codeBlock && !0 === II.canChangeWorldCode && !0 !== II.hasWorldCodeFiles && eI,
+       XI = {
```

#### 1105. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16170-L16171` → after: `L16170-L16171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16170-L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16170-L16171) · [Before (L16170-L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16170-L16171)

```diff
-         edit_file: FF.hasBigFile,
-         replace_function: LF,
+         edit_file: II.hasBigFile,
+         replace_function: LI,
```

#### 1106. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16173-L16190` → after: `L16173-L16190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16173-L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16173-L16190) · [Before (L16173-L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16173-L16190)

```diff
-         add_world_code: FF.codeBlock && !0 !== FF.hasWorldCodeFiles,
-         edit_code_in_place: FF.hasCode,
-         export_game: FF.wantsExport,
-         switch_to_world_code: FF.codeBlock,
-         ask_creator: FF.canAsk,
-         remember: !0 === FF.canRemember && !FF.codeBlock,
-         plan: !0 === FF.isBigRequest && FF.canAsk && !FF.codeBlock,
-         view_file: yF && !0 === FF.hasOtherFiles && !FF.codeBlock,
-         view_world_code: EF,
-         view_chunk: yF,
-         view_game_state: yF,
-         get_docs: yF,
-         fetch_url: yF && !0 === FF.looksUpDocs,
-         find_names: yF,
-         view_errors: yF && !0 === FF.hasErrors,
-         use_prefab: !0 === FF.offersPrefabs && !FF.codeBlock,
- ... (2 more removed lines; see GitHub link above)
+         add_world_code: II.codeBlock && !0 !== II.hasWorldCodeFiles,
+         edit_code_in_place: II.hasCode,
+         export_game: II.wantsExport,
+         switch_to_world_code: II.codeBlock,
+         ask_creator: II.canAsk,
+         remember: !0 === II.canRemember && !II.codeBlock,
+         plan: !0 === II.isBigRequest && II.canAsk && !II.codeBlock,
+         view_file: eI && !0 === II.hasOtherFiles && !II.codeBlock,
+         view_world_code: AI,
+         view_chunk: eI,
+         view_game_state: eI,
+         get_docs: eI,
+         fetch_url: eI && !0 === II.looksUpDocs,
+         find_names: eI,
+         view_errors: eI && !0 === II.hasErrors,
+         use_prefab: !0 === II.offersPrefabs && !II.codeBlock,
+ ... (2 more added lines; see GitHub link above)
```

#### 1107. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16192-L16194` → after: `L16192-L16194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16192-L16194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16192-L16194) · [Before (L16192-L16194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16192-L16194)

```diff
-     let pF = UF.q.filter((FF => VF[FF.name]));
-     for (const uF of ["remember", "plan"]) pF.filter((FF => !(0, UF.e)(FF.name))).length > ZF && (pF = pF.filter((FF => FF.name !== uF)));
-     return pF
+     let SI = aI.n.filter((II => XI[II.name]));
+     for (const fI of ["remember", "plan"]) SI.filter((II => !(0, aI.h)(II.name))).length > KI && (SI = SI.filter((II => II.name !== fI)));
+     return SI
```

#### 1108. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16196` → after: `L16196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16196) · [Before (L16196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16196)

```diff
-   const NF = {
+   const uI = {
```

#### 1109. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16201-L16203` → after: `L16201-L16203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16201-L16203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16201-L16203) · [Before (L16201-L16203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16201-L16203)

```diff
-   function rF(FF) {
-     const LF = NF[FF ? "codeBlock" : "worldCode"];
-     return UF.q.filter((FF => LF.has(FF.name)))
+   function yI(II) {
+     const LI = uI[II ? "codeBlock" : "worldCode"];
+     return aI.n.filter((II => LI.has(II.name)))
```

#### 1110. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16206-L16207` → after: `L16206-L16207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16206-L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16206-L16207) · [Before (L16206-L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16206-L16207)

```diff
-   function AF(FF, LF, yF) {
-     return EF.j[FF].formatCall(LF, yF)
+   function TI(II, LI, eI) {
+     return AI.g[II].formatCall(LI, eI)
```

#### 1111. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16210-L16211` → after: `L16210-L16211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16210-L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16210-L16211) · [Before (L16210-L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16210-L16211)

```diff
-   function CF(FF, LF, yF, VF) {
-     return EF.j[yF].declareTools(FF, LF, VF)
+   function HI(II, LI, eI, XI) {
+     return AI.g[eI].declareTools(II, LI, XI)
```

#### 1112. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16214-L16215` → after: `L16214-L16215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16214-L16215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16214-L16215) · [Before (L16214-L16215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16214-L16215)

```diff
-   function JF(FF) {
-     return EF.j[FF].callStyle
+   function vI(II) {
+     return AI.g[II].callStyle
```

#### 1113. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16218-L16219` → after: `L16218-L16219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16218-L16219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16218-L16219) · [Before (L16218-L16219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16218-L16219)

```diff
-   function GF(FF, LF) {
-     return FF.map((FF => EF.j[LF].lookupResult(FF.tool, FF.about, FF.text))).join("\n\n")
+   function cI(II, LI) {
+     return II.map((II => AI.g[LI].lookupResult(II.tool, II.about, II.text))).join("\n\n")
```

#### 1114. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16222-L16223` → after: `L16222-L16223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16222-L16223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16222-L16223) · [Before (L16222-L16223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16222-L16223)

```diff
-   function eF(FF, LF, yF, VF) {
-     return LF.map((LF => EF.j[VF].fileResult(LF, FF[LF], LF === yF))).join("\n\n")
+   function JI(II, LI, eI, XI) {
+     return LI.map((LI => AI.g[XI].fileResult(LI, II[LI], LI === eI))).join("\n\n")
```

#### 1115. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16226-L16234` → after: `L16226-L16234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16226-L16234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16226-L16234) · [Before (L16226-L16234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16226-L16234)

```diff
-   function bF(FF) {
-     const LF = null === FF.path ? FF.tool : `${FF.tool} ${FF.path}`;
-     var yF;
-     if ("prefab" === FF.reason) return `${LF}: ${null!==(yF=FF.detail)&&void 0!==yF?yF:"the prefab couldn't go in."} Nothing changed.`;
-     if ("missingArgs" === FF.reason) return `${LF}: the call was missing an argument it needs, so nothing changed.`;
-     if ("placeholder" === FF.reason) return "write_file" === FF.tool ? `${LF}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${LF}: the code had a line standing in for code left out ("// ... exist … [truncated]
-     if ("unread" === FF.reason) return `${LF}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==FF.path&&(0,VF.i)(FF.path)?"view_world_code":"view_file"} shows.`;
-     if ("brokenCode" === FF.reason) return `${LF}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
-     return `${LF}: search matched nothing in the file, so nothing changed. ${FF.closest?`The closest lines (${FF.closest.line}-${FF.closest.lastLine}) are:\n${FF.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${FF.functions.length>0?`, or use replace_f … [truncated]
+   function BI(II) {
+     const LI = null === II.path ? II.tool : `${II.tool} ${II.path}`;
+     var eI;
+     if ("prefab" === II.reason) return `${LI}: ${null!==(eI=II.detail)&&void 0!==eI?eI:"the prefab couldn't go in."} Nothing changed.`;
+     if ("missingArgs" === II.reason) return `${LI}: the call was missing an argument it needs, so nothing changed.`;
+     if ("placeholder" === II.reason) return "write_file" === II.tool ? `${LI}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${LI}: the code had a line standing in for code left out ("// ... exist … [truncated]
+     if ("unread" === II.reason) return `${LI}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==II.path&&(0,XI.d)(II.path)?"view_world_code":"view_file"} shows.`;
+     if ("brokenCode" === II.reason) return `${LI}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
+     return `${LI}: search matched nothing in the file, so nothing changed. ${II.closest?`The closest lines (${II.closest.line}-${II.closest.lastLine}) are:\n${II.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${II.functions.length>0?`, or use replace_f … [truncated]
```

#### 1116. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16237-L16238` → after: `L16237-L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16237-L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16237-L16238) · [Before (L16237-L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16237-L16238)

```diff
-   function vF(FF, LF) {
-     return FF.map((FF => EF.j[LF].editFailure(FF.tool, bF(FF)))).join("\n\n")
+   function hI(II, LI) {
+     return II.map((II => AI.g[LI].editFailure(II.tool, BI(II)))).join("\n\n")
```

#### 1117. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16240-L16247` → after: `L16240-L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16240-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16240-L16247) · [Before (L16240-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16240-L16247)

```diff
- }, 54831: (FF, LF, yF) => {
-   yF.d(LF, {
-     c: () => rF,
-     e: () => NF,
-     i: () => HF,
-     k: () => UF,
-     o: () => VF,
-     q: () => uF
+ }, 54909: (II, LI, eI) => {
+   eI.d(LI, {
+     d: () => yI,
+     h: () => uI,
+     i: () => GI,
+     k: () => aI,
+     l: () => XI,
+     n: () => fI
```

#### 1118. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16249-L16250` → after: `L16249-L16250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16249-L16250) · [Before (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16249-L16250)

```diff
-   var EF = yF(2094);
-   const VF = {
+   var AI = eI(2017);
+   const XI = {
```

#### 1119. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16255-L16256` → after: `L16255-L16256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16255-L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16255-L16256) · [Before (L16255-L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16255-L16256)

```diff
-     UF = Object.keys(VF).map((FF => `"${FF}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
-     ZF = {
+     aI = Object.keys(XI).map((II => `"${II}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
+     KI = {
```

#### 1120. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16260` → after: `L16260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16260) · [Before (L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16260)

```diff
-     pF = {
+     SI = {
```

#### 1121. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16266` → after: `L16266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16266) · [Before (L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16266)

```diff
-     uF = [{
+     fI = [{
```

#### 1122. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16277` → after: `L16277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16277) · [Before (L16277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16277)

```diff
-           why: ZF,
+           why: KI,
```

#### 1123. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16302` → after: `L16302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16302) · [Before (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16302)

```diff
-           why: ZF,
+           why: KI,
```

#### 1124. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16335` → after: `L16335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16335) · [Before (L16335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16335)

```diff
-           why: ZF,
+           why: KI,
```

#### 1125. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16364` → after: `L16364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16364) · [Before (L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16364)

```diff
-           why: ZF,
+           why: KI,
```

#### 1126. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16397` → after: `L16397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16397) · [Before (L16397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16397)

```diff
-           why: ZF
+           why: KI
```

#### 1127. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16434` → after: `L16434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16434) · [Before (L16434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16434)

```diff
-           why: ZF,
+           why: KI,
```

#### 1128. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16572` → after: `L16572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16572) · [Before (L16572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16572)

```diff
-       annotations: pF,
+       annotations: SI,
```

#### 1129. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16585` → after: `L16585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16585) · [Before (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16585)

```diff
-       annotations: pF,
+       annotations: SI,
```

#### 1130. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16603` → after: `L16603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16603) · [Before (L16603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16603)

```diff
-       annotations: pF,
+       annotations: SI,
```

#### 1131. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16616` → after: `L16616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16616) · [Before (L16616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16616)

```diff
-       annotations: pF,
+       annotations: SI,
```

#### 1132. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16623` → after: `L16623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16623) · [Before (L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16623)

```diff
-       description: `Reads a page of Bloxd's docs as Markdown. ${EF.g} lists every page with its link; then read the page, or the part of a long page, you need`,
+       description: `Reads a page of Bloxd's docs as Markdown. ${AI.k} lists every page with its link; then read the page, or the part of a long page, you need`,
```

#### 1133. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16629` → after: `L16629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16629) · [Before (L16629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16629)

```diff
-             description: `${EF.g}, or a page it links to`
+             description: `${AI.k}, or a page it links to`
```

#### 1134. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16634` → after: `L16634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16634) · [Before (L16634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16634)

```diff
-       annotations: pF,
+       annotations: SI,
```

#### 1135. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16647` → after: `L16647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16647) · [Before (L16647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16647)

```diff
-             description: `${UF}, to list every one of them`
+             description: `${aI}, to list every one of them`
```

#### 1136. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16656` → after: `L16656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16656) · [Before (L16656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16656)

```diff
-       annotations: pF,
+       annotations: SI,
```

#### 1137. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16674` → after: `L16674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16674) · [Before (L16674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16674)

```diff
-       annotations: pF,
+       annotations: SI,
```

#### 1138. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16692` → after: `L16692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16692) · [Before (L16692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16692)

```diff
-       annotations: pF,
+       annotations: SI,
```

#### 1139. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16710` → after: `L16710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16710) · [Before (L16710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16710)

```diff
-       annotations: pF,
+       annotations: SI,
```

#### 1140. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16723` → after: `L16723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16723) · [Before (L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16723)

```diff
-       annotations: pF,
+       annotations: SI,
```

#### 1141. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16729-L16755` → after: `L16729-L16755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16729-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16729-L16755) · [Before (L16729-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16729-L16755)

```diff
-   function HF(FF) {
-     return uF.some((LF => LF.name === FF))
-   }
- 
-   function NF(FF) {
-     var LF;
-     return !0 === (null === (LF = rF(FF)._meta) || void 0 === LF ? void 0 : LF.isLookup)
-   }
- 
-   function rF(FF) {
-     const LF = uF.find((LF => LF.name === FF));
-     if (!LF) throw new Error(`No AI Helper tool ${FF}`);
-     return LF
-   }
- }, 54914: (FF, LF, yF) => {
-   yF.d(LF, {
- ... (11 more removed lines; see GitHub link above)
+   function GI(II) {
+     return fI.some((LI => LI.name === II))
+   }
+ 
+   function uI(II) {
+     var LI;
+     return !0 === (null === (LI = yI(II)._meta) || void 0 === LI ? void 0 : LI.isLookup)
+   }
+ 
+   function yI(II) {
+     const LI = fI.find((LI => LI.name === II));
+     if (!LI) throw new Error(`No AI Helper tool ${II}`);
+     return LI
+   }
+ }, 54995: (II, LI, eI) => {
+   eI.d(LI, {
+ ... (11 more added lines; see GitHub link above)
```

#### 1142. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16757-L16763` → after: `L16757-L16763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16757-L16763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16757-L16763) · [Before (L16757-L16763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16757-L16763)

```diff
-   var EF = yF(1494),
-     VF = yF(54877),
-     UF = yF(54916),
-     ZF = yF(54835);
-   class pF extends Error {
-     constructor(FF, LF, yF, EF) {
-       super(`AI key request: ${FF}`), this.problem = FF, this.retryAfterMs = LF, this.status = yF, this.detail = EF
+   var AI = eI(1464),
+     XI = eI(54965),
+     aI = eI(54999),
+     KI = eI(54917);
+   class SI extends Error {
+     constructor(II, LI, eI, AI) {
+       super(`AI key request: ${II}`), this.problem = II, this.retryAfterMs = LI, this.status = eI, this.detail = AI
```

#### 1143. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16767-L16768` → after: `L16767-L16768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16767-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16767-L16768) · [Before (L16767-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16767-L16768)

```diff
-   function uF(FF, LF) {
-     return ("" === LF ? FF : FF.split(LF).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
+   function fI(II, LI) {
+     return ("" === LI ? II : II.split(LI).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
```

#### 1144. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16771-L16773` → after: `L16771-L16773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16771-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16771-L16773) · [Before (L16771-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16771-L16773)

```diff
-   function HF(FF, LF) {
-     const yF = "custom" === LF ? "That server" : UF.s[LF].shortName;
-     switch (FF) {
+   function GI(II, LI) {
+     const eI = "custom" === LI ? "That server" : aI.t[LI].shortName;
+     switch (II) {
```

#### 1145. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16775` → after: `L16775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16775) · [Before (L16775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16775)

```diff
-         return `${yF} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
+         return `${eI} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
```

#### 1146. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16781` → after: `L16781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16781) · [Before (L16781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16781)

```diff
-         return "anthropic" === LF ? "Claude didn't accept your key: check it, or make a new one." : "custom" === LF ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
+         return "anthropic" === LI ? "Claude didn't accept your key: check it, or make a new one." : "custom" === LI ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
```

#### 1147. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16783` → after: `L16783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16783) · [Before (L16783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16783)

```diff
-         return "custom" === LF ? "That server stopped your key for now: it has used all it can." : `${yF} stopped your key for now: it has used all it can. Check it on ${yF}'s website.`;
+         return "custom" === LI ? "That server stopped your key for now: it has used all it can." : `${eI} stopped your key for now: it has used all it can. Check it on ${eI}'s website.`;
```

#### 1148. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16785` → after: `L16785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16785) · [Before (L16785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16785)

```diff
-         return `${yF} doesn't work from where you are.`;
+         return `${eI} doesn't work from where you are.`;
```

#### 1149. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16789` → after: `L16789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16789) · [Before (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16789)

```diff
-         return `${yF} had a problem with that. Try again in a minute.`
+         return `${eI} had a problem with that. Try again in a minute.`
```

#### 1150. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16792-L16794` → after: `L16792-L16794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16792-L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16792-L16794) · [Before (L16792-L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16792-L16794)

```diff
-   const NF = 16,
-     rF = 48,
-     AF = 240;
+   const uI = 16,
+     yI = 48,
+     TI = 240;
```

#### 1151. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16796-L16797` → after: `L16796-L16797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16796-L16797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16796-L16797) · [Before (L16796-L16797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16796-L16797)

```diff
-   function CF(FF) {
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${FF?` Your ${FF.name} call${FF.path?` for ${FF.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
+   function HI(II) {
+     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${II?` Your ${II.name} call${II.path?` for ${II.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
```

#### 1152. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16800-L16803` → after: `L16800-L16803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16800-L16803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16800-L16803) · [Before (L16800-L16803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16800-L16803)

```diff
-   function JF(FF) {
-     var LF;
-     const yF = FF.at(-1);
-     if (!yF || null !== (0, ZF.i)(yF.name, yF.args) || function(FF) {
+   function vI(II) {
+     var LI;
+     const eI = II.at(-1);
+     if (!eI || null !== (0, KI.k)(eI.name, eI.args) || function(II) {
```

#### 1153. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16805` → after: `L16805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16805) · [Before (L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16805)

```diff
-           return JSON.parse(FF), !0
+           return JSON.parse(II), !0
```

#### 1154. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16809-L16810` → after: `L16809-L16810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16809-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16809-L16810) · [Before (L16809-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16809-L16810)

```diff
-       }(yF.args)) return;
-     const EF = null === (LF = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(yF.args)) || void 0 === LF ? void 0 : LF[1];
+       }(eI.args)) return;
+     const AI = null === (LI = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(eI.args)) || void 0 === LI ? void 0 : LI[1];
```

#### 1155. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16820` → after: `L16820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16820) · [Before (L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16820)

```diff
-     if ("custom" !== FF && !(0, UF.d)(LF)) throw new Error(`AI key request to an unknown host for ${FF}`);
+     if ("custom" !== II && !(0, aI.h)(LI)) throw new Error(`AI key request to an unknown host for ${II}`);
```

#### 1156. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16829` → after: `L16829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16829) · [Before (L16829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16829)

```diff
-       throw console.warn(`AI key request: ${FF} answered ${VF.status}`), new pF(function(FF, LF, yF) {
+       throw console.warn(`AI key request: ${II} answered ${XI.status}`), new SI(function(II, LI, eI) {
```

#### 1157. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16836` → after: `L16836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16836) · [Before (L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16836)

```diff
-         return Number.isFinite(yF) ? 1e3 * yF : Math.max(0, Date.parse(LF) - Date.now()) || void 0
+         return Number.isFinite(eI) ? 1e3 * eI : Math.max(0, Date.parse(LI) - Date.now()) || void 0
```

#### 1158. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16843` → after: `L16843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16843) · [Before (L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16843)

```diff
-           yF = "string" === typeof VF ? VF : FF
+           eI = "string" === typeof XI ? XI : II
```

#### 1159. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16892` → after: `L16892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16892) · [Before (L16892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16892)

```diff
-       IyF: uF,
+       oLI: fI,
```

#### 1160. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16900-L16901` → after: `L16900-L16901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16900-L16901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16900-L16901) · [Before (L16900-L16901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16900-L16901)

```diff
-       const ZF = null !== (yF = null === (EF = FF.match(/```/g)) || void 0 === EF ? void 0 : EF.length) && void 0 !== yF ? yF : 0,
-         pF = MF(FF) !== FF.trim() || ZF % 2 === 1 ? rF : NF;
+       const KI = null !== (eI = null === (AI = II.match(/```/g)) || void 0 === AI ? void 0 : AI.length) && void 0 !== eI ? eI : 0,
+         SI = zI(II) !== II.trim() || KI % 2 === 1 ? yI : uI;
```

#### 1161. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16905` → after: `L16905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16905) · [Before (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16905)

```diff
-     }(EF, GF).trim(), bF = (0, VF.q)(eF, "", CF, yF), vF = (0, VF.q)(HF ? MF(eF) : eF, ZF, CF, yF, HF), QF = HF ? JF(CF) : void 0;
+     }(AI, cI).trim(), BI = (0, XI.p)(JI, "", HI, eI), hI = (0, XI.p)(GI ? zI(JI) : JI, KI, HI, eI, GI), pI = GI ? vI(HI) : void 0;
```

#### 1162. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16913` → after: `L16913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16913) · [Before (L16913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16913)

```diff
-       written: HF ? bF : void 0,
+       written: GI ? BI : void 0,
```

#### 1163. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16922` → after: `L16922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L16922) · [Before (L16922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L16922)

```diff
- }, 54919: (FF, LF, yF) => {
+ }, 55008: (II, LI, eI) => {
```

#### 1164. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17055` → after: `L17055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17055) · [Before (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17055)

```diff
-       name: null !== (EF = null === VF || void 0 === VF ? void 0 : VF.name) && void 0 !== EF ? EF : LF,
+       name: null !== (AI = null === XI || void 0 === XI ? void 0 : XI.name) && void 0 !== AI ? AI : LI,
```

#### 1165. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17079` → after: `L17079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17079) · [Before (L17079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17079)

```diff
-     return null !== (LF = FF.find((FF => "smart" === FF.tier))) && void 0 !== LF ? LF : FF[0]
+     return null !== (LI = II.find((II => "smart" === II.tier))) && void 0 !== LI ? LI : II[0]
```

#### 1166. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17081` → after: `L17081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17081) · [Before (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17081)

```diff
- }, 54916: (FF, LF, yF) => {
+ }, 54999: (II, LI, eI) => {
```

#### 1167. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17088` → after: `L17087-L17088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17087-L17088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17087-L17088) · [Before (L17088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17088)

```diff
-     n: () => NF,
+     m: () => GI,
+     q: () => uI,
```

#### 1168. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17090` → after: `L17090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17090) · [Before (L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17090)

```diff
-     s: () => EF
+     t: () => AI
```

#### 1169. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17148-L17149` → after: `L17148-L17149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17148-L17149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17148-L17149) · [Before (L17148-L17149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17148-L17149)

```diff
-     if ("custom" === LF) return `key \u2026${FF.slice(-4)}`;
-     return `${(null!==(yF=null===(EF=/^[a-zA-Z]+-/.exec(FF))||void 0===EF?void 0:EF[0])&&void 0!==yF?yF:FF.slice(0,4)).slice(0,6)}\u2026${FF.slice(-4)}`
+     if ("custom" === LI) return `key \u2026${II.slice(-4)}`;
+     return `${(null!==(eI=null===(AI=/^[a-zA-Z]+-/.exec(II))||void 0===AI?void 0:AI[0])&&void 0!==eI?eI:II.slice(0,4)).slice(0,6)}\u2026${II.slice(-4)}`
```

#### 1170. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17160` → after: `L17160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17160) · [Before (L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17160)

```diff
-     return "https:" !== LF.protocol && ("http:" !== LF.protocol || !yF) || LF.username || LF.password || LF.search ? null : `${LF.origin}${LF.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
+     return "https:" !== LI.protocol && ("http:" !== LI.protocol || !eI) || LI.username || LI.password || LI.search ? null : `${LI.origin}${LI.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
```

#### 1171. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17167` → after: `L17167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17167) · [Before (L17167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17167)

```diff
- }, 54909: (FF, LF, yF) => {
+ }, 54992: (II, LI, eI) => {
```

#### 1172. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17169` → after: `L17169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17169) · [Before (L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17169)

```diff
-     e: () => gF,
+     b: () => UI,
```

#### 1173. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17172-L17174` → after: `L17173-L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17173-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17173-L17174) · [Before (L17172-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17172-L17174)

```diff
-     k: () => RF,
-     l: () => aF,
-     n: () => wF
+     j: () => CI,
+     l: () => dI
```

#### 1174. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17176-L17179` → after: `L17176-L17179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17176-L17179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17176-L17179) · [Before (L17176-L17179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17176-L17179)

```diff
-   var EF = yF(70),
-     VF = yF(54877),
-     UF = yF(54914),
-     ZF = yF(54916);
+   var AI = eI(73),
+     XI = eI(54965),
+     aI = eI(54995),
+     KI = eI(54999);
```

#### 1175. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17183` → after: `L17183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17183) · [Before (L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17183)

```diff
-     const EF = null !== (yF = LF.tools) && void 0 !== yF ? yF : [];
+     const AI = null !== (eI = LI.tools) && void 0 !== eI ? eI : [];
```

#### 1176. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17228` → after: `L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17228) · [Before (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17228)

```diff
-       return (0, UF.w)(UF.m, FF, (async FF => {
+       return (0, aI.E)(aI.q, II, (async II => {
```

#### 1177. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17230` → after: `L17230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17230) · [Before (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17230)

```diff
-         const yF = await (0, UF.q)(this.provider, `${this.baseUrl}/models`, {
+         const eI = await (0, aI.t)(this.provider, `${this.baseUrl}/models`, {
```

#### 1178. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17234` → after: `L17234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17234) · [Before (L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17234)

```diff
-           models: (null !== (LF = (await yF.json()).data) && void 0 !== LF ? LF : []).map((FF => ({
+           models: (null !== (LI = (await eI.json()).data) && void 0 !== LI ? LI : []).map((II => ({
```

#### 1179. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17243` → after: `L17243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17243) · [Before (L17243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17243)

```diff
-       return (0, UF.w)(UF.k, yF.signal, (async EF => {
+       return (0, aI.E)(aI.n, eI.signal, (async AI => {
```

#### 1180. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17245` → after: `L17245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17245) · [Before (L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17245)

```diff
-         const uF = await (0, UF.q)(this.provider, `${this.baseUrl}/chat/completions`, {
+         const fI = await (0, aI.t)(this.provider, `${this.baseUrl}/chat/completions`, {
```

#### 1181. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17251` → after: `L17251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17251) · [Before (L17251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17251)

```diff
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: UF.r,
+             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: aI.x,
```

#### 1182. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17261` → after: `L17261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17261) · [Before (L17261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17261)

```diff
-         return await (0, VF.m)(null !== (ZF = uF.body) && void 0 !== ZF ? ZF : new ReadableStream, (LF => {
+         return await (0, XI.l)(null !== (KI = fI.body) && void 0 !== KI ? KI : new ReadableStream, (LI => {
```

#### 1183. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17264` → after: `L17264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17264) · [Before (L17264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17264)

```diff
-           if (vF.error) throw new UF.d(402 === Number(vF.error.code) ? "noCredit" : "failed");
+           if (hI.error) throw new aI.e(402 === Number(hI.error.code) ? "noCredit" : "failed");
```

#### 1184. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17266-L17267` → after: `L17266-L17267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17266-L17267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17266-L17267) · [Before (L17266-L17267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17266-L17267)

```diff
-           NF += null !== (ZF = null !== (pF = null === QF || void 0 === QF || null === (uF = QF.delta) || void 0 === uF ? void 0 : uF.reasoning) && void 0 !== pF ? pF : null === QF || void 0 === QF || null === (JF = QF.delta) || void 0 === JF ? void 0 : JF.reasoning_content) && v … [truncated]
-           for (const FF of null !== (MF = null === QF || void 0 === QF || null === (wF = QF.delta) || void 0 === wF ? void 0 : wF.tool_calls) && void 0 !== MF ? MF : []) {
+           uI += null !== (KI = null !== (SI = null === pI || void 0 === pI || null === (fI = pI.delta) || void 0 === fI ? void 0 : fI.reasoning) && void 0 !== SI ? SI : null === pI || void 0 === pI || null === (vI = pI.delta) || void 0 === vI ? void 0 : vI.reasoning_content) && v … [truncated]
+           for (const II of null !== (zI = null === pI || void 0 === pI || null === (dI = pI.delta) || void 0 === dI ? void 0 : dI.tool_calls) && void 0 !== zI ? zI : []) {
```

#### 1185. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17269` → after: `L17269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17269) · [Before (L17269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17269)

```diff
-             (0, VF.f)(CF, FF)
+             (0, XI.h)(HI, II)
```

#### 1186. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17276` → after: `L17276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17276) · [Before (L17276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17276)

```diff
-         })), (0, UF.i)(FF, {
+         })), (0, aI.h)(II, {
```

#### 1187. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17279` → after: `L17279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17279) · [Before (L17279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17279)

```diff
-           IyF: rF,
+           oLI: yI,
```

#### 1188. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17296` → after: `L17296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17296) · [Before (L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17296)

```diff
-       this.key = FF, this.chat = void 0, this.chat = new uF("openrouter", ZF.s.openrouter.baseUrl, FF)
+       this.key = II, this.chat = void 0, this.chat = new fI("openrouter", KI.t.openrouter.baseUrl, II)
```

#### 1189. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17299` → after: `L17299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17299) · [Before (L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17299)

```diff
-       return await (0, UF.w)(UF.m, FF, (async FF => (0, UF.q)("openrouter", `${ZF.s.openrouter.baseUrl}/key`, {
+       return await (0, aI.E)(aI.q, II, (async II => (0, aI.t)("openrouter", `${KI.t.openrouter.baseUrl}/key`, {
```

#### 1190. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17311` → after: `L17311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17311) · [Before (L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17311)

```diff
-       this.key = FF, this.baseUrl = ZF.s.anthropic.baseUrl
+       this.key = II, this.baseUrl = KI.t.anthropic.baseUrl
```

#### 1191. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17314` → after: `L17314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17314) · [Before (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17314)

```diff
-       return (0, UF.w)(UF.m, FF, (async FF => {
+       return (0, aI.E)(aI.q, II, (async II => {
```

#### 1192. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17316` → after: `L17316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17316) · [Before (L17316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17316)

```diff
-         const yF = await (0, UF.q)("anthropic", `${this.baseUrl}/models?limit=1000`, {
+         const eI = await (0, aI.t)("anthropic", `${this.baseUrl}/models?limit=1000`, {
```

#### 1193. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17320` → after: `L17320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17320) · [Before (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17320)

```diff
-           models: (null !== (LF = (await yF.json()).data) && void 0 !== LF ? LF : []).map((FF => ({
+           models: (null !== (LI = (await eI.json()).data) && void 0 !== LI ? LI : []).map((II => ({
```

#### 1194. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17330` → after: `L17330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17330) · [Before (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17330)

```diff
-         ZF = (0, UF.j)(LF).map((FF => ({
+         KI = (0, aI.k)(LI).map((II => ({
```

#### 1195. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17334` → after: `L17334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17334) · [Before (L17334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17334)

```diff
-       return (0, UF.w)(UF.k, yF.signal, (async LF => {
+       return (0, aI.E)(aI.n, eI.signal, (async LI => {
```

#### 1196. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17336` → after: `L17336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17336) · [Before (L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17336)

```diff
-         const HF = await (0, UF.q)("anthropic", `${this.baseUrl}/messages`, {
+         const GI = await (0, aI.t)("anthropic", `${this.baseUrl}/messages`, {
```

#### 1197. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17341` → after: `L17341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17341) · [Before (L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17341)

```diff
-             max_tokens: UF.r,
+             max_tokens: aI.x,
```

#### 1198. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17353` → after: `L17353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17353) · [Before (L17353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17353)

```diff
-         await (0, VF.m)(null !== (uF = HF.body) && void 0 !== uF ? uF : new ReadableStream, (LF => {
+         await (0, XI.l)(null !== (fI = GI.body) && void 0 !== fI ? fI : new ReadableStream, (LI => {
```

#### 1199. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17357-L17359` → after: `L17357-L17359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17357-L17359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17357-L17359) · [Before (L17357-L17359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17357-L17359)

```diff
-           if ("error" === ZF.type) throw new UF.d("overloaded_error" === (null === (pF = ZF.error) || void 0 === pF ? void 0 : pF.type) || "rate_limit_error" === (null === (uF = ZF.error) || void 0 === uF ? void 0 : uF.type) ? "busy" : "failed");
-           if ("content_block_start" === ZF.type && "tool_use" === (null === (EF = ZF.content_block) || void 0 === EF ? void 0 : EF.type)) JF.set(null !== (HF = ZF.index) && void 0 !== HF ? HF : JF.size, {
-             name: null !== (GF = ZF.content_block.name) && void 0 !== GF ? GF : "",
+           if ("error" === KI.type) throw new aI.e("overloaded_error" === (null === (SI = KI.error) || void 0 === SI ? void 0 : SI.type) || "rate_limit_error" === (null === (fI = KI.error) || void 0 === fI ? void 0 : fI.type) ? "busy" : "failed");
+           if ("content_block_start" === KI.type && "tool_use" === (null === (AI = KI.content_block) || void 0 === AI ? void 0 : AI.type)) vI.set(null !== (GI = KI.index) && void 0 !== GI ? GI : vI.size, {
+             name: null !== (cI = KI.content_block.name) && void 0 !== cI ? cI : "",
```

#### 1200. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17364-L17365` → after: `L17364-L17365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17364-L17365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17364-L17365) · [Before (L17364-L17365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17364-L17365)

```diff
-             NF += null !== (eF = null === (bF = ZF.delta) || void 0 === bF ? void 0 : bF.text) && void 0 !== eF ? eF : "", rF += null !== (vF = null === (QF = ZF.delta) || void 0 === QF ? void 0 : QF.thinking) && void 0 !== vF ? vF : "";
-             const FF = JF.get(null !== (MF = ZF.index) && void 0 !== MF ? MF : -1);
+             uI += null !== (JI = null === (BI = KI.delta) || void 0 === BI ? void 0 : BI.text) && void 0 !== JI ? JI : "", yI += null !== (hI = null === (pI = KI.delta) || void 0 === pI ? void 0 : pI.thinking) && void 0 !== hI ? hI : "";
+             const II = vI.get(null !== (zI = KI.index) && void 0 !== zI ? zI : -1);
```

#### 1201. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17367` → after: `L17367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17367) · [Before (L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17367)

```diff
-             if (FF && "input_json_delta" === (null === (wF = ZF.delta) || void 0 === wF ? void 0 : wF.type)) FF.args += null !== (aF = ZF.delta.partial_json) && void 0 !== aF ? aF : ""
+             if (II && "input_json_delta" === (null === (dI = KI.delta) || void 0 === dI ? void 0 : dI.type)) II.args += null !== (CI = KI.delta.partial_json) && void 0 !== CI ? CI : ""
```

#### 1202. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17379` → after: `L17379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17379) · [Before (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17379)

```diff
-         return (0, UF.i)(FF, {
+         return (0, aI.h)(II, {
```

#### 1203. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17382` → after: `L17382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17382) · [Before (L17382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17382)

```diff
-           IyF: AF,
+           oLI: TI,
```

#### 1204. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17399` → after: `L17399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17399) · [Before (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17399)

```diff
-       this.key = FF, this.baseUrl = ZF.s.gemini.baseUrl
+       this.key = II, this.baseUrl = KI.t.gemini.baseUrl
```

#### 1205. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17402` → after: `L17402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17402) · [Before (L17402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17402)

```diff
-       return (0, UF.w)(UF.m, FF, (async FF => {
+       return (0, aI.E)(aI.q, II, (async II => {
```

#### 1206. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17404` → after: `L17404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17404) · [Before (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17404)

```diff
-         const yF = await (0, UF.q)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
+         const eI = await (0, aI.t)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
```

#### 1207. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17408` → after: `L17408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17408) · [Before (L17408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17408)

```diff
-           models: (null !== (LF = (await yF.json()).models) && void 0 !== LF ? LF : []).filter((FF => {
+           models: (null !== (LI = (await eI.json()).models) && void 0 !== LI ? LI : []).filter((II => {
```

#### 1208. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17423` → after: `L17423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17423) · [Before (L17423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17423)

```diff
-         ZF = (0, UF.j)(LF).map((FF => ({
+         KI = (0, aI.k)(LI).map((II => ({
```

#### 1209. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17429` → after: `L17429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17429) · [Before (L17429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17429)

```diff
-       return (0, UF.w)(UF.k, yF.signal, (async LF => {
+       return (0, aI.E)(aI.n, eI.signal, (async LI => {
```

#### 1210. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17431` → after: `L17431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17431) · [Before (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17431)

```diff
-         const HF = await (0, UF.q)("gemini", `${this.baseUrl}/models/${encodeURIComponent(FF)}:streamGenerateContent?alt=sse`, {
+         const GI = await (0, aI.t)("gemini", `${this.baseUrl}/models/${encodeURIComponent(II)}:streamGenerateContent?alt=sse`, {
```

#### 1211. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17440` → after: `L17440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17440) · [Before (L17440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17440)

```diff
-               maxOutputTokens: UF.r
+               maxOutputTokens: aI.x
```

#### 1212. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17450` → after: `L17450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17450) · [Before (L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17450)

```diff
-         return await (0, VF.m)(null !== (uF = HF.body) && void 0 !== uF ? uF : new ReadableStream, (LF => {
+         return await (0, XI.l)(null !== (fI = GI.body) && void 0 !== fI ? fI : new ReadableStream, (LI => {
```

#### 1213. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17454` → after: `L17454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17454) · [Before (L17454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17454)

```diff
-           for (const FF of null !== (uF = null === pF || void 0 === pF || null === (HF = pF.content) || void 0 === HF ? void 0 : HF.parts) && void 0 !== uF ? uF : []) {
+           for (const II of null !== (fI = null === SI || void 0 === SI || null === (GI = SI.content) || void 0 === GI ? void 0 : GI.parts) && void 0 !== fI ? fI : []) {
```

#### 1214. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17457-L17458` → after: `L17457-L17458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17457-L17458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17457-L17458) · [Before (L17457-L17458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17457-L17458)

```diff
-               name: null !== (GF = FF.functionCall.name) && void 0 !== GF ? GF : "",
-               args: JSON.stringify(null !== (eF = FF.functionCall.args) && void 0 !== eF ? eF : {})
+               name: null !== (cI = II.functionCall.name) && void 0 !== cI ? cI : "",
+               args: JSON.stringify(null !== (JI = II.functionCall.args) && void 0 !== JI ? JI : {})
```

#### 1215. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17462` → after: `L17462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17462) · [Before (L17462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17462)

```diff
-               rF += null !== (bF = FF.text) && void 0 !== bF ? bF : ""
+               yI += null !== (BI = II.text) && void 0 !== BI ? BI : ""
```

#### 1216. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17465` → after: `L17465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17465) · [Before (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17465)

```diff
-               NF += null !== (vF = FF.text) && void 0 !== vF ? vF : ""
+               uI += null !== (hI = II.text) && void 0 !== hI ? hI : ""
```

#### 1217. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17473` → after: `L17473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17473) · [Before (L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17473)

```diff
-         })), (0, UF.i)(FF, {
+         })), (0, aI.h)(II, {
```

#### 1218. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17476` → after: `L17476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17476) · [Before (L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17476)

```diff
-           IyF: AF,
+           oLI: TI,
```

#### 1219. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17499` → after: `L17499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17499) · [Before (L17499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17499)

```diff
-         return new uF("openai", ZF.s.openai.baseUrl, LF);
+         return new fI("openai", KI.t.openai.baseUrl, LI);
```

#### 1220. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17501` → after: `L17501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17501) · [Before (L17501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17501)

```diff
-         return new uF("custom", null !== yF && void 0 !== yF ? yF : "", LF)
+         return new fI("custom", null !== eI && void 0 !== eI ? eI : "", LI)
```

#### 1221. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17504` → after: `L17504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17504) · [Before (L17504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17504)

```diff
-   var CF = yF(54919);
+   var HI = eI(55008);
```

#### 1222. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17510` → after: `L17510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17510) · [Before (L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17510)

```diff
-     return null !== (LF = FF.name) && void 0 !== LF ? LF : (0, ZF.h)(FF.provider, FF.baseUrl, yF)
+     return null !== (LI = II.name) && void 0 !== LI ? LI : (0, KI.l)(II.provider, II.baseUrl, eI)
```

#### 1223. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17527` → after: `L17527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17527) · [Before (L17527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17527)

```diff
-       return new URL(null !== (LF = FF.baseUrl) && void 0 !== LF ? LF : "").protocol.startsWith("http")
+       return new URL(null !== (LI = II.baseUrl) && void 0 !== LI ? LI : "").protocol.startsWith("http")
```

#### 1224. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17537` → after: `L17537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17537) · [Before (L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17537)

```diff
-       return console.warn(`AI Helper: no ${FF}`, LF), null
+       return console.warn(`AI Helper: no ${II}`, LI), null
```

#### 1225. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17549` → after: `L17549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17549) · [Before (L17549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17549)

```diff
-       this.state = null !== EF && void 0 !== EF && EF.remember ? null !== VF && void 0 !== VF && VF.remember ? VF : {
+       this.state = null !== AI && void 0 !== AI && AI.remember ? null !== XI && void 0 !== XI && XI.remember ? XI : {
```

#### 1226. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17552` → after: `L17552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17552) · [Before (L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17552)

```diff
-       } : null !== (yF = null !== EF && void 0 !== EF ? EF : VF) && void 0 !== yF ? yF : bF, this.ownsRemembered = this.state.remember && null !== VF
+       } : null !== (eI = null !== AI && void 0 !== AI ? AI : XI) && void 0 !== eI ? eI : BI, this.ownsRemembered = this.state.remember && null !== XI
```

#### 1227. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17569-L17570` → after: `L17569-L17570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17569-L17570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17569-L17570) · [Before (L17569-L17570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17569-L17570)

```diff
-         pF = "custom" !== FF.provider ? FF.provider : null !== (EF = null === ZF || void 0 === ZF ? void 0 : ZF.id) && void 0 !== EF ? EF : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         uF = void 0 === LF ? (0, CF.c)(FF.models) : null !== (VF = FF.models.find((FF => FF.id === LF))) && void 0 !== VF ? VF : FF.models[0],
+         SI = "custom" !== II.provider ? II.provider : null !== (AI = null === KI || void 0 === KI ? void 0 : KI.id) && void 0 !== AI ? AI : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+         fI = void 0 === LI ? (0, HI.d)(II.models) : null !== (XI = II.models.find((II => II.id === LI))) && void 0 !== XI ? XI : II.models[0],
```

#### 1228. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17585` → after: `L17585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17585) · [Before (L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17585)

```diff
-         JF = AF ? this.state.keys.filter((FF => FF.id !== pF)).map((FF => FF.id === yF ? NF : FF)) : rF ? [...this.state.keys, NF] : this.state.keys.map((FF => FF.id === pF ? NF : FF)),
+         vI = TI ? this.state.keys.filter((II => II.id !== SI)).map((II => II.id === eI ? uI : II)) : yI ? [...this.state.keys, uI] : this.state.keys.map((II => II.id === SI ? uI : II)),
```

#### 1229. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17604` → after: `L17604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17604) · [Before (L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17604)

```diff
-           return "" === yF ? VF : {
+           return "" === eI ? XI : {
```

#### 1230. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17640` → after: `L17640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17640) · [Before (L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17640)

```diff
-         pF = (0, CF.c)(VF);
+         SI = (0, HI.d)(XI);
```

#### 1231. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17698` → after: `L17698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17698) · [Before (L17698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17698)

```diff
-         EF = (null !== (LF = null === yF || void 0 === yF ? void 0 : yF.keys) && void 0 !== LF ? LF : []).filter((FF => this.state.keys.every((LF => !vF(LF, FF)))));
+         AI = (null !== (LI = null === eI || void 0 === eI ? void 0 : eI.keys) && void 0 !== LI ? LI : []).filter((II => this.state.keys.every((LI => !hI(LI, II)))));
```

#### 1232. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17742` → after: `L17742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17742) · [Before (L17742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17742)

```diff
-         return Array.isArray(LF.keys) && LF.keys.every(QF) ? LF : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
+         return Array.isArray(LI.keys) && LI.keys.every(pI) ? LI : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 1233. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17784` → after: `L17784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17784) · [Before (L17784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17784)

```diff
-     const uF = null !== (yF = null === pF || void 0 === pF ? void 0 : pF.trim()) && void 0 !== yF ? yF : "";
+     const fI = null !== (eI = null === SI || void 0 === SI ? void 0 : SI.trim()) && void 0 !== eI ? eI : "";
```

#### 1234. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17789` → after: `L17789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17789) · [Before (L17789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17789)

```diff
-       if (!("custom" === EF && NF instanceof UF.d && ("failed" === NF.problem || "noModel" === NF.problem))) throw NF
+       if (!("custom" === AI && uI instanceof aI.e && ("failed" === uI.problem || "noModel" === uI.problem))) throw uI
```

#### 1235. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17793` → after: `L17793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17793) · [Before (L17793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17793)

```diff
-       ...(0, CF.d)(EF, uF, HF),
+       ...(0, HI.g)(AI, fI, GI),
```

#### 1236. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17815` → after: `L17815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17815) · [Before (L17815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17815)

```diff
-             return 0 !== (null !== (yF = null === (EF = LF.tools) || void 0 === EF ? void 0 : EF.length) && void 0 !== yF ? yF : 0) && FF instanceof UF.d && "failed" === FF.problem && (400 === FF.status || 404 === FF.status && /\btool/i.test(null !== (VF = FF.detail) && void 0 != … [truncated]
+             return 0 !== (null !== (eI = null === (AI = LI.tools) || void 0 === AI ? void 0 : AI.length) && void 0 !== eI ? eI : 0) && II instanceof aI.e && "failed" === II.problem && (400 === II.status || 404 === II.status && /\btool/i.test(null !== (XI = II.detail) && void 0 != … [truncated]
```

#### 1237. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17829-L17830` → after: `L17829-L17830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17829-L17830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17829-L17830) · [Before (L17829-L17830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17829-L17830)

```diff
-       if (!((rF = CF) instanceof UF.d && void 0 !== rF.status && "noCredit" !== rF.problem && (429 === rF.status || 408 === rF.status || rF.status >= 500))) throw CF;
-       return await (HF = Math.min(null !== (pF = null !== (uF = CF.retryAfterMs) && void 0 !== uF ? uF : yF.retryWaitMs) && void 0 !== pF ? pF : 3e3, qF), NF = yF.signal, new Promise(((FF, LF) => {
+       if (!((yI = HI) instanceof aI.e && void 0 !== yI.status && "noCredit" !== yI.problem && (429 === yI.status || 408 === yI.status || yI.status >= 500))) throw HI;
+       return await (GI = Math.min(null !== (SI = null !== (fI = HI.retryAfterMs) && void 0 !== fI ? fI : eI.retryWaitMs) && void 0 !== SI ? SI : 3e3, mI), uI = eI.signal, new Promise(((II, LI) => {
```

#### 1238. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17842` → after: `L17842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17842) · [Before (L17842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17842)

```diff
- }, 9529: (FF, LF, yF) => {
+ }, 9400: (II, LI, eI) => {
```

#### 1239. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17844` → after: `L17844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17844) · [Before (L17844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17844)

```diff
-     b: () => rF,
+     c: () => yI,
```

#### 1240. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17846` → after: `L17846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17846) · [Before (L17846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17846)

```diff
-     i: () => pF
+     j: () => SI
```

#### 1241. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17848-L17851` → after: `L17848-L17851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17848-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17848-L17851) · [Before (L17848-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17848-L17851)

```diff
-   yF(9521);
-   var EF = yF(70),
-     VF = yF(7717),
-     UF = yF(1343);
+   eI(9391);
+   var AI = eI(73),
+     XI = eI(7639),
+     aI = eI(1336);
```

#### 1242. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17855` → after: `L17855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17855) · [Before (L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17855)

```diff
-     return FF === LF ? FF : `${FF} (${LF})`
+     return II === LI ? II : `${II} (${LI})`
```

#### 1243. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17865` → after: `L17865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17865) · [Before (L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17865)

```diff
-         children: null !== uF && void 0 !== uF ? uF : HF
+         children: null !== fI && void 0 !== fI ? fI : GI
```

#### 1244. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17945` → after: `L17945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17945) · [Before (L17945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17945)

```diff
-       children: (0, VF.y)(LF).map(((FF, LF) => {
+       children: (0, XI.z)(LI).map(((II, LI) => {
```

#### 1245. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17954` → after: `L17954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17954) · [Before (L17954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17954)

```diff
- }, 7783: (FF, LF, yF) => {
+ }, 7701: (II, LI, eI) => {
```

#### 1246. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17956-L17958` → after: `L17956-L17957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17956-L17957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17956-L17957) · [Before (L17956-L17958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17956-L17958)

```diff
-     c: () => pF,
-     e: () => VF,
-     f: () => uF,
+     d: () => SI,
+     h: () => XI,
```

#### 1247. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17960` → after: `L17959-L17960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17959-L17960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17959-L17960) · [Before (L17960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17960)

```diff
-     m: () => UF
+     l: () => KI,
+     o: () => aI
```

#### 1248. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17962` → after: `L17962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17962) · [Before (L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17962)

```diff
-   var EF = yF(2094);
+   var AI = eI(2017);
```

#### 1249. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17971` → after: `L17971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17971) · [Before (L17971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17971)

```diff
-     ZF = `${EF.g} lists every page of the Bloxd Code API docs.`;
+     KI = `${AI.k} lists every page of the Bloxd Code API docs.`;
```

#### 1250. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17974` → after: `L17974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17974) · [Before (L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17974)

```diff
-     return `${FF.url}${encodeURIComponent(LF.toWellFormed())}`
+     return `${II.url}${encodeURIComponent(LI.toWellFormed())}`
```

#### 1251. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17987` → after: `L17987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L17987) · [Before (L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L17987)

```diff
- }, 54891: (FF, LF, yF) => {
+ }, 54981: (II, LI, eI) => {
```

#### 1252. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L18004` → after: `L18004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L18004) · [Before (L18004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L18004)

```diff
-     return FF.messages.length > ZF || FF.messages.some((FF => FF.content.length > pF)) || (null !== (LF = null === (yF = FF.toolsJson) || void 0 === yF ? void 0 : yF.length) && void 0 !== LF ? LF : 0) > uF || (null !== (EF = null === (VF = FF.request) || void 0 === VF ? void 0 :  … [truncated]
+     return II.messages.length > KI || II.messages.some((II => II.content.length > SI)) || (null !== (LI = null === (eI = II.toolsJson) || void 0 === eI ? void 0 : eI.length) && void 0 !== LI ? LI : 0) > fI || (null !== (AI = null === (XI = II.request) || void 0 === XI ? void 0 :  … [truncated]
```

#### 1253. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L18007` → after: `L18007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/124.js#L18007) · [Before (L18007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/124.js#L18007)

```diff
- }, 54943: () => {}, 9521: () => {}
+ }, 55034: () => {}, 9391: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   10093: (FF, LF, yF) => {
+   9906: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L6-L7)

```diff
-       c: () => GF,
-       f: () => eF,
+       e: () => cI,
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L12)

```diff
-     var EF = yF(1302),
+     var AI = eI(1309),
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L14-L22)

```diff
-       UF = yF(1469),
-       ZF = yF(2687),
-       pF = yF(1824),
-       uF = yF(4166),
-       HF = yF(2597),
-       NF = yF(10098),
-       rF = yF(10107),
-       AF = yF(10116),
-       CF = yF(1343);
+       aI = eI(1438),
+       KI = eI(2593),
+       SI = eI(1771),
+       fI = eI(4081),
+       GI = eI(2492),
+       uI = eI(9911),
+       yI = eI(9920),
+       TI = eI(9924),
+       HI = eI(1336);
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L27)

```diff
-         br: yF,
+         report: eI,
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L34)

```diff
-           "--teamColour": null === EF.colour ? void 0 : (0, AF.d)(EF.colour)
+           "--teamColour": null === AI.colour ? void 0 : (0, TI.c)(AI.colour)
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L48)

```diff
-       } = (0, UF.H)();
+       } = (0, aI.C)();
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L61)

```diff
-       } = (0, UF.H)();
+       } = (0, aI.C)();
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L74)

```diff
-       } = (0, UF.H)();
+       } = (0, aI.C)();
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L88)

```diff
-         if (LF.br.teams || FF.rows.length <= vF) return [{
+         if (LI.report.teams || II.rows.length <= hI) return [{
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L94)

```diff
-           key: `${FF.team}-1`,
+           key: `${II.team}-1`,
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L100)

```diff
-           key: `${FF.team}-2`,
+           key: `${II.team}-2`,
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L128)

```diff
-       } = (0, UF.H)(), vF = (0, ZF.d)("players", NF.b), QF = HF ? vF : NF.b, {
+       } = (0, aI.C)(), hI = (0, KI.f)("players", uI.c), pI = GI ? hI : uI.c, {
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L130)

```diff
-       } = yF.br, wF = !yF.br.teams;
+       } = eI.report, dI = !eI.report.teams;
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L136)

```diff
-           "--teamColour": null !== (LF = EF.colour) && void 0 !== LF ? LF : void 0
+           "--teamColour": null !== (LI = AI.colour) && void 0 !== LI ? LI : void 0
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L145)

```diff
-                   br: yF.br,
+                   report: eI.report,
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L147)

```diff
-                 }), EF.won && (0, CF.jsx)(pF.b, {
+                 }), AI.won && (0, HI.jsx)(SI.d, {
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L152)

```diff
-               children: (0, CF.jsx)(rF.b, {
+               children: (0, HI.jsx)(yI.d, {
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L159)

```diff
-             const LF = (0, NF.r)(FF, QF.byId);
+             const LI = (0, uI.s)(II, pI.byId);
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L172)

```diff
-                     children: (0, NF.o)(FF)
+                     children: (0, uI.q)(II)
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L175)

```diff
-                     children: LF && (0, CF.jsx)(uF.b, {
+                     children: LI && (0, HI.jsx)(fI.c, {
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L192) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L192)

```diff
-                   children: null !== (yF = FF.stats[LF.key]) && void 0 !== yF ? yF : 0
+                   children: null !== (eI = II.stats[LI.key]) && void 0 !== eI ? eI : 0
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L201)

```diff
-   10107: (FF, LF, yF) => {
+   9920: (II, LI, eI) => {
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L203)

```diff
-       b: () => uF
+       d: () => fI
```

#### 25. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L205-L208` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L205-L208) · [Before (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L205-L208)

```diff
-     var EF = yF(1824),
-       VF = yF(2783),
-       UF = yF(2597),
-       ZF = yF(1343);
+     var AI = eI(1771),
+       XI = eI(2706),
+       aI = eI(2492),
+       KI = eI(1336);
```

#### 26. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L217)

```diff
-         children: (0, ZF.jsx)(VF.d, {
+         children: (0, KI.jsx)(XI.b, {
```

#### 27. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L221)

```diff
-       }) : (0, ZF.jsx)(EF.b, {
+       }) : (0, KI.jsx)(AI.d, {
```

#### 28. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L244)

```diff
-   10088: (FF, LF, yF) => {
+   9903: (II, LI, eI) => {
```

#### 29. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L246)

```diff
-       c: () => eF,
+       e: () => JI,
```

#### 30. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L249-L251` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L249-L251) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L249-L251)

```diff
-     var EF = yF(10093),
-       VF = yF(70),
-       UF = yF(1302),
+     var AI = eI(9906),
+       XI = eI(73),
+       aI = eI(1309),
```

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L253-L260` → after: `L253-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L253-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L253-L260) · [Before (L253-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L253-L260)

```diff
-       pF = yF(2687),
-       uF = yF(1824),
-       HF = yF(4166),
-       NF = yF(2597),
-       rF = yF(10098),
-       AF = yF(10107),
-       CF = yF(7046),
-       JF = yF(1343);
+       SI = eI(2593),
+       fI = eI(1771),
+       GI = eI(4081),
+       uI = eI(2492),
+       yI = eI(9911),
+       TI = eI(9920),
+       HI = eI(6877),
+       vI = eI(1336);
```

#### 32. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L267-L268)

```diff
-       const UF = (0, pF.d)("players", rF.b),
-         GF = yF ? UF : rF.b,
+       const aI = (0, SI.f)("players", yI.c),
+         cI = eI ? aI : yI.c,
```

#### 33. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L275)

```diff
-         } = (0, CF.d)(MF, "x");
+         } = (0, HI.g)(zI, "x");
```

#### 34. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L289)

```diff
-                 const yF = (0, rF.r)(FF, GF.byId);
+                 const eI = (0, yI.s)(II, cI.byId);
```

#### 35. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L296)

```diff
-                     "--teamColour": null !== (LF = FF.colour) && void 0 !== LF ? LF : void 0
+                     "--teamColour": null !== (LI = II.colour) && void 0 !== LI ? LI : void 0
```

#### 36. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L300)

```diff
-                     children: yF && (0, JF.jsx)(HF.b, {
+                     children: eI && (0, vI.jsx)(GI.c, {
```

#### 37. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L308)

```diff
-                   }), (0, JF.jsx)(EF.c, {
+                   }), (0, vI.jsx)(AI.e, {
```

#### 38. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L310)

```diff
-                   }), (0, JF.jsx)(EF.f, {
+                   }), (0, vI.jsx)(AI.g, {
```

#### 39. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L332)

```diff
-                       children: [(0, JF.jsx)(uF.b, {
+                       children: [(0, vI.jsx)(fI.d, {
```

#### 40. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L345)

```diff
-                     children: (0, JF.jsx)(AF.b, {
+                     children: (0, vI.jsx)(TI.d, {
```

#### 41. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L355)

```diff
-                       children: (null !== (yF = LF.stats[FF.key]) && void 0 !== yF ? yF : 0).toLocaleString()
+                       children: (null !== (eI = LI.stats[II.key]) && void 0 !== eI ? eI : 0).toLocaleString()
```

#### 42. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L375)

```diff
-         br: LF,
+         report: LI,
```

#### 43. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L385)

```diff
-         }), !VF && LF.columns.length > 0 && (0, JF.jsx)(EF.g, {
+         }), !XI && LI.columns.length > 0 && (0, vI.jsx)(AI.i, {
```

#### 44. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L392) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L392)

```diff
-   10098: (FF, LF, yF) => {
+   9911: (II, LI, eI) => {
```

#### 45. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L396-L397` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L395-L396) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L396-L397)

```diff
-       f: () => AF,
-       j: () => pF,
+       e: () => JI,
+       h: () => TI,
```

#### 46. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L400-L403` → after: `L399-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L399-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L399-L403) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L400-L403)

```diff
-       r: () => CF,
-       t: () => bF,
-       u: () => GF,
-       w: () => ZF
+       q: () => uI,
+       s: () => HI,
+       w: () => BI,
+       y: () => cI,
+       z: () => KI
```

#### 47. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L405-L406` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L405-L406) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L405-L406)

```diff
-     var EF = yF(439),
-       VF = yF(7174);
+     var AI = eI(441),
+       XI = eI(7023);
```

#### 48. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L428` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L428) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L428)

```diff
-             colour: FF.teams && null !== yF.team && null !== (uF = (0, EF.gb)(yF.team)) && void 0 !== uF ? uF : null
+             colour: II.teams && null !== eI.team && null !== (fI = (0, AI.jb)(eI.team)) && void 0 !== fI ? fI : null
```

#### 49. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L431)

```diff
-         HF = null !== (yF = pF.find((FF => FF.isLocal))) && void 0 !== yF ? yF : null,
+         GI = null !== (eI = SI.find((II => II.isLocal))) && void 0 !== eI ? eI : null,
```

#### 50. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L436)

```diff
-             const FF = null !== (yF = EF.team) && void 0 !== yF ? yF : "";
+             const II = null !== (eI = AI.team) && void 0 !== eI ? eI : "";
```

#### 51. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L453)

```diff
-         br: FF,
+         report: II,
```

#### 52. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L483)

```diff
-       return !0 === FF.left ? FF.index + 1 : null !== (LF = FF.place) && void 0 !== LF ? LF : FF.index + 1
+       return !0 === II.left ? II.index + 1 : null !== (LI = II.place) && void 0 !== LI ? LI : II.index + 1
```

#### 53. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L494)

```diff
-       return UF ? Object.entries((0, VF.j)(UF)) : null !== (EF = FF.cosmetics) && void 0 !== EF ? EF : []
+       return aI ? Object.entries((0, XI.q)(aI)) : null !== (AI = II.cosmetics) && void 0 !== AI ? AI : []
```

#### 54. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L508)

```diff
-           return 0 !== (null !== (yF = LF.stats[FF.key]) && void 0 !== yF ? yF : 0)
+           return 0 !== (null !== (eI = LI.stats[II.key]) && void 0 !== eI ? eI : 0)
```

#### 55. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L524)

```diff
-   10116: (FF, LF, yF) => {
+   9924: (II, LI, eI) => {
```

#### 56. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L526)

```diff
-       d: () => ZF
+       c: () => KI
```

#### 57. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L528) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L528)

```diff
-     var EF = yF(7791);
+     var AI = eI(7708);
```

#### 58. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L530-L533` → after: `L530-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L530-L533) · [Before (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L530-L533)

```diff
-       UF = uF((0, EF.c)("#35436e"));
- 
-     function ZF(FF) {
-       const LF = (0, EF.c)(FF);
+       aI = fI((0, AI.d)("#35436e"));
+ 
+     function KI(II) {
+       const LI = (0, AI.d)(II);
```

#### 59. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L536-L537` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L536-L537) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L536-L537)

```diff
-         const FF = (0, EF.c)((0, EF.g)(LF.map((FF => FF + (255 - FF) * yF / 100))));
-         if (pF(FF)) return (0, EF.g)(FF)
+         const II = (0, AI.d)((0, AI.f)(LI.map((II => II + (255 - II) * eI / 100))));
+         if (SI(II)) return (0, AI.f)(II)
```

#### 60. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L555) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L555)

```diff
-   10144: (FF, LF, yF) => {
+   9960: (II, LI, eI) => {
```

#### 61. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L560)

```diff
-     var EF = yF(10131);
+     var AI = eI(9938);
```

#### 62. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L579)

```diff
-   10131: (FF, LF, yF) => {
+   9938: (II, LI, eI) => {
```

#### 63. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L583-L584` → after: `L583-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L583-L584) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L583-L584)

```diff
-       g: () => NF,
-       j: () => uF
+       f: () => uI,
+       h: () => fI
```

#### 64. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L586) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L586)

```diff
-     var EF = yF(22);
+     var AI = eI(29);
```

#### 65. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L705)

```diff
-       EF.j.Hr("hideBottomMessage", FF.text)
+       AI.i.zy("hideBottomMessage", II.text)
```

#### 66. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L710-L711` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L710-L711) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L710-L711)

```diff
-       const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
-       EF.j.Hr("showBottomMessage", {
+       const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
+       AI.i.zy("showBottomMessage", {
```

#### 67. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L718-L720` → after: `L718-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L718-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L718-L720) · [Before (L718-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L718-L720)

```diff
-   7791: (FF, LF, yF) => {
-     function EF(FF) {
-       return `#${[0,1,2].map((LF=>Math.round(Math.min(255,Math.max(0,FF[LF]))).toString(16).padStart(2,"0"))).join("")}`
+   7708: (II, LI, eI) => {
+     function AI(II) {
+       return `#${[0,1,2].map((LI=>Math.round(Math.min(255,Math.max(0,II[LI]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 68. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L727-L728` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/125.js#L727-L728) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/125.js#L727-L728)

```diff
-       c: () => VF,
-       g: () => EF
+       d: () => XI,
+       f: () => AI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   10098: (FF, LF, yF) => {
+   9911: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L8-L9` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L7-L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L8-L9)

```diff
-       f: () => AF,
-       j: () => pF,
+       e: () => JI,
+       h: () => TI,
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L12-L15` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L11-L15) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L12-L15)

```diff
-       r: () => CF,
-       t: () => bF,
-       u: () => GF,
-       w: () => ZF
+       q: () => uI,
+       s: () => HI,
+       w: () => BI,
+       y: () => cI,
+       z: () => KI
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L17-L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L17-L18) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L17-L18)

```diff
-     var EF = yF(439),
-       VF = yF(7174);
+     var AI = eI(441),
+       XI = eI(7023);
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L40)

```diff
-             colour: FF.teams && null !== yF.team && null !== (uF = (0, EF.gb)(yF.team)) && void 0 !== uF ? uF : null
+             colour: II.teams && null !== eI.team && null !== (fI = (0, AI.jb)(eI.team)) && void 0 !== fI ? fI : null
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L43)

```diff
-         HF = null !== (yF = pF.find((FF => FF.isLocal))) && void 0 !== yF ? yF : null,
+         GI = null !== (eI = SI.find((II => II.isLocal))) && void 0 !== eI ? eI : null,
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L48)

```diff
-             const FF = null !== (yF = EF.team) && void 0 !== yF ? yF : "";
+             const II = null !== (eI = AI.team) && void 0 !== eI ? eI : "";
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L65)

```diff
-         br: FF,
+         report: II,
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L95)

```diff
-       return !0 === FF.left ? FF.index + 1 : null !== (LF = FF.place) && void 0 !== LF ? LF : FF.index + 1
+       return !0 === II.left ? II.index + 1 : null !== (LI = II.place) && void 0 !== LI ? LI : II.index + 1
```

#### 10. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L106)

```diff
-       return UF ? Object.entries((0, VF.j)(UF)) : null !== (EF = FF.cosmetics) && void 0 !== EF ? EF : []
+       return aI ? Object.entries((0, XI.q)(aI)) : null !== (AI = II.cosmetics) && void 0 !== AI ? AI : []
```

#### 11. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L120)

```diff
-           return 0 !== (null !== (yF = LF.stats[FF.key]) && void 0 !== yF ? yF : 0)
+           return 0 !== (null !== (eI = LI.stats[II.key]) && void 0 !== eI ? eI : 0)
```

#### 12. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L136)

```diff
-   10116: (FF, LF, yF) => {
+   9924: (II, LI, eI) => {
```

#### 13. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L138)

```diff
-       d: () => ZF
+       c: () => KI
```

#### 14. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L140)

```diff
-     var EF = yF(7791);
+     var AI = eI(7708);
```

#### 15. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L142-L145` → after: `L142-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L142-L145) · [Before (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L142-L145)

```diff
-       UF = uF((0, EF.c)("#35436e"));
- 
-     function ZF(FF) {
-       const LF = (0, EF.c)(FF);
+       aI = fI((0, AI.d)("#35436e"));
+ 
+     function KI(II) {
+       const LI = (0, AI.d)(II);
```

#### 16. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L148-L149` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L148-L149) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L148-L149)

```diff
-         const FF = (0, EF.c)((0, EF.g)(LF.map((FF => FF + (255 - FF) * yF / 100))));
-         if (pF(FF)) return (0, EF.g)(FF)
+         const II = (0, AI.d)((0, AI.f)(LI.map((II => II + (255 - II) * eI / 100))));
+         if (SI(II)) return (0, AI.f)(II)
```

#### 17. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L167)

```diff
-   10192: (FF, LF, yF) => {
+   10004: (II, LI, eI) => {
```

#### 18. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L169-L170` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L169-L170) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L169-L170)

```diff
-       e: () => uF,
-       c: () => HF
+       h: () => fI,
+       e: () => GI
```

#### 19. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L172-L176` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L172-L176) · [Before (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L172-L176)

```diff
-     var EF = yF(7540),
-       VF = yF(1469),
-       UF = yF(1936),
-       ZF = yF(7023),
-       pF = yF(1343);
+     var AI = eI(7421),
+       XI = eI(1438),
+       aI = eI(1853),
+       KI = eI(6855),
+       SI = eI(1336);
```

#### 20. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L187-L188` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L187-L188) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L187-L188)

```diff
-       } = (0, VF.H)();
-       return (0, ZF.b)(uF), (0, pF.jsxs)("div", {
+       } = (0, XI.C)();
+       return (0, KI.e)(fI), (0, SI.jsxs)("div", {
```

#### 21. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L195)

```diff
-               backgroundImage: `url(${EF})`
+               backgroundImage: `url(${AI})`
```

#### 22. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L200)

```diff
-           children: (0, pF.jsx)(UF.c, {
+           children: (0, SI.jsx)(aI.e, {
```

#### 23. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L227)

```diff
-   10205: (FF, LF, yF) => {
+   10020: (II, LI, eI) => {
```

#### 24. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L229-L231` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L229-L231) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L229-L231)

```diff
-       d: () => CF,
-       h: () => GF,
-       l: () => JF
+       b: () => HI,
+       e: () => cI,
+       g: () => vI
```

#### 25. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L233-L243` → after: `L233-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L233-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L233-L243) · [Before (L233-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L233-L243)

```diff
-     yF(10084);
-     var EF = yF(70),
-       VF = yF(10183),
-       UF = yF(1469),
-       ZF = yF(1789),
-       pF = yF(1965),
-       uF = yF(1936),
-       HF = yF(1824),
-       NF = yF(10172),
-       rF = yF(10166),
-       AF = yF(1343);
+     eI(9900);
+     var AI = eI(73),
+       XI = eI(9996),
+       aI = eI(1438),
+       KI = eI(1736),
+       SI = eI(1887),
+       fI = eI(1853),
+       GI = eI(1771),
+       uI = eI(9979),
+       yI = eI(9974),
+       TI = eI(1336);
```

#### 26. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L254)

```diff
-       } = (0, UF.H)(), [NF, rF] = (0, EF.useState)(!1), CF = JF(LF);
+       } = (0, aI.C)(), [uI, yI] = (0, AI.useState)(!1), HI = vI(LI);
```

#### 27. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L256)

```diff
-       const eF = CF.length > VF.f && !NF;
+       const JI = HI.length > XI.c && !uI;
```

#### 28. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L263)

```diff
-           clips: eF ? CF.slice(0, VF.f) : CF,
+           clips: JI ? HI.slice(0, XI.c) : HI,
```

#### 29. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L283)

```diff
-       } = (0, NF.i)();
+       } = (0, uI.p)();
```

#### 30. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L296)

```diff
-       } = (0, UF.H)(), [GF, eF] = (0, EF.useState)(new Set), [bF] = (0, EF.useState)(Date.now), vF = (0, UF.q)(JF.code, "homePage:profileTimeAgo");
+       } = (0, aI.C)(), [cI, JI] = (0, AI.useState)(new Set), [BI] = (0, AI.useState)(Date.now), hI = (0, aI.o)(vI.code, "homePage:profileTimeAgo");
```

#### 31. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L307) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L307)

```diff
-                 VF((0, rF.B)(FF.key, FF.game))
+                 XI((0, yI.x)(II.key, II.game))
```

#### 32. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L313) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L313)

```diff
-               children: [(0, AF.jsx)(HF.b, {
+               children: [(0, TI.jsx)(GI.d, {
```

#### 33. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L324)

```diff
-                     time: (0, rF.E)(vF, FF.at, bF)
+                     time: (0, yI.y)(hI, II.at, BI)
```

#### 34. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L331)

```diff
-             }), null !== yF && (0, AF.jsx)(uF.I, {
+             }), null !== eI && (0, TI.jsx)(fI.N, {
```

#### 35. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L353)

```diff
-                   })), EF ? (0, NF.d)(LF.key) : ZF.NotificationProvider.showAlertPopup({
+                   })), AI ? (0, uI.f)(LI.key) : KI.NotificationProvider.showAlertPopup({
```

#### 36. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L363) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L363)

```diff
-               children: (0, AF.jsx)(HF.b, {
+               children: (0, TI.jsx)(GI.d, {
```

#### 37. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L372)

```diff
-   10201: (FF, LF, yF) => {
+   10011: (II, LI, eI) => {
```

#### 38. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L376-L394` → after: `L376-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L376-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L376-L394) · [Before (L376-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L376-L394)

```diff
-     yF(10084);
-     var EF = yF(70),
-       VF = yF(2014),
-       UF = yF(10172),
-       ZF = yF(2639),
-       pF = yF(1309),
-       uF = yF(1469),
-       HF = yF(1824),
-       NF = yF(1945),
-       rF = yF(2001),
-       AF = yF(1936),
-       CF = yF(1374),
-       JF = yF(4903),
-       GF = yF(10192),
-       eF = yF(7556),
-       bF = yF(10194),
- ... (3 more removed lines; see GitHub link above)
+     eI(9900);
+     var AI = eI(73),
+       XI = eI(1929),
+       aI = eI(9979),
+       KI = eI(2532),
+       SI = eI(1315),
+       fI = eI(1438),
+       GI = eI(1771),
+       uI = eI(1864),
+       yI = eI(1921),
+       TI = eI(1853),
+       HI = eI(1367),
+       vI = eI(4826),
+       cI = eI(10004),
+       JI = eI(7446),
+       BI = eI(10009),
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L400) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L400)

```diff
-       } = (0, uF.H)(), yF = (0, rF.useNavigatePreserveSearch)(), wF = (0, VF.l)(), {
+       } = (0, fI.C)(), eI = (0, yI.useNavigatePreserveSearch)(), dI = (0, XI.r)(), {
```

#### 40. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L402)

```diff
-       } = (0, VF.s)(), {
+       } = (0, XI.z)(), {
```

#### 41. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L405)

```diff
-       } = (0, CF.e)(), [gF, fF] = (0, EF.useState)({
+       } = (0, HI.d)(), [UI, sI] = (0, AI.useState)({
```

#### 42. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L407)

```diff
-       }), [tF, XF] = (0, EF.useState)(0), kF = (0, UF.i)().version, PF = (0, EF.useRef)(null);
+       }), [WI, FI] = (0, AI.useState)(0), lI = (0, aI.p)().version, nI = (0, AI.useRef)(null);
```

#### 43. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L411` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L411) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L411)

```diff
-         }), pF.e.close({
+         }), SI.h.close({
```

#### 44. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L423)

```diff
-         }, fF((FF => yF && "loaded" === FF.status ? FF : {
+         }, sI((II => eI && "loaded" === II.status ? II : {
```

#### 45. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L425)

```diff
-         })), kF > 0 && JF.b.invalidate({
+         })), lI > 0 && vI.c.invalidate({
```

#### 46. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L427)

```diff
-         }), JF.b.get(RF, {
+         }), vI.c.get(wI, {
```

#### 47. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L435) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L435)

```diff
-           console.warn("Failed to load the profile of a Saved matches page", LF), FF || fF((FF => yF && "loaded" === FF.status ? FF : {
+           console.warn("Failed to load the profile of a Saved matches page", LI), II || sI((II => eI && "loaded" === II.status ? II : {
```

#### 48. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L443)

```diff
-         IF = null !== (FF = null === nF || void 0 === nF ? void 0 : nF.player.name) && void 0 !== FF ? FF : null,
+         OI = null !== (II = null === DI || void 0 === DI ? void 0 : DI.player.name) && void 0 !== II ? II : null,
```

#### 49. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L445-L448` → after: `L445-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L445-L448) · [Before (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L445-L448)

```diff
-         WF = null === nF ? null : (0, vF.N)(nF),
-         KF = (0, QF.l)(null !== WF && void 0 !== WF ? WF : []),
-         cF = (0, eF.h)(wF.pathname);
-       return (0, MF.jsxs)(GF.e, {
+         NI = null === DI ? null : (0, hI.D)(DI),
+         ZI = (0, pI.g)(null !== NI && void 0 !== NI ? NI : []),
+         jI = (0, JI.e)(dI.pathname);
+       return (0, zI.jsxs)(cI.h, {
```

#### 50. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L455-L456` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L455-L456) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L455-L456)

```diff
-         children: ["failed" === gF.status && (0, MF.jsxs)(GF.c, {
-           children: [(0, MF.jsx)(HF.b, {
+         children: ["failed" === UI.status && (0, zI.jsxs)(cI.e, {
+           children: [(0, zI.jsx)(GI.d, {
```

#### 51. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L460)

```diff
-           }), (0, MF.jsx)(AF.d, {
+           }), (0, zI.jsx)(TI.f, {
```

#### 52. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L466-L467` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L466-L467) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L466-L467)

```diff
-         }), "failed" !== gF.status && null === nF && (0, MF.jsx)(GF.c, {
-           children: (0, MF.jsx)(NF.c, {})
+         }), "failed" !== UI.status && null === DI && (0, zI.jsx)(cI.e, {
+           children: (0, zI.jsx)(uI.e, {})
```

#### 53. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L476)

```diff
-         }), KF.length > 0 && (0, MF.jsx)(QF.h, {
+         }), ZI.length > 0 && (0, zI.jsx)(pI.e, {
```

#### 54. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L478)

```diff
-           saver: DF ? bF.d : null,
+           saver: MI ? BI.h : null,
```

#### 55. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L480)

```diff
-         }, `${aF}:${String(DF)}`)]
+         }, `${CI}:${String(MI)}`)]
```

#### 56. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L484) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L484)

```diff
-   10128: (FF, LF, yF) => {
+   9930: (II, LI, eI) => {
```

#### 57. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L488-L490` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L489-L490) · [Before (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L488-L490)

```diff
-       k: () => AF,
-       m: () => NF,
-       o: () => rF
+       h: () => uI,
+       i: () => yI
```

#### 58. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L492-L497` → after: `L492-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L492-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L492-L497) · [Before (L492-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L492-L497)

```diff
-     var EF = yF(10135),
-       VF = yF(683),
-       UF = yF(1984),
-       ZF = yF(113),
-       pF = yF(1379),
-       uF = yF(10131);
+     var AI = eI(9947),
+       XI = eI(707),
+       aI = eI(1905),
+       KI = eI(131),
+       SI = eI(1374),
+       fI = eI(9938);
```

#### 59. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L501)

```diff
-       return "start" === LF.from ? FF : null !== LF.followEntityId && EF.e.test(LF.followEntityId) ? `${FF}${HF}~${LF.followEntityId}` : `${FF}${HF}`
+       return "start" === LI.from ? II : null !== LI.followEntityId && AI.c.test(LI.followEntityId) ? `${II}${GI}~${LI.followEntityId}` : `${II}${GI}`
```

#### 60. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L508-L509` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L508-L509) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L508-L509)

```diff
-           yF = LF < 0 ? FF : FF.slice(0, LF);
-         if (!(0, EF.l)(yF)) return null;
+           eI = LI < 0 ? II : II.slice(0, LI);
+         if (!(0, AI.k)(eI)) return null;
```

#### 61. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L521)

```diff
-             followEntityId: EF.e.test(VF.slice(1)) ? VF.slice(1) : null
+             followEntityId: AI.c.test(XI.slice(1)) ? XI.slice(1) : null
```

#### 62. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L538` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L538) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L538)

```diff
-       (0, uF.g)(uF.b.matchDownloading);
+       (0, fI.f)(fI.b.matchDownloading);
```

#### 63. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L548)

```diff
-         const FF = LF instanceof VF.d && 435 === LF.httpCode && (0, EF.k)(LF.responseBody) ? uF.b.matchNotKept : uF.b.matchDownloadFailed;
+         const II = LI instanceof XI.d && 435 === LI.httpCode && (0, AI.i)(LI.responseBody) ? fI.b.matchNotKept : fI.b.matchDownloadFailed;
```

#### 64. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L557)

```diff
-   10131: (FF, LF, yF) => {
+   9938: (II, LI, eI) => {
```

#### 65. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L561-L562` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L561-L562) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L561-L562)

```diff
-       g: () => NF,
-       j: () => uF
+       f: () => uI,
+       h: () => fI
```

#### 66. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L564)

```diff
-     var EF = yF(22);
+     var AI = eI(29);
```

#### 67. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L683) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L683)

```diff
-       EF.j.Hr("hideBottomMessage", FF.text)
+       AI.i.zy("hideBottomMessage", II.text)
```

#### 68. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L688-L689` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L688-L689) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L688-L689)

```diff
-       const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
-       EF.j.Hr("showBottomMessage", {
+       const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
+       AI.i.zy("showBottomMessage", {
```

#### 69. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L696-L698` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L696-L698) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L696-L698)

```diff
-   7791: (FF, LF, yF) => {
-     function EF(FF) {
-       return `#${[0,1,2].map((LF=>Math.round(Math.min(255,Math.max(0,FF[LF]))).toString(16).padStart(2,"0"))).join("")}`
+   7708: (II, LI, eI) => {
+     function AI(II) {
+       return `#${[0,1,2].map((LI=>Math.round(Math.min(255,Math.max(0,II[LI]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 70. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L712-L714` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L713-L714) · [Before (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L712-L714)

```diff
-       g: () => ZF,
-       k: () => VF,
-       l: () => AF
+       i: () => XI,
+       k: () => TI
```

#### 71. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L726)

```diff
-       uF = new RegExp(`^${UF.replace(/\//g,"\\/")}\\d{8}\\/[${pF}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+       fI = new RegExp(`^${aI.replace(/\//g,"\\/")}\\d{8}\\/[${SI}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
```

#### 72. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/126.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/126.js#L733)

```diff
-     new RegExp(`(${uF.source})|(${rF.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+     new RegExp(`(${fI.source})|(${yI.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L4)

```diff
-   7816: (FF, LF, yF) => {
+   7726: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L6-L7)

```diff
-       e: () => DF,
-       f: () => IF
+       b: () => MI,
+       e: () => OI
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L9-L10)

```diff
-     var EF = yF(7823),
-       VF = yF(430);
+     var AI = eI(7730),
+       XI = eI(435);
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L21-L23)

```diff
-       GF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JF}$`),
-       eF = new RegExp(`[?\uff1f]${JF}$`),
-       bF = new RegExp(`[!\uff01]${JF}$`),
+       cI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${vI}$`),
+       JI = new RegExp(`[?\uff1f]${vI}$`),
+       BI = new RegExp(`[!\uff01]${vI}$`),
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L26-L27)

```diff
-       MF = new RegExp(`[${QF}]`),
-       wF = new RegExp(`[${QF}]|[^${QF}]+`, "g"),
+       zI = new RegExp(`[${pI}]`),
+       dI = new RegExp(`[${pI}]|[^${pI}]+`, "g"),
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L42)

```diff
-       const VF = null !== (LF = yF.match(aF)) && void 0 !== LF ? LF : [];
+       const XI = null !== (LI = eI.match(CI)) && void 0 !== LI ? LI : [];
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L45)

```diff
-         const FF = null !== (UF = null === (ZF = yF.match(/\p{L}/gu)) || void 0 === ZF ? void 0 : ZF.length) && void 0 !== UF ? UF : 0;
+         const II = null !== (aI = null === (KI = eI.match(/\p{L}/gu)) || void 0 === KI ? void 0 : KI.length) && void 0 !== aI ? aI : 0;
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L64-L65)

```diff
-       const CF = LF && (0, EF.i)(LF),
-         JF = null !== (yF = null === CF || void 0 === CF ? void 0 : CF.syllableMs) && void 0 !== yF ? yF : EF.b,
+       const HI = LI && (0, AI.n)(LI),
+         vI = null !== (eI = null === HI || void 0 === HI ? void 0 : HI.syllableMs) && void 0 !== eI ? eI : AI.d,
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L68)

```diff
-           for (const EF of (0, VF.Bc)(FF))
+           for (const AI of (0, XI.Oc)(II))
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L88)

```diff
-                 for (const VF of null !== (yF = FF.match(wF)) && void 0 !== yF ? yF : []) {
+                 for (const XI of null !== (eI = II.match(dI)) && void 0 !== eI ? eI : []) {
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L115)

```diff
-         const FF = null !== (PF = null === (nF = EF.at(-1)) || void 0 === nF ? void 0 : nF.text) && void 0 !== PF ? PF : "",
+         const II = null !== (nI = null === (DI = AI.at(-1)) || void 0 === DI ? void 0 : DI.text) && void 0 !== nI ? nI : "",
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L129)

```diff
-             ZF += RF(`${gF(bF.text)}|${VF}`) * UF.variationSemitones;
+             KI += wI(`${UI(BI.text)}|${XI}`) * aI.variationSemitones;
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L141)

```diff
-           kF += EF * JF + (GF.test(bF.text) ? ZF : vF.test(bF.text) ? UF : 0)
+           lI += AI * vI + (cI.test(BI.text) ? KI : hI.test(BI.text) ? aI : 0)
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L145)

```diff
-         pieces: QF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
+         pieces: pI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L157-L159` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L157-L159) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L157-L159)

```diff
-     var XF = yF(1469),
-       kF = yF(1516),
-       PF = yF(2648);
+     var FI = eI(1438),
+       lI = eI(1493),
+       nI = eI(2538);
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L163-L164` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L163-L164) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L163-L164)

```diff
-       const LF = kF.f.get().getCurrentLanguageCode();
-       return (0, XF.u)(LF, FF.translationKey, (0, XF.r)(FF.params, PF.d.shown))
+       const LI = lI.i.get().getCurrentLanguageCode();
+       return (0, FI.u)(LI, II.translationKey, (0, FI.s)(II.params, nI.c.shown))
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L168-L169)

```diff
-       const LF = void 0 === FF.voice ? null : (0, EF.j)(FF.voice),
-         yF = LF && (0, EF.i)(LF);
+       const LI = void 0 === II.voice ? null : (0, AI.o)(II.voice),
+         eI = LI && (0, AI.n)(LI);
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L186)

```diff
-   65265: (FF, LF, yF) => {
+   65354: (II, LI, eI) => {
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L188)

```diff
-       e: () => vL
+       c: () => hL
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L190-L195` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L190-L195) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L190-L195)

```diff
-     var EF = yF(44266),
-       VF = yF(3889),
-       UF = yF(9787),
-       ZF = yF(9693);
-     const pF = UF.o.map((FF => {
-         const LF = (0, UF.m)(FF.source, FF.reach).map((FF => ZF.f[FF].id)),
+     var AI = eI(44132),
+       XI = eI(3831),
+       aI = eI(9639),
+       KI = eI(9539);
+     const SI = aI.l.map((II => {
+         const LI = (0, aI.i)(II.source, II.reach).map((II => KI.j[II].id)),
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L203-L204` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L203-L204) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L203-L204)

```diff
-           sourceId: ZF.f[FF.source].id,
-           fallingId: ZF.f[(0, UF.j)(FF.source)].id,
+           sourceId: KI.j[II.source].id,
+           fallingId: KI.j[(0, aI.f)(II.source)].id,
```

#### 22. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L207)

```diff
-           stillId: ZF.f[FF.still].id
+           stillId: KI.j[II.still].id
```

#### 23. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L230)

```diff
-     ZF.f.Obsidian.id, ZF.f["Messy Stone"].id;
+     KI.j.Obsidian.id, KI.j["Messy Stone"].id;
```

#### 24. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L238-L239` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L238-L239) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L238-L239)

```diff
-         LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UF.i,
-         yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UF.e;
+         LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aI.e,
+         eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aI.c;
```

#### 25. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L257-L258` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L257-L258) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L257-L258)

```diff
-     var JF = yF(65258),
-       GF = yF(45386);
+     var vI = eI(65343),
+       cI = eI(45210);
```

#### 26. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L261)

```diff
-         this.bounds = new Int32Array(6 * GF.k), this.next = new Float64Array(4 * GF.k), this.sent = new Float64Array(4 * GF.k), this.iK = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+         this.bounds = new Int32Array(6 * cI.h), this.next = new Float64Array(4 * cI.h), this.sent = new Float64Array(4 * cI.h), this.oN = 0, this.midX = 0, this.midY = 0, this.midZ = 0
```

#### 27. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L297)

```diff
-         let VF = LF === this.iK;
+         let XI = LI === this.oN;
```

#### 28. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L299)

```diff
-         VF || (EF.set(yF), this.iK = LF, FF.setLavaLights(EF, LF))
+         XI || (AI.set(eI), this.oN = LI, II.setLavaLights(AI, LI))
```

#### 29. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L302)

```diff
-     var bF = yF(65271);
+     var BI = eI(65362);
```

#### 30. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L315)

```diff
-         blendMode: VF.c.Standard,
+         blendMode: XI.d.Standard,
```

#### 31. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L338-L339` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L338-L339) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L338-L339)

```diff
-       const LF = ZF.f[FF];
-       return 0 !== FF && !LF.model && !LF.NA && !LF.transTex
+       const LI = KI.j[II];
+       return 0 !== II && !LI.model && !LI.HT && !LI.transTex
```

#### 32. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L341)

```diff
-     const tF = [(0, JF.i)(0, ...wF), (0, JF.i)(.35, [228, 92, 24], [220, 84, 22]), (0, JF.i)(.85, [206, 70, 18], [198, 64, 16]), (0, JF.i)(1, [196, 62, 16], [188, 56, 14])],
+     const WI = [(0, vI.h)(0, ...dI), (0, vI.h)(.35, [228, 92, 24], [220, 84, 22]), (0, vI.h)(.85, [206, 70, 18], [198, 64, 16]), (0, vI.h)(1, [196, 62, 16], [188, 56, 14])],
```

#### 33. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L364)

```diff
-         this.lava = FF, this.fluidColumn = LF, this.hang = new JF.f(RF, 4, kF), this.land = new JF.f(XF, 4, kF), this.falls = Array.from({
+         this.lava = II, this.fluidColumn = LI, this.hang = new vI.e(wI, 4, lI), this.land = new vI.e(FI, 4, lI), this.falls = Array.from({
```

#### 34. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L366)

```diff
-         }, ((FF, LF) => new JF.f(function(FF) {
+         }, ((II, LI) => new vI.e(function(II) {
```

#### 35. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L395)

```diff
-         if (!(0, bF.e)(ZF) || !this.dripsUnder(FF, LF, UF, EF)) return;
+         if (!(0, BI.c)(KI) || !this.dripsUnder(II, LI, aI, AI)) return;
```

#### 36. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L435) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L435)

```diff
-             if (ZF.f[LF].NA) {
+             if (KI.j[LI].HT) {
```

#### 37. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L441)

```diff
-               uF.speck = (0, bF.e)(LF), uF.drop = 4 * (UF - rF - (uF.speck ? 1 : 0));
+               fI.speck = (0, BI.c)(LI), fI.drop = 4 * (aI - yI - (fI.speck ? 1 : 0));
```

#### 38. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L540-L542` → after: `L540-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L540-L542) · [Before (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L540-L542)

```diff
-     var cF = yF(870),
-       mF = yF(13462),
-       hF = yF(22);
+     var jI = eI(896),
+       QI = eI(13280),
+       iI = eI(29);
```

#### 39. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L545)

```diff
-       oF = cF.g.YC * cF.g.playerEyeToHeightRatio;
+       xI = jI.i.kH * jI.i.playerEyeToHeightRatio;
```

#### 40. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L553)

```diff
-           WF: this.popAt,
+           NI: this.popAt,
```

#### 41. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L576)

```diff
-         const EF = (0, mF.e)("lavaPop");
+         const AI = (0, QI.f)("lavaPop");
```

#### 42. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L583)

```diff
-         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (hF.j.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (hF.j.unsubscribe(this.adWatch), this.adWatch = null)
+         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (iI.i.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (iI.i.unsubscribe(this.adWatch), this.adWatch = null)
```

#### 43. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L611)

```diff
-         uF ? Math.abs(pF - this.levels[LF]) > .002 && (this.levels[LF] = pF, uF.setRelativeVolume(pF)) : (this.levels[LF] = pF, this.loops[LF] = FF.playSound(this.localPlayerId, "lavaNear", pF, 1, void 0, !0), this.volumeWatch ??= hF.j.subscribe("appManagerUpdated|soundVolume", t … [truncated]
+         fI ? Math.abs(SI - this.levels[LI]) > .002 && (this.levels[LI] = SI, fI.setRelativeVolume(SI)) : (this.levels[LI] = SI, this.loops[LI] = II.playSound(this.localPlayerId, "lavaNear", SI, 1, void 0, !0), this.volumeWatch ??= iI.i.subscribe("appManagerUpdated|soundVolume", t … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L663)

```diff
-         blendMode: VF.c.Add,
+         blendMode: XI.d.Add,
```

#### 45. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L678)

```diff
-         blendMode: VF.c.Add,
+         blendMode: XI.d.Add,
```

#### 46. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L693) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L693)

```diff
-         blendMode: VF.c.Standard,
+         blendMode: XI.d.Standard,
```

#### 47. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L734) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L734)

```diff
-         this.localPlayerId = FF, this.sounds = LF, this.lava = new Uint8Array(65536), this.fluidColumn = AF(), this.embers = new JF.f(LL, NL, UL), this.pops = new JF.f(yL, rL, ZL), this.popSmoke = new JF.f(EL, AL, pL), this.smoke = new JF.f(VL, CL, uL), this.drips = new IF(this.l … [truncated]
+         this.localPlayerId = II, this.sounds = LI, this.lava = new Uint8Array(65536), this.fluidColumn = TI(), this.embers = new vI.e(LL, uL, aL), this.pops = new vI.e(eL, yL, KL), this.popSmoke = new vI.e(AL, TL, SL), this.smoke = new vI.e(XL, HL, fL), this.drips = new OI(this.l … [truncated]
```

#### 48. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L774)

```diff
-         this.x0 = Math.floor(FF[0]) - 8, this.y0 = Math.floor(FF[1]) - 5, this.z0 = Math.floor(FF[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = FF[0], this.ear[1] = FF[1] + oF, this.ear[2] = FF[2], this.feetY = FF[1], this.band = 0, this.lights.tr(t … [truncated]
+         this.x0 = Math.floor(II[0]) - 8, this.y0 = Math.floor(II[1]) - 5, this.z0 = Math.floor(II[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = II[0], this.ear[1] = II[1] + xI, this.ear[2] = II[2], this.feetY = II[1], this.band = 0, this.lights.iy(t … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L850)

```diff
-   65258: (FF, LF, yF) => {
+   65343: (II, LI, eI) => {
```

#### 50. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L853-L854` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L853-L854) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L853-L854)

```diff
-       f: () => pF,
-       i: () => VF
+       e: () => SI,
+       h: () => XI
```

#### 51. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L899` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L899) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L899)

```diff
-         const UF = null !== (EF = this.particles) && void 0 !== EF ? EF : this.make(FF, LF, yF);
+         const aI = null !== (AI = this.particles) && void 0 !== AI ? AI : this.make(II, LI, eI);
```

#### 52. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L907) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L907)

```diff
-             texture: null !== (yF = FF.texture) && void 0 !== yF ? yF : FF.soft ? UF : "square_particle",
+             texture: null !== (eI = II.texture) && void 0 !== eI ? eI : II.soft ? aI : "square_particle",
```

#### 53. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L952` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L952) · [Before (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L952)

```diff
-   44266: (FF, LF, yF) => {
+   44132: (II, LI, eI) => {
```

#### 54. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L956-L957` → after: `L956-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L956-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L956-L957) · [Before (L956-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L956-L957)

```diff
-     var EF = yF(909),
-       VF = yF(104);
+     var AI = eI(936),
+       XI = eI(121);
```

#### 55. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L965) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L965)

```diff
-   65271: (FF, LF, yF) => {
+   65362: (II, LI, eI) => {
```

#### 56. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L967-L968` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L967-L968) · [Before (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L967-L968)

```diff
-       c: () => uF,
-       e: () => pF
+       b: () => fI,
+       c: () => SI
```

#### 57. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L970-L972` → after: `L970-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L970-L972) · [Before (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L970-L972)

```diff
-     var EF = yF(9693),
-       VF = yF(9736),
-       UF = yF(9740);
+     var AI = eI(9539),
+       XI = eI(9585),
+       aI = eI(9593);
```

#### 58. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L982-L983` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L982-L983) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L982-L983)

```diff
-       const LF = EF.f[FF];
-       return !!LF && FF !== EF.b && !LF.model && !LF.NA && !1 !== LF.solid && !LF.aY
+       const LI = AI.j[II];
+       return !!LI && II !== AI.e && !LI.model && !LI.HT && !1 !== LI.solid && !LI.Ix
```

#### 59. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L990` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L990) · [Before (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L990)

```diff
-         const LF = EF.f[FF];
+         const LI = AI.j[II];
```

#### 60. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L994)

```diff
-         return this.handles(FF) || pF(FF) || (0, UF.u)(EF.f[FF])
+         return this.handles(II) || SI(II) || (0, aI.n)(AI.j[II])
```

#### 61. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L997` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L997) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L997)

```diff
-         let HF = this.handles(FF(LF, yF + 1, ZF)) ? VF.g : 0;
+         let GI = this.handles(II(LI, eI + 1, KI)) ? XI.d : 0;
```

#### 62. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1005-L1006` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L1005-L1006) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L1005-L1006)

```diff
-             const yF = EF.f[FF];
-             return (0, UF.u)(yF) && (0, UF.o)(yF.meta.rot) === (0 !== VF.j[LF].dx)
+             const eI = AI.j[II];
+             return (0, aI.n)(eI) && (0, aI.i)(eI.meta.rot) === (0 !== XI.j[LI].dx)
```

#### 63. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L1008) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L1008)

```diff
-         })), (0, EF.i)((0, VF.h)(EF.f[uF].meta.rootName, HF))
+         })), (0, AI.k)((0, XI.h)(AI.j[fI].meta.rootName, GI))
```

#### 64. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L1012)

```diff
-   7823: (FF, LF, yF) => {
+   7730: (II, LI, eI) => {
```

#### 65. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1017-L1018` → after: `L1016-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1016-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L1016-L1018) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L1017-L1018)

```diff
-       i: () => uF,
-       j: () => ZF
+       j: () => aI,
+       n: () => fI,
+       o: () => KI
```

#### 66. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1162` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/127.js#L1162) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/127.js#L1162)

```diff
-       return "string" !== typeof FF ? FF : Object.hasOwn(UF, FF) ? UF[FF] : null
+       return "string" !== typeof II ? II : Object.hasOwn(aI, II) ? aI[II] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   7838: (FF, LF, yF) => {
+   7735: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/128.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/128.js#L15-L17)

```diff
-     var EF, VF = yF(7840),
-       UF = yF(1084),
-       ZF = yF(7188);
+     var AI, XI = eI(7740),
+       aI = eI(1119),
+       KI = eI(7046);
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/128.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/128.js#L23)

```diff
-       if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
+       if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/128.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/128.js#L35)

```diff
-       VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
+       XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/128.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/128.js#L79)

```diff
-     }, (0, ZF.j)() && (pF._unlockAudio = () => {
+     }, (0, KI.m)() && (SI._unlockAudio = () => {
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/128.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/128.js#L112)

```diff
-       for (const UF of ZF.c) document.addEventListener(UF, HF, {
+       for (const aI of KI.e) document.addEventListener(aI, GI, {
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/128.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/128.js#L177)

```diff
-     QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
+     pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   7838: (FF, LF, yF) => {
+   7735: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L15-L17)

```diff
-     var EF, VF = yF(7840),
-       UF = yF(1084),
-       ZF = yF(7188);
+     var AI, XI = eI(7740),
+       aI = eI(1119),
+       KI = eI(7046);
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L23)

```diff
-       if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
+       if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L35)

```diff
-       VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
+       XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L79)

```diff
-     }, (0, ZF.j)() && (pF._unlockAudio = () => {
+     }, (0, KI.m)() && (SI._unlockAudio = () => {
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L112)

```diff
-       for (const UF of ZF.c) document.addEventListener(UF, HF, {
+       for (const aI of KI.e) document.addEventListener(aI, GI, {
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L177)

```diff
-     QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
+     pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L181)

```diff
-   13448: (FF, LF, yF) => {
+   13265: (II, LI, eI) => {
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L183-L186` → after: `L183-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L183-L186) · [Before (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L183-L186)

```diff
-     var EF = yF(7838),
-       VF = yF(13456),
-       UF = yF(13462),
-       ZF = yF(2283);
+     var AI = eI(7735),
+       XI = eI(13274),
+       aI = eI(13280),
+       KI = eI(2199);
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L188)

```diff
-     (0, ZF.d)((FF => {
+     (0, KI.c)((II => {
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/129.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/129.js#L190)

```diff
-         src: [...(0, UF.q)("uiClick").src]
+         src: [...(0, aI.u)("uiClick").src]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L4)

```diff
-   38974: (FF, LF, yF) => {
+   38887: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L9-L10)

```diff
-     var EF = yF(5995),
-       VF = yF(7838);
+     var AI = eI(5853),
+       XI = eI(7735);
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L47)

```diff
-               pF += yF - (null !== (EF = ZF.get(LF)) && void 0 !== EF ? EF : 0), ZF.set(LF, yF);
+               SI += eI - (null !== (AI = KI.get(LI)) && void 0 !== AI ? AI : 0), KI.set(LI, eI);
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L60)

```diff
-     }(0, EF.g)(AF);
+     }(0, AI.h)(TI);
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L77)

```diff
-   7838: (FF, LF, yF) => {
+   7735: (II, LI, eI) => {
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L88-L90` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L88-L90) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L88-L90)

```diff
-     var EF, VF = yF(7840),
-       UF = yF(1084),
-       ZF = yF(7188);
+     var AI, XI = eI(7740),
+       aI = eI(1119),
+       KI = eI(7046);
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L96)

```diff
-       if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
+       if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L108)

```diff
-       VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
+       XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L152)

```diff
-     }, (0, ZF.j)() && (pF._unlockAudio = () => {
+     }, (0, KI.m)() && (SI._unlockAudio = () => {
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L185)

```diff
-       for (const UF of ZF.c) document.addEventListener(UF, HF, {
+       for (const aI of KI.e) document.addEventListener(aI, GI, {
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/130.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/130.js#L250)

```diff
-     QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
+     pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   38974: (FF, LF, yF) => {
+   38887: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L9-L10)

```diff
-     var EF = yF(5995),
-       VF = yF(7838);
+     var AI = eI(5853),
+       XI = eI(7735);
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L47)

```diff
-               pF += yF - (null !== (EF = ZF.get(LF)) && void 0 !== EF ? EF : 0), ZF.set(LF, yF);
+               SI += eI - (null !== (AI = KI.get(LI)) && void 0 !== AI ? AI : 0), KI.set(LI, eI);
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L60)

```diff
-     }(0, EF.g)(AF);
+     }(0, AI.h)(TI);
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L77)

```diff
-   39009: (FF, LF, yF) => {
+   38930: (II, LI, eI) => {
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L82)

```diff
-       if (!LF.ok) throw new Error(`Fetching ${FF} failed: HTTP ${LF.status}`);
+       if (!LI.ok) throw new Error(`Fetching ${II} failed: HTTP ${LI.status}`);
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L87)

```diff
-       b: () => EF
+       d: () => AI
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L90)

```diff
-   7838: (FF, LF, yF) => {
+   7735: (II, LI, eI) => {
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L101-L103` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L101-L103) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L101-L103)

```diff
-     var EF, VF = yF(7840),
-       UF = yF(1084),
-       ZF = yF(7188);
+     var AI, XI = eI(7740),
+       aI = eI(1119),
+       KI = eI(7046);
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L109)

```diff
-       if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
+       if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L121)

```diff
-       VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
+       XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L165)

```diff
-     }, (0, ZF.j)() && (pF._unlockAudio = () => {
+     }, (0, KI.m)() && (SI._unlockAudio = () => {
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L198)

```diff
-       for (const UF of ZF.c) document.addEventListener(UF, HF, {
+       for (const aI of KI.e) document.addEventListener(aI, GI, {
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L263)

```diff
-     QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
+     pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L267) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L267)

```diff
-   38987: (FF, LF, yF) => {
+   38901: (II, LI, eI) => {
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L274)

```diff
-         hL: ZF = () => !1
+         VL: KI = () => !1
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L288)

```diff
-       d: () => EF
+       b: () => AI
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L291-L294` → after: `L291-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L291-L293) · [Before (L291-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L291-L294)

```diff
-   38998: (FF, LF, yF) => {
-     yF.d(LF, {
-       b: () => pF,
-       f: () => ZF,
+   38916: (II, LI, eI) => {
+     eI.d(LI, {
+       d: () => SI,
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L296` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L295-L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L296)

```diff
-       i: () => VF
+       l: () => aI,
+       n: () => XI
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L349)

```diff
-   38979: (FF, LF, yF) => {
+   38895: (II, LI, eI) => {
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L355)

```diff
-   38995: (FF, LF, yF) => {
+   38909: (II, LI, eI) => {
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L359-L365` → after: `L359-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L359-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L359-L365) · [Before (L359-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L359-L365)

```diff
-       h: () => JF
-     });
-     var EF = yF(15),
-       VF = yF(1209),
-       UF = yF(38998),
-       ZF = yF(22),
-       pF = yF(894);
+       k: () => vI
+     });
+     var AI = eI(26),
+       XI = eI(1228),
+       aI = eI(38916),
+       KI = eI(29),
+       SI = eI(915);
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L369)

```diff
-           (0, VF.c)(LF(), (() => {
+           (0, XI.d)(LI(), (() => {
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L373) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L373)

```diff
-         UF = ZF.j.subscribe("appManagerUpdated|gameState", (LF => {
+         aI = KI.i.subscribe("appManagerUpdated|gameState", (LI => {
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L383)

```diff
-             return (0, VF.d)(yF) || "inGame" === yF && !FF.settled
+             return (0, XI.h)(eI) || "inGame" === eI && !II.settled
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L398)

```diff
-           ZF.j.unsubscribe(UF)
+           KI.i.unsubscribe(aI)
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L402-L404` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L402-L404) · [Before (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L402-L404)

```diff
-     const HF = () => EF.b.get("gameState"),
-       NF = uF(UF.h, HF, pF.i),
-       rF = uF(UF.i, HF, pF.i),
+     const GI = () => AI.e.get("gameState"),
+       uI = fI(aI.l, GI, SI.f),
+       yI = fI(aI.n, GI, SI.f),
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L409)

```diff
-   39002: (FF, LF, yF) => {
+   38925: (II, LI, eI) => {
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L413-L416` → after: `L413-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L413-L416) · [Before (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L413-L416)

```diff
-     var EF = yF(13462),
-       VF = yF(39009),
-       UF = yF(7838),
-       ZF = yF(38987);
+     var AI = eI(13280),
+       XI = eI(38930),
+       aI = eI(7735),
+       KI = eI(38901);
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L421)

```diff
-           const yF = (VF = (0, EF.q)(LF).src, UF = FF.canPlay, VF.find((FF => {
+           const eI = (XI = (0, AI.u)(LI).src, aI = II.canPlay, XI.find((II => {
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L431)

```diff
-         const uF = (0, EF.g)(UF),
+         const fI = (0, AI.i)(aI),
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L433) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L433)

```diff
-         LF.has(uF) || (LF.add(uF), HF.push(...VF((0, EF.i)(uF).filter((FF => FF !== UF)))));
+         LI.has(fI) || (LI.add(fI), GI.push(...XI((0, AI.m)(fI).filter((II => II !== aI)))));
```

#### 33. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L437)

```diff
-         }))) && void 0 !== pF ? pF : [void 0, []];
+         }))) && void 0 !== SI ? SI : [void 0, []];
```

#### 34. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L440)

```diff
-           for (const FF of rF) LF.has(FF) || (LF.add(FF), HF.push(...VF((0, EF.i)(FF))))
+           for (const II of yI) LI.has(II) || (LI.add(II), GI.push(...XI((0, AI.m)(II))))
```

#### 35. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L442)

```diff
-         HF.length > 0 && (0, ZF.d)(HF, FF)
+         GI.length > 0 && (0, KI.b)(GI, II)
```

#### 36. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L445-L446` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L445-L446) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L445-L446)

```diff
-       ...yF(38995).e,
-       fetchFile: VF.b,
+       ...eI(38909).e,
+       fetchFile: XI.d,
```

#### 37. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L450-L457` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/131.js#L450-L457) · [Before (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/131.js#L450-L457)

```diff
-   39011: (FF, LF, yF) => {
-     yF.d(LF, {
-       c: () => QF,
-       g: () => bF,
-       h: () => eF
-     });
-     var EF = yF(1669),
-       VF = yF(7838);
+   38933: (II, LI, eI) => {
+     eI.d(LI, {
+       e: () => pI,
+       f: () => BI,
+       i: () => JI
+     });
+     var AI = eI(1615),
+       XI = eI(7735);
```
