# Changed — Bundle Modifications Report (Part 026 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `26 / 102` (**310** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 39. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1464-L1511` → after: `L432-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L432-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L432-L457) · [Before (L1464-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1464-L1511)

```diff
-     var QP = Uw(3040),
-       hP = Uw(7989),
-       EP = Uw(7994),
-       ZP = Uw(8003);
- 
-     function gP(ww) {
-       let {
-         schematicData: Pw,
-         setTexturePack: Uw,
-         initializeTexturePack: Dw,
-         publishFormEnabled: uw
-       } = ww;
-       const {
-         t: jw
-       } = (0, pw.F)(), [ow, Lw] = (0, Fw.useState)(null), [Kw, tw] = (0, Fw.useState)(null), [ew, hw] = (0, Fw.useState)(!1), Ew = (0, fw.b)(), Zw = uw && !ew, gw = Pw.customTexturePackKey;
- 
- ... (32 more removed lines; see GitHub link above)
+     async function xO(OO, DO) {
+       if (!gO && XO(OO)) {
+         gO = !0;
+         try {
+           if (!await (0, aO.c)() || !XO(OO)) return;
+           const TO = await (0, HO.b)(OO).catch((DO => {
+             var MO;
+             DO instanceof Error && DO.message === IO.e.matchNotKept.text && (zO.add(OO), (null === (MO = SO.c.values.matchReplay) || void 0 === MO ? void 0 : MO.key) === OO && SO.c.apply({
+               matchReplay: null
+             }));
+             throw DO
+           }));
+           if (!XO(OO)) return;
+           (0, LO.i)();
+           const {
+             pathname: uO,
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1513-L1526` → after: `L459-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L459-L465) · [Before (L1513-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1513-L1526)

```diff
-           }), Object.values(QP.o).map((ww => (0, aw.jsx)(EP.d, {
-             id: ww,
-             isSelected: ww === ow,
-             setSelected: Ww,
-             disabled: !Zw
-           }, ww)))]
-         }), ow === QP.o.CUSTOM && (0, aw.jsx)(ZP.d, {
-           folderName: Kw,
-           onTexturePackUpdated: Ww,
-           disabled: !Zw,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
-       })
+           } catch (MO) {
+             throw pO() && (0, QO.g)("/"), MO
+           }
+         } finally {
+           gO = !1
+         }
+       }
```

#### 41. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1532-L1641` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L470) · [Before (L1532-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1532-L1641)

```diff
-       let {
-         gameCategory: Uw,
-         setGameCategory: Fw,
-         disabled: Dw
-       } = ww;
-       const jw = null !== (Pw = (0, hw.tb)(Uw)) && void 0 !== Pw ? Pw : "other";
-       return (0, aw.jsxs)("div", {
-         className: "GameCategoryPicker",
-         children: [(0, aw.jsx)(gw.g, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: Dw,
-           children: (0, aw.jsx)(Ww.b, {
-             options: hw.hb.map((ww => ({
-               value: ww,
-               label: hw.db[ww]
- ... (94 more removed lines; see GitHub link above)
+       return (null === (DO = SO.c.values.matchReplay) || void 0 === DO ? void 0 : DO.key) === OO && pO() && !(0, uO.h)()
```

#### 42. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1644-L1693` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L473) · [Before (L1644-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1644-L1693)

```diff
-     function AP(ww) {
-       let {
-         editor: Pw
-       } = ww;
-       const {
-         t: Uw
-       } = (0, pw.F)(), {
-         schematicData: Fw,
-         formEnabled: Dw,
-         hasUnsavedChanges: jw,
-         publishSuspendedUntil: tw
-       } = Pw, ew = (0, kw.h)(), Qw = !0 === Fw.gamePublished ? tw : null, hw = Dw && jw && null === Qw;
-       return (0, aw.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== Qw && (0, aw.jsx)("div", {
-           className: "SchematicPageFooterNotice",
- ... (34 more removed lines; see GitHub link above)
+     function pO() {
```

#### 43. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1695-L1729` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L475-L478) · [Before (L1695-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1695-L1729)

```diff
-         t: Lw
-       } = (0, pw.F)();
- 
-       function Kw() {
-         null === Dw || void 0 === Dw || Dw()
-       }
-       const tw = (0, WP.e)(Pw, {
-         onNavigateAway: Kw,
-         inSourceWorld: jw,
-         presetGameCategory: ow
-       });
-       return (0, Fw.useEffect)((() => {
-         null === Uw || void 0 === Uw || Uw(tw.schematicData)
-       }), [tw.schematicData, Uw]), (0, aw.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
-         children: [(0, aw.jsxs)("div", {
- ... (19 more removed lines; see GitHub link above)
+         websocketUrl: OO,
+         replay: DO
+       } = TO.gameBridge.latest("connectedGame");
+       return null !== OO && !DO
```

#### 44. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1731-L1751` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L480-L481) · [Before (L1731-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1731-L1751)

```diff
- 
-     function dP(ww) {
-       let {
-         schematic: Pw,
-         onSchematicUpdate: Uw,
-         onClose: Fw,
-         inSourceWorld: uw,
-         presetGameCategory: jw
-       } = ww;
-       Dw.NotificationProvider.showCustomPopup({
-         body: ww => (0, aw.jsx)(lP, {
-           schematic: Pw,
-           onSchematicUpdate: Uw,
-           onClose: ww,
-           inSourceWorld: uw,
-           presetGameCategory: jw
- ... (5 more removed lines; see GitHub link above)
+     async function wO(OO) {
+       (0, uO.j)(!0), await (0, kO.e)(OO.bytes, OO.source), TO.gameBridge.send("setReplayPlaying", !0)
```

#### 45. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1754` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L484) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1754)

```diff
-   7943: (ww, Pw, Uw) => {
+   7848: (OO, DO, MO) => {
```

#### 46. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1756` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L486) · [Before (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1756)

```diff
-       d: () => Zw
+       e: () => gO
```

#### 47. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1758-L1760` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L488) · [Before (L1758-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1758-L1760)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(97),
-       uw = Uw(1390),
+     var TO = MO(1348),
```

#### 48. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1762-L1765` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L490) · [Before (L1762-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1762-L1765)

```diff
-       pw = Uw(1527),
-       ow = Uw(1853),
-       Lw = Uw(1943),
-       Kw = Uw(1825),
+       HO = MO(1844),
```

#### 49. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1767-L1770` → after: `L492-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L492-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L492-L496) · [Before (L1767-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1767-L1770)

```diff
-       ew = Uw(7946),
-       Qw = Uw(1817),
-       hw = Uw(7954),
-       Ew = Uw(1428);
+       uO = MO(5102),
+       kO = MO(761),
+       aO = MO(5038),
+       QO = MO(6510),
+       LO = MO(1386);
```

#### 50. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1774-L1776` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L500) · [Before (L1774-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1774-L1776)

```diff
-         editor: Pw,
-         className: Uw,
-         publishRefusal: uw = null
+         game: DO
```

#### 51. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1778-L1787` → after: `L502-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L502-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L502-L505) · [Before (L1778-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1778-L1787)

```diff
-       const {
-         t: Zw
-       } = (0, pw.F)(), {
-         schematicData: gw,
-         formEnabled: Ww,
-         publishFormEnabled: nw,
-         publishSuspendedUntil: sw
-       } = Pw, aw = !Ww || !nw, Aw = (0, hw.h)(), [lw, dw] = (0, Fw.useState)(!1), Hw = () => {
-         dw(!1)
-       };
+       const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         TO = (0, aO.f)(DO, MO),
+         gO = (0, uO.h)(TO),
+         zO = void 0 !== gO.blurhash;
```

#### 52. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1789-L1799` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L507-L512) · [Before (L1789-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1789-L1799)

```diff
-         className: jw()("PublishButtonContainer", Uw),
-         children: [Pw.canEditSourceWorld && (0, Ew.jsxs)(Lw.g, {
-           onClick: Pw.editSourceWorld,
-           disabled: !Ww,
-           children: [(0, Ew.jsx)(ow.b, {
-             name: "edit"
-           }), " ", Zw("worldBuilder:editSourceWorld")]
-         }), !gw.gamePublished && (0, Ew.jsx)(Kw.f, {
-           tooltipInner: (0, Ew.jsx)("div", {
-             className: "PublishButtonTooltip",
-             children: null !== uw && void 0 !== uw ? uw : Zw("worldBuilder:publishAsGameDescription")
+         className: "SchematicImageContainer",
+         children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
+           loaderType: "Secondary"
+         }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
+           className: SO()("SchematicImage", QO.i, {
+             SchematicImageFadeIn: gO.fadeIn && !zO
```

#### 53. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1801-L1811` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L514-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L514-L516) · [Before (L1801-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1801-L1811)

```diff
-           children: (0, Ew.jsxs)(Lw.n, {
-             onClick: () => {
-               if (!0 !== gw.isStarterAutoExport) return Pw.saveSchematic(!0);
-               dw(!0)
-             },
-             disabled: aw || null !== uw || null !== sw,
-             children: [(0, Ew.jsx)(ow.b, {
-               name: "rocket-launch"
-             }), " ", Zw("worldBuilder:publishAsGame"), " ", (0, Ew.jsx)(ow.b, {
-               name: "info-circle"
-             })]
+           style: (0, QO.e)(gO),
+           children: (0, LO.jsx)(QO.d, {
+             image: gO
```

#### 54. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1813-L1850` → after: `L518-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L518-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L518-L521) · [Before (L1813-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1813-L1850)

```diff
-         }), !0 === gw.gamePublished && (0, Ew.jsxs)(Ew.Fragment, {
-           children: [(0, Ew.jsx)(Kw.f, {
-             tooltipInner: (0, Ew.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: Zw("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, Ew.jsxs)(Lw.P, {
-               onClick: Pw.unpublishSchematic,
-               disabled: aw,
-               children: [(0, Ew.jsx)(ow.b, {
-                 name: "rocket-launch"
-               }), " ", Zw("worldBuilder:unpublishAsGame"), " ", (0, Ew.jsx)(ow.b, {
-                 name: "info-circle"
-               })]
-             })
-           }), (0, Ew.jsxs)(Lw.g, {
- ... (22 more removed lines; see GitHub link above)
+         }), gO.failed && (0, LO.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, LO.jsx)(HO.b, {
+             name: "face-dizzy"
```

#### 55. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1852` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L523) · [Before (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1852)

```diff
-         }), document.body)]
+         })]
```

#### 56. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1856` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L527) · [Before (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1856)

```diff
-   7989: (ww, Pw, Uw) => {
+   38945: (OO, DO, MO) => {
```

#### 57. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1858-L1859` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L529) · [Before (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1858-L1859)

```diff
-       c: () => jw,
-       e: () => uw
+       b: () => HO
```

#### 58. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1861-L1879` → after: `L531-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L531-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L531-L543) · [Before (L1861-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1861-L1879)

```diff
-     var Fw = Uw(1538),
-       Dw = Uw(1998);
-     async function uw(ww, Pw) {
-       try {
-         return await Dw.e.getGame(ww, Pw, !0)
-       } catch (Uw) {
-         if ((0, Dw.i)(Uw)) throw Uw;
-         return console.error("Failed to get game, asking again", Uw), await Dw.e.getGame(ww, Pw, !0)
-       }
-     }
-     async function jw(ww) {
-       const Pw = await fetch(`${Fw.clientSideServerUrls.s3Url}/${ww}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (3 more removed lines; see GitHub link above)
+     var TO = MO(6977),
+       SO = MO(6963);
+ 
+     function HO(OO) {
+       let {
+         children: DO,
+         showing: MO,
+         globallyUniqueKey: HO,
+         alwaysMountChildren: IO = !1,
+         doGameplayStartStopOnShow: uO = !0,
+         keepsMovement: kO = !1
+       } = OO;
+       return (0, SO.e)(!0, MO, HO, kO), (0, TO.d)(uO, MO), MO || IO ? DO : null
```

#### 59. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1882` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L546) · [Before (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1882)

```diff
-   7954: (ww, Pw, Uw) => {
+   12892: (OO, DO, MO) => {
```

#### 60. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1886` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L551) · [Before (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1886)

```diff
-       h: () => Lw
+       i: () => gO
```

#### 61. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1888-L1891` → after: `L553-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L553-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L553-L563) · [Before (L1888-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1888-L1891)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1998),
-       uw = Uw(1527),
-       jw = Uw(1455);
+     const TO = {
+       reason: "matchNotKept"
+     };
+     const SO = "replays/m/",
+       HO = "A-Za-z0-9_",
+       IO = new RegExp(`^${SO.replace(/\//g,"\\/")}\\d{8}\\/[${HO}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var uO = MO(662),
+       kO = MO(1989),
+       aO = MO(102),
+       QO = MO(1415),
+       LO = MO(12899);
```

#### 62. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1894-L1932` → after: `L566-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L566-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L566-L569) · [Before (L1894-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1894-L1932)

```diff
-       let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: Pw
-       } = (0, jw.b)(), [Uw, uw] = (0, Fw.useState)((() => ({
-         loading: ww && Pw.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, Fw.useEffect)((() => {
-           if (!ww || !Pw.isLoggedIn()) return void uw({
-             loading: !1,
-             eligibility: null
-           });
-           let Uw = !1;
-           return Dw.e.getCreatorEligibility(Pw).then((ww => {
-             Uw || uw({
-               loading: !1,
- ... (23 more removed lines; see GitHub link above)
+       const OO = aO.currentUrl.getSearchParam(aO.MATCH_REPLAY_PARAM);
+       return null === OO ? null : (aO.currentUrl.removeSearchParam(aO.MATCH_REPLAY_PARAM), function(OO) {
+         return "string" === typeof OO && IO.test(OO)
+       }(OO) ? OO : null)
```

#### 63. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1936-L1945` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L573) · [Before (L1936-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1936-L1945)

```diff
-       const {
-         t: ww,
-         selectedLanguage: Pw
-       } = (0, uw.F)();
-       return (Uw, Fw) => ww(Uw, {
-         date: (0, uw.g)(Pw.code, Uw, Fw, {
-           dateStyle: "medium",
-           timeStyle: "short"
-         })
-       })
+       return aO.currentUrl.getSearchParam(aO.MATCH_REPLAY_PARAM)
```

#### 64. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1948-L1960` → after: `L576-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L576-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L576-L594) · [Before (L1948-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1948-L1960)

```diff
-     function Lw() {
-       const {
-         t: ww,
-         selectedLanguage: Pw
-       } = (0, uw.F)();
-       return Uw => {
-         const Fw = "worldBuilder:publishSuspended";
-         return ww(Fw, {
-           date: (0, uw.g)(Pw.code, Fw, Uw, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
+     function EO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO();
+       if (null === DO) return OO;
+       const MO = new URL(OO, window.location.origin);
+       return MO.searchParams.set(aO.MATCH_REPLAY_PARAM, DO), MO.pathname + MO.search + MO.hash
+     }
+     async function PO(OO) {
+       (0, LO.l)(LO.e.matchDownloading);
+       try {
+         return {
+           bytes: await kO.d.getMatchReplay(await QO.userContextManager.getCurrentUserContext(), OO),
+           source: {
+             fileName: OO.slice(OO.lastIndexOf("/") + 1)
+           }
+         }
+       } catch (MO) {
+ ... (3 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1965` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L602) · [Before (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1965)

```diff
-   8020: (ww, Pw, Uw) => {
+   12731: (OO, DO, MO) => {
```

#### 66. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1967` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L604) · [Before (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1967)

```diff
-       e: () => nw
+       b: () => kO
```

#### 67. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1969-L2007` → after: `L606-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L606-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L606-L618) · [Before (L1969-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L1969-L2007)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(148),
-       uw = Uw(810),
-       jw = Uw(776),
-       pw = Uw(4032),
-       ow = Uw(2050),
-       Lw = Uw(18),
-       Kw = Uw(2629),
-       tw = Uw(1998),
-       ew = Uw(3096),
-       Qw = Uw(1813),
-       hw = Uw(2191),
-       Ew = Uw(1455),
-       Zw = Uw(2014),
-       gw = Uw(7954);
- 
- ... (23 more removed lines; see GitHub link above)
+     var TO = MO(13),
+       SO = MO(2969),
+       HO = MO(1804),
+       IO = MO(1856),
+       uO = MO(6666);
+     const kO = async () => {
+       if ((0, IO.m)()) {
+         if (!0 !== await HO.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+             tone: "destructive"
+           }).getResult() || "inGame" !== TO.e.get("gameState")) return
```

#### 68. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2012-L2038` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L633-L634) · [Before (L2012-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L2012-L2038)

```diff
-       var Pw, Uw;
-       let {
-         onNavigateAway: nw,
-         inSourceWorld: sw = !1,
-         canManage: aw = !0,
-         presetGameCategory: Aw = null
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: lw
-       } = (0, Ew.b)(), dw = (0, Zw.useNavigatePreserveSearch)(), [Hw, qw] = (0, Fw.useState)({
-         ...ww,
-         gameCategory: null !== Aw && void 0 !== Aw ? Aw : ww.gameCategory
-       }), [Mw, mw] = (0, Fw.useState)("Enter"), [fw, Bw] = (0, Fw.useState)(void 0), [zw, Yw] = (0, Fw.useState)(!1), Sw = (0, Fw.useRef)(Ww(ww, ww.gamePublished)), iw = (0, Fw.useRef)(void 0), kw = "Enter" === Mw, xw = null !== (Pw = null === (Uw = (0, gw.c)(aw).eligibility) ||  … [truncated]
- 
-       function Cw(ww, Pw) {
-         qw((Uw => ({
- ... (11 more removed lines; see GitHub link above)
+       TO = OO
+     }
```

#### 69. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2040-L2110` → after: `L636-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L636-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L636-L658) · [Before (L2040-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L2040-L2110)

```diff
-       function Ow(ww, Pw) {
-         mw("Loading");
-         const Uw = Ww(Hw, ww),
-           Fw = fw !== iw.current ? fw : void 0;
-         tw.e.updateSchematic(lw, Uw, Fw, Pw).then((Pw => {
-           let {
-             customTexturePackKey: Fw
-           } = Pw;
-           mw("Success"), Cw("customTexturePackKey", Fw), Sw.current = Uw, iw.current = void 0, Bw(void 0), !ww || Hw.gamePublished || nw || hw.d.showGamePublished(Hw.name, Rw()), setTimeout((() => {
-             Cw("gamePublished", ww), mw("Enter")
-           }), 1e3)
-         })).catch((ww => {
-           if (ww instanceof jw.d && ww.errorMessageForUser === pw.F && void 0 === Pw) return mw("Enter"), void Yw(!0);
-           var Uw;
-           (console.error("Failed to save schematic:", ww), mw("Error"), ww instanceof jw.d && ww.errorMessageForUser) && Qw.NotificationProvider.showAlertPopup({
-             title: "worldBuilder:changesNotSaved",
- ... (55 more removed lines; see GitHub link above)
+     function HO() {
+       return TO
+     }
+     let IO = !1;
+     async function uO(OO, DO) {
+       if (!IO) {
+         IO = !0;
+         try {
+           const [{
+             reloadBloxd: TO
+           }, {
+             NotificationProvider: SO
+           }] = await Promise.all([Promise.resolve().then((() => MO(2341))), Promise.resolve().then((() => MO(1804)))]);
+           if (!OO || !0 === await SO.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+ ... (7 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2115` → after: `L664-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L664-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/152.js#L664-L681) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/152.js#L2115)

```diff
-   7935: () => {}
+   39190: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => HO,
+       e: () => IO
+     });
+     var TO = MO(2601),
+       SO = MO(1804);
+     async function HO(OO) {
+       return !0 === await SO.NotificationProvider.showPromptPopup({
+         title: OO,
+         confirmText: "general:yes",
+         cancelText: "general:no"
+       }).getResult()
+     }
+     async function IO(OO) {
+       return null === TO.gameBridge.latest("connectedGame").websocketUrl || HO(OO)
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L4)

```diff
-   7931: (ww, Pw, Uw) => {
+   42376: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L8` → after: `L18721-L18828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18721-L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18721-L18828) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L8)

```diff
-       i: () => Qw
+       i: () => gO,
+       k: () => IO
+     });
+     var TO = MO(390),
+       SO = MO(7195);
+     const HO = 4;
+ 
+     function IO(OO) {
+       return Math.min(OO.winners.length, HO)
+     }
+ 
+     function uO(OO, DO) {
+       var MO;
+       const SO = new Set(OO.winnerIndices),
+         HO = new Set(OO.svpIndices),
+         IO = OO.players.map(((MO, IO) => {
+ ... (92 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L10-L12` → after: `L18830-L18841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18830-L18841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18830-L18841) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L10-L12)

```diff
-     var Fw = Uw(1597),
-       Dw = (Uw(7935), Uw(1527)),
-       uw = Uw(1390),
+     var TO = MO(3944),
+       SO = MO(1926),
+       HO = MO(63),
+       IO = MO(9426),
+       uO = MO(3913),
+       kO = MO(1609),
+       aO = MO(2601),
+       QO = MO(2558),
+       LO = MO(1940),
+       gO = MO(1489),
+       zO = MO(42365),
+       EO = MO(1348),
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L14-L17` → after: `L18843-L18847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18843-L18847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18843-L18847) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L14-L17)

```diff
-       pw = Uw(1825),
-       ow = (Uw(76), Uw(6783)),
-       Lw = Uw(1853),
-       Kw = Uw(1428);
+       xO = MO(1770),
+       XO = MO(1844),
+       pO = MO(1579),
+       wO = MO(1386);
+     const CO = "SleepingOverlay";
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19-L27` → after: `L18849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18849) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L19-L27)

```diff
-     function tw(ww) {
-       let {
-         children: Pw,
-         label: Uw,
-         className: uw,
-         circleInfoText: ow,
-         disabled: tw,
-         onLabelClick: ew
-       } = ww;
+     function ZO() {
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L30-L54` → after: `L18852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18852) · [Before (L30-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L30-L54)

```diff
-       } = (0, Dw.F)(), hw = (0, Kw.jsxs)(Fw.d, {
-         level: 2,
-         surface: "panel",
-         className: jw()("Label", {
-           ClickableLabel: void 0 !== ew
-         }),
-         onClick: ew,
-         children: [Qw(Uw), ow && (0, Kw.jsx)(Lw.b, {
-           name: "circle-info"
-         })]
-       });
-       return (0, Kw.jsxs)("div", {
-         className: jw()("LabeledInput", {
-           [uw]: uw,
-           DisabledLabelInput: tw
-         }),
- ... (9 more removed lines; see GitHub link above)
+       } = (0, gO.E)(), [DO, MO] = (0, HO.useState)(!1), [EO, ZO] = (0, HO.useState)(null), [UO, sO] = (0, HO.useState)(1), [AO, RO] = (0, HO.useState)(!1), [jO, eO] = (0, HO.useState)(!1), yO = (0, HO.useRef)(0), iO = (0, HO.useRef)(!1), YO = (0, HO.useRef)(!1), WO = (0, HO.useRe … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L56-L75` → after: `L18854-L18885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18854-L18885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18854-L18885) · [Before (L56-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L56-L75)

```diff
-     function ew(ww) {
-       let {
-         checked: Pw,
-         setChecked: Uw,
-         disabled: Dw = !1,
-         ariaLabel: uw
-       } = ww;
-       return (0, Kw.jsx)(Fw.d, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": Dw || void 0,
-         onClick: ww => {
-           Dw || Uw(!Pw)
-         },
- ... (4 more removed lines; see GitHub link above)
+       function NO() {
+         const OO = null !== EO && void 0 !== EO ? EO : "Rested Speed";
+         aO.gameBridge.send("wakeUp", jO ? OO : null), fO.current = null, MO(!1), ZO(null), sO(1), RO(!1), eO(!1)
+       }
+ 
+       function lO() {
+         return !AO && (NO(), !0)
+       }
+       return (0, SO.f)("PlayerPhysicsTypeUpdate", (OO => {
+         OO !== fO.current && (fO.current = OO, OO === IO.q.SLEEPING ? (YO.current || (yO.current = aO.gameBridge.lookup("cameraZoom", null), YO.current = !0), iO.current = !0, aO.gameBridge.send("setCameraZoom", 3), MO(!0), sO(function() {
+           for (const OO of aO.gameBridge.lookup("blocksStandingOn", null)) {
+             if (zO.c.leafBeds.includes(OO)) return console.log(`Found leaf bed: ${OO}`), 1;
+             if (zO.c.woolBeds.includes(OO)) return console.log(`Found woold bed: ${OO}`), 2;
+             if (zO.c.strongBeds.includes(OO)) return console.log(`Found strong bed ${OO}`), 3
+           }
+           return 1
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L77-L78` → after: `L18887-L18958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18887-L18958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18887-L18958) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L77-L78)

```diff
-           disabled: Dw,
-           ariaLabel: uw
+           children: (0, wO.jsxs)("div", {
+             className: "SleepingOverlayBody",
+             children: [(0, wO.jsx)("div", {
+               className: "SleepingOverlayPerkList",
+               children: uO.h.map((DO => (0, wO.jsxs)(KO, {
+                 restedEffect: DO,
+                 ha: EO,
+                 setChosenRestedEffect: ZO,
+                 children: [(0, wO.jsxs)("div", {
+                   className: "SleepingOverlayPerkTitle",
+                   children: [(0, wO.jsx)(QO.d, {
+                     text: [{
+                       icon: DO
+                     }]
+                   }), uO.g[DO].shortName]
+                 }), (0, wO.jsx)("div", {
+ ... (56 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L82-L83` → after: `L18962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18962) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L82-L83)

```diff
- 
-     function Qw(ww) {
+     const KO = (0, HO.memo)((function(OO) {
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L85-L87` → after: `L18964-L18967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18964-L18967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18964-L18967) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L85-L87)

```diff
-         checked: Pw,
-         setChecked: Uw,
-         disabled: Fw
+         children: DO,
+         restedEffect: MO,
+         ha: TO,
+         setChosenRestedEffect: SO
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L89-L94` → after: `L18969-L18971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18969-L18971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18969-L18971) · [Before (L89-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L89-L94)

```diff
-       return (0, Kw.jsx)("div", {
-         className: jw()("SwitchContainer", {
-           SwitchContainerDisabled: Fw
-         }),
-         onClick: () => {
-           Fw || Uw(!Pw)
+       return MO === TO ? (0, wO.jsx)(LO.m, {
+         onClick: OO => {
+           OO.stopPropagation()
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L96-L102` → after: `L18973-L18978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18973-L18978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18973-L18978) · [Before (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L96-L102)

```diff
-         children: (0, Kw.jsx)(ow.b, {
-           checked: Pw,
-           onChange: ww => {
-             Uw(ww.target.checked)
-           },
-           disabled: !!Fw
-         })
+         children: DO
+       }) : (0, wO.jsx)(LO.i, {
+         onClick: OO => {
+           SO(MO), OO.stopPropagation()
+         },
+         children: DO
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L104` → after: `L18980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18980) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L104)

```diff
-     }
+     }))
```

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L106-L108` → after: `L18982-L18984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18982-L18984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18982-L18984) · [Before (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L106-L108)

```diff
-   42365: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       default: () => WP
+   7851: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => uO
```

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L110-L119` → after: `L18986-L18987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18986-L18987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18986-L18987) · [Before (L110-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L110-L119)

```diff
-     Uw(42367);
-     var Fw = Uw(2122),
-       Dw = Uw(1527),
-       uw = Uw(7301),
-       jw = Uw(6053),
-       pw = Uw(2014),
-       ow = Uw(38852),
-       Lw = Uw(1597),
-       Kw = (Uw(5039), Uw(76)),
-       tw = Uw(1390),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 16. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L121-L134` → after: `L18989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18989) · [Before (L121-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L121-L134)

```diff
-       Qw = Uw(7931),
-       hw = Uw(5053),
-       Ew = Uw(5064),
-       Zw = Uw(1943),
-       gw = Uw(38411),
-       Ww = Uw(38441),
-       nw = Uw(97),
-       sw = Uw(5241),
-       aw = Uw(2289),
-       Aw = Uw(39018),
-       lw = Uw(1428);
-     const dw = 40,
-       Hw = 200,
-       qw = "GiftCardPrinting";
+       IO = MO(1386);
```

#### 17. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L138-L141` → after: `L18993-L18997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18993-L18997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18993-L18997) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L138-L141)

```diff
-         card: Pw,
-         to: Uw,
-         from: Fw,
-         message: uw
+         columns: DO,
+         rows: MO,
+         getRowKey: SO,
+         renderRow: uO,
+         className: kO
```

#### 18. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L143-L165` → after: `L18999-L19005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18999-L19005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L18999-L19005) · [Before (L143-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L143-L165)

```diff
-       const {
-         t: jw
-       } = (0, Dw.F)();
-       return (0, lw.jsxs)("div", {
-         className: "GiftCardPrintCard",
-         children: [(0, lw.jsx)("div", {
-           className: "GiftCardPrintCardBrand",
-           children: "bloxd.io"
-         }), "" !== Uw && (0, lw.jsx)("div", {
-           children: jw("giftCard:printCardTo", {
-             name: Uw
-           })
-         }), (0, lw.jsx)("div", {
-           className: "GiftCardPrintCardGems",
-           children: jw("giftCard:codeGems", {
-             gems: Pw.gems.toLocaleString()
- ... (7 more removed lines; see GitHub link above)
+       return (0, IO.jsxs)("table", {
+         className: HO()("Table", kO),
+         children: [(0, IO.jsx)("thead", {
+           children: (0, IO.jsx)("tr", {
+             children: DO.map((OO => (0, IO.jsx)("th", {
+               children: OO.header
+             }, OO.key)))
```

#### 19. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L167-L172` → after: `L19007-L19010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19007-L19010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19007-L19010) · [Before (L167-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L167-L172)

```diff
-         }), (0, lw.jsx)("div", {
-           className: "GiftCardPrintCardCode",
-           children: (0, gw.g)(Pw.code)
-         }), (0, lw.jsx)("div", {
-           className: "GiftCardPrintCardRedeem",
-           children: jw("giftCard:printCardRedeem")
+         }), (0, IO.jsx)("tbody", {
+           children: MO.map(((OO, DO) => (0, IO.jsx)(TO.Fragment, {
+             children: uO(OO, DO)
+           }, SO(OO))))
```

#### 20. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L180` → after: `L19044-L19047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19044-L19047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19044-L19047) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L180)

```diff
-         cards: Uw
+         label: DO,
+         icon: MO,
+         placeholder: SO,
+         onSubmit: LO
```

#### 21. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L182-L192` → after: `L19049-L19067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19049-L19067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19049-L19067) · [Before (L182-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L182-L192)

```diff
-       const {
-         t: Fw
-       } = (0, Dw.F)(), [uw, jw] = (0, Kw.useState)(Uw[0].code), [pw, ow] = (0, Kw.useState)(""), [Lw, tw] = (0, Kw.useState)(""), [ew, Qw] = (0, Kw.useState)(""), hw = null !== (Pw = Uw.find((ww => ww.code === uw))) && void 0 !== Pw ? Pw : Uw[0];
-       (0, Aw.d)(qw, !0);
-       const Ew = ww => `${Fw("giftCard:codeGems",{gems:ww.gems.toLocaleString()})} \xb7 ${(0,gw.g)(ww.code)}`,
-         Ww = {
-           card: hw,
-           to: pw,
-           from: Lw,
-           message: ew
-         };
+       const gO = (0, TO.useRef)(null),
+         [zO, EO] = (0, TO.useState)(""),
+         [PO, xO] = (0, TO.useState)("Enter"),
+         [XO, pO] = (0, TO.useState)(null);
+       (0, TO.useEffect)((() => {
+         if ("Success" !== PO && "Error" !== PO) return;
+         const OO = setTimeout((() => {
+           "Success" === PO && gO.current && (gO.current.value = "", EO("")), xO("Enter")
+         }), "Success" === PO ? 1e3 : 4e3);
+         return () => {
+           clearTimeout(OO)
+         }
+       }), [PO]);
+       const wO = () => {
+         const OO = zO.trim();
+         "" !== OO && "Enter" === PO && (xO("Loading"), LO(OO).then((OO => {
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L194-L196` → after: `L19069-L19077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19069-L19077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19069-L19077) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L194-L196)

```diff
-         className: "GiftCardPrint",
-         children: [(0, lw.jsx)("h2", {
-           children: Fw("giftCard:printTitle")
+         className: "PlayerNameField",
+         onKeyDown: OO => {
+           OO.target === gO.current && "Escape" !== OO.key && OO.stopPropagation()
+         },
+         children: [(0, QO.jsxs)("div", {
+           className: HO()("AddFriendBodyOverlay", `AddFriendBodyOverlay${PO}`),
+           children: ["Loading" === PO && (0, QO.jsx)(kO.c, {}), "Success" === PO && (0, QO.jsx)(aO.b, {
+             name: "check"
+           }), "Error" === PO && XO]
```

#### 23. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L198-L225` → after: `L19079-L19097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19079-L19097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19079-L19097) · [Before (L198-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L198-L225)

```diff
-           className: "GiftCardPrintFields",
-           children: [Uw.length > 1 && (0, lw.jsx)(sw.b, {
-             options: Uw.map((ww => ({
-               value: ww.code,
-               label: Ew(ww)
-             }))),
-             value: hw.code,
-             onChange: ww => {
-               jw(ww.value)
-             },
-             keyboard: !0,
-             ariaLabel: `${Fw("giftCard:printPick")}: ${Ew(hw)}`
-           }), (0, lw.jsx)(aw.e, {
-             placeholderText: Fw("giftCard:printTo"),
-             ariaLabel: Fw("giftCard:printTo"),
-             maxLength: dw,
- ... (12 more removed lines; see GitHub link above)
+           className: "PlayerSearch",
+           children: [(0, QO.jsx)(IO.b, {
+             className: "PlayerSearchInput",
+             domRef: gO,
+             maxLength: 32,
+             placeholderText: SO,
+             ariaLabel: SO,
+             stopPropagation: !1,
+             onValueChange: OO => {
+               EO(OO)
+             },
+             onEnter: wO
+           }), (0, QO.jsxs)(uO.f, {
+             className: "PlayerSearchInputButton SmallTextLight",
+             disabled: "Enter" !== PO || "" === zO.trim(),
+             onClick: wO,
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L242-L245` → after: `L19102-L19112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19102-L19112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19102-L19112) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L242-L245)

```diff
-     var fw = Uw(38409),
-       Bw = Uw(38402),
-       zw = Uw(1538),
-       Yw = Uw(1462);
+   },
+   42152: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => LO
+     });
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1489),
+       uO = MO(1844),
+       kO = MO(1386);
```

#### 25. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L247-L248` → after: `L19114-L19117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19114-L19117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19114-L19117) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L247-L248)

```diff
-         redeemed: "giftCard:statusRedeemed",
-         voided: "giftCard:statusVoided"
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
```

#### 26. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L250-L259` → after: `L19119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19119) · [Before (L250-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L250-L259)

```diff
-       iw = [3e3, 6e3, 12e3, 24e3];
- 
-     function kw(ww, Pw) {
-       const Uw = Pw.filter((Pw => void 0 !== Pw.intentId && ww.includes(Pw.intentId))),
-         Fw = new Set(Uw.map((ww => ww.intentId)));
-       return {
-         bought: Uw,
-         unlisted: ww.filter((ww => !Fw.has(ww)))
-       }
-     }
+       QO = ["unlisted", "public", "whitelist", "private"];
```

#### 27. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L263` → after: `L19123-L19124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19123-L19124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19123-L19124) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L263)

```diff
-         card: Pw
+         visibility: DO,
+         onPick: MO
```

#### 28. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L267-L285` → after: `L19128-L19171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19128-L19171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19128-L19171) · [Before (L267-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L267-L285)

```diff
-       } = (0, Dw.F)(), Fw = Pw.gems.toLocaleString();
-       return (0, lw.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, lw.jsx)("span", {
-           className: "SmallTextBold",
-           children: Uw("giftCard:codeGems", {
-             gems: Fw
-           })
-         }), "active" === Pw.status ? (0, lw.jsx)(Ww.b, {
-           text: (0, gw.g)(Pw.code)
-         }) : (0, lw.jsx)("span", {
-           className: "GiftCardCodeStatus",
-           children: Uw(Sw[Pw.status])
-         }), "active" === Pw.status && Pw.redeemableAt > Date.now() && (0, lw.jsx)("span", {
-           className: "GiftCardCodeWait",
-           children: Uw("giftCard:redeemableFrom", {
- ... (3 more removed lines; see GitHub link above)
+       } = (0, IO.E)(), LO = (0, TO.useRef)([]);
+       return (0, kO.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": SO("worldSocial:whoCanJoin"),
+         children: QO.map(((OO, TO) => {
+           const IO = OO === DO;
+           return (0, kO.jsxs)("button", {
+             ref: OO => {
+               LO.current[TO] = OO
+             },
+             type: "button",
+             className: HO()("WorldSocialTile", {
+               WorldSocialTileSelected: IO
+             }),
+             "aria-pressed": IO,
+ ... (28 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L291` → after: `L19186-L19188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19186-L19188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19186-L19188) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L291)

```diff
-         intentIds: Pw
+         fL: DO,
+         children: MO,
+         ...uO
```

#### 30. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L295-L347` → after: `L19192-L19204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19192-L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19192-L19204) · [Before (L295-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L295-L347)

```diff
-       } = (0, Dw.F)(), [Fw, uw] = (0, Kw.useState)(null), [jw, pw] = (0, Kw.useState)(!1), [ow, Lw] = (0, Kw.useState)(!0), [tw, ew] = (0, Kw.useState)(0), [Qw, hw] = (0, Kw.useState)(Pw);
-       Qw !== Pw && (hw(Pw), ew(0)), (0, Kw.useEffect)((() => {
-         let ww, Uw = !1;
-         Lw(!0);
-         const Fw = Pw => {
-           Lw(!1);
-           const Uw = iw[tw];
-           Pw || void 0 === Uw || (ww = setTimeout((() => {
-             ew(tw + 1)
-           }), Uw))
-         };
-         return async function() {
-           return (await (0, Yw.postJsonWithMetricsCookiesAndJsonResponse)(`${zw.clientSideServerUrls.indexUrl}${Bw.b}`, {}, {
-             retries: 1
-           })).cards
-         }().then((ww => {
- ... (37 more removed lines; see GitHub link above)
+       } = (0, TO.E)();
+       return (0, IO.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           DO.onChange(!DO.on)
+         },
+         children: (0, IO.jsx)(SO.i, {
+           ...uO,
+           opensProfileCard: !1,
+           children: (0, IO.jsxs)("div", {
+             className: "WhitelistTickRowActions",
+             onClick: OO => {
+               OO.stopPropagation()
```

#### 31. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L349-L408` → after: `L19206-L19221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19206-L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19206-L19221) · [Before (L349-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L349-L408)

```diff
-             children: Uw("giftCard:checkAgain")
-           })]
-         }), gw.length > 0 && (0, lw.jsx)("ul", {
-           className: "GiftCardCodeList",
-           children: gw.map((ww => (0, lw.jsx)(xw, {
-             card: ww
-           }, ww.code)))
-         }), sw.length > 0 && (0, lw.jsx)(mw, {
-           cards: sw
-         })]
-       })
-     }
-     var vw = Uw(38857),
-       Cw = Uw(2113),
-       yw = Uw(3256),
-       Rw = Uw(4746),
- ... (44 more removed lines; see GitHub link above)
+             children: [MO, (0, IO.jsx)("label", {
+               className: "WhitelistTickRowTick",
+               children: (0, IO.jsx)(HO.c, {
+                 checked: DO.on,
+                 disabled: !1,
+                 ariaLabel: kO("worldSocial:letJoin", {
+                   playerName: uO.playerSocialPreview.name
+                 }),
+                 onChange: OO => {
+                   DO.onChange(OO.target.checked)
+                 }
+               })
+             })]
+           })
+         })
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L410-L428` → after: `L19223-L19240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19223-L19240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19223-L19240) · [Before (L410-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L410-L428)

```diff
-     var bw = Uw(4733),
-       wP = Uw(472);
-     const PP = {
-       day: wP.f,
-       week: 7 * wP.f
-     };
-     wP.h;
- 
-     function UP(ww, Pw) {
-       const Uw = PP[ww];
-       return (Math.floor(Pw / Uw) + 1) * Uw
-     }
-     var FP = Uw(4828),
-       DP = Uw(4779),
-       uP = Uw(4850),
-       jP = Uw(25),
- ... (3 more removed lines; see GitHub link above)
+   },
+   42147: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => xO
+     });
+     var TO = MO(63),
+       SO = MO(1489),
+       HO = MO(2160),
+       IO = MO(96),
+       uO = MO(13),
+       kO = MO(1960),
+       aO = MO(5342),
+       QO = MO(6701),
+       LO = MO(38822),
+       gO = MO(1940),
+       zO = MO(1844),
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L431-L437` → after: `L19243-L19310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19243-L19310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19243-L19310) · [Before (L431-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L431-L437)

```diff
-       return {
-         kind: "info",
-         key: "giftCard:paymentUnconfirmed",
-         values: {
-           reference: ww
-         }
-       }
+       let {
+         worldCode: DO,
+         message: MO,
+         discordInvite: xO
+       } = OO;
+       const {
+         t: XO
+       } = (0, SO.E)(), {
+         isTouchScreen: pO
+       } = (0, uO.n)(["isTouchScreen"]), wO = IO.featureFlags.canUseInviteLinks, CO = (0, LO.i)(wO && null === MO), [ZO, KO] = (0, aO.k)(), UO = (0, TO.useRef)(null);
+       if (null !== MO) return (0, PO.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, PO.jsx)(zO.b, {
+           name: "lock"
+         }), (0, PO.jsx)("span", {
+           children: MO
+ ... (52 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L440-L461` → after: `L19328-L19329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19328-L19329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19328-L19329) · [Before (L440-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L440-L461)

```diff
-     function tP() {
-       const ww = (0, uP.c)(),
-         [Pw, Uw] = (0, Kw.useState)(null),
-         [Fw, Dw] = (0, Kw.useState)([]),
-         [uw, jw] = (0, Kw.useState)((() => LP)),
-         [pw] = (0, Kw.useState)((() => new FP.e(Ow.getBillingClient, Ow.addPurchaseRecordOrTimerListener))),
-         ow = (0, Kw.useRef)(new Set),
-         Lw = (0, Kw.useRef)(!1);
- 
-       function tw(ww) {
-         Dw((Pw => Pw.includes(ww) ? Pw : [...Pw, ww]))
-       }(0, Kw.useEffect)((() => {
-         Lw.current = !0;
-         const ww = pw.listen(),
-           Pw = ow.current;
-         return () => {
- ... (6 more removed lines; see GitHub link above)
+     function LO(OO, DO) {
+       var MO;
```

#### 35. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L463-L552` → after: `L19331-L19337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19331-L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19331-L19337) · [Before (L463-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L463-L552)

```diff
-         buyHeld: ww || ew,
-         notice: Pw,
-         boughtIntentIds: Fw,
-         waiverRefused: uw,
-         buy: async function(ww, Pw) {
-           Uw(null), jP.l.Kt("purchaseStarted", {
-             product: ww.productId
-           });
-           const Fw = await async function(ww, Pw, Uw, Fw) {
-             try {
-               const {
-                 intentId: Dw
-               } = await ww.purchasePackage(Pw, {
-                 hostInput: {
-                   source: "giftCardPage",
-                   ...Uw ? Bw.i : {}
- ... (74 more removed lines; see GitHub link above)
+         isError: !1,
+         name: OO,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== DO && void 0 !== DO ? DO : {},
+         nameColour: null !== (MO = null === DO || void 0 === DO ? void 0 : DO.nameColour) && void 0 !== MO ? MO : TO.c,
+         location: {
+           status: "offline"
```

#### 36. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L558-L565` → after: `L19343-L19352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19343-L19352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19343-L19352) · [Before (L558-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L558-L565)

```diff
-       const Pw = Math.max(1, ww);
-       return {
-         "--gift-card-columns": Pw,
-         "--gift-card-phone-columns": 4 === Pw ? 2 : Pw
-       }
-     }
- 
-     function QP() {
+       let {
+         player: DO,
+         isFriend: MO = !1,
+         status: TO,
+         showLocation: kO = void 0 === TO,
+         fL: LO,
+         onSendFriendRequest: gO,
+         actions: zO,
+         zIndex: EO
+       } = OO;
```

#### 37. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L568-L679` → after: `L19355-L19362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19355-L19362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19355-L19362) · [Before (L568-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L568-L679)

```diff
-       } = (0, Dw.F)(), {
-         onSale: Pw,
-         cards: Uw,
-         waiverRequired: Fw
-       } = function() {
-         var ww, Pw;
-         const [Uw, Fw] = (0, Kw.useState)(null), [Dw, uw] = (0, Kw.useState)(!0), [jw, pw] = (0, Kw.useState)(0);
-         (0, Kw.useEffect)((() => {
-           let ww, Pw = !1;
-           return Xw().then((ww => {
-             Pw || (Fw(ww), uw(!1))
-           }), (Uw => {
-             console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Uw), Pw || (uw(!1), ww = setTimeout((() => {
-               pw((ww => ww + 1))
-             }), Vw))
-           })), () => {
- ... (96 more removed lines; see GitHub link above)
+       } = (0, SO.E)();
+       let xO = TO;
+       null !== LO && void 0 !== LO && LO.on && (xO = (0, QO.jsxs)(QO.Fragment, {
+         children: [null !== TO && void 0 !== TO ? TO : (0, QO.jsx)(uO.d, {
+           socialPreview: DO
+         }), (0, QO.jsxs)("span", {
+           className: "WorldSocialCanJoin",
+           children: [" \xb7 ", PO("worldSocial:canJoin")]
```

#### 38. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L688` → after: `L19388-L19396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19388-L19396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19388-L19396) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L688)

```diff
-     function WP() {
+     function zO(OO) {
+       let {
+         row: DO,
+         fL: MO,
+         canInvite: TO,
+         invited: HO,
+         onInvite: IO,
+         zIndex: uO
+       } = OO;
```

#### 39. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L691-L779` → after: `L19399-L19412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19399-L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19399-L19412) · [Before (L691-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L691-L779)

```diff
-       } = (0, Dw.F)();
-       return (0, hP.q)() ? (0, lw.jsxs)(uw.c, {
-         children: [(0, lw.jsxs)("main", {
-           className: "GiftCardPageBody",
-           children: [(0, lw.jsxs)("header", {
-             className: "GiftCardPageHeader",
-             children: [(0, lw.jsx)("h1", {
-               className: "FullyFancyText",
-               children: ww("giftCard:heading")
-             }), (0, lw.jsx)("p", {
-               className: "SmallTextBold",
-               children: ww("giftCard:subline")
-             })]
-           }), (0, lw.jsx)(QP, {}), (0, lw.jsxs)("div", {
-             className: "GiftCardPageColumns",
-             children: [(0, lw.jsxs)("section", {
- ... (73 more removed lines; see GitHub link above)
+       } = (0, SO.E)(), LO = "online" === DO.place ? kO.f : kO.i;
+       return (0, QO.jsx)(gO, {
+         player: DO.friend,
+         isFriend: !0,
+         status: "here" === DO.place ? aO("worldSocial:inThisWorld") : void 0,
+         showLocation: !0,
+         fL: MO,
+         zIndex: uO,
+         actions: TO && (0, QO.jsx)(LO, {
+           className: "WorldSocialInvite SmallTextLight",
+           disabled: HO,
+           onClick: IO,
+           ariaLabel: `${aO("worldSocial:invite")} ${DO.friend.name}`,
+           children: aO(HO ? "worldSocial:invited" : "worldSocial:invite")
```

#### 40. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L784` → after: `L19417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19417) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L784)

```diff
-   38857: (ww, Pw, Uw) => {
+   42133: (OO, DO, MO) => {
```

#### 41. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L787` → after: `L19420-L19421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19420-L19421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19420-L19421) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L787)

```diff
-       e: () => Kw
+       g: () => IO,
+       k: () => aO
```

#### 42. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L789-L799` → after: `L19423-L19541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19423-L19541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19423-L19541) · [Before (L789-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L789-L799)

```diff
-     const Fw = Uw.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
-       Dw = Uw.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
-       uw = Uw.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
-       jw = Uw.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
-       pw = Uw.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
-       ow = new Map([
-         [2100, Fw],
-         [5250, uw],
-         [11e3, jw],
-         [22e3, pw]
-       ]);
+     var TO = MO(63),
+       SO = MO(3053),
+       HO = MO(2160);
+ 
+     function IO(OO) {
+       const DO = {
+         lobbyName: OO,
+         answer: null,
+         response: SO.e.getSocialSettings(OO)
+       };
+       return DO.response.then((OO => {
+         DO.answer = OO
+       })), DO
+     }
+     const uO = new Map;
+ 
+ ... (103 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L802` → after: `L19544-L19568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19544-L19568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19544-L19568) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L802)

```diff
-       return ow.get(ww)
+       if (null === OO) return !0;
+       const {
+         visibility: DO
+       } = OO;
+       return "public" === DO || "unlisted" === DO || "whitelist" === DO && OO.canManage
+     }
+ 
+     function kO(OO, DO, MO) {
+       if (MO) {
+         const MO = DO.filter((DO => !TO(OO.whitelist, DO)));
+         return {
+           ...OO,
+           whitelist: [...OO.whitelist, ...MO]
+         }
+       }
+       return {
+ ... (9 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L804` → after: `L19570-L19578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19570-L19578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19570-L19578) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L804)

```diff
-     const Kw = Dw
+     MO.d(DO, {
+       b: () => uO,
+       f: () => HO,
+       g: () => SO,
+       h: () => TO,
+       i: () => aO,
+       m: () => IO,
+       n: () => kO
+     })
```

#### 45. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L806` → after: `L19580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19580) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L806)

```diff
-   38409: (ww, Pw, Uw) => {
+   38667: (OO, DO, MO) => {
```

#### 46. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L810` → after: `L19586-L19587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19586-L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19586-L19587) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L810)

```diff
-       k: () => pw
+       i: () => LO,
+       j: () => IO
```

#### 47. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L812` → after: `L19589-L19591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19589-L19591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19589-L19591) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L812)

```diff
-     var Fw = Uw(38402);
+     var TO = MO(2341);
+     let SO = !1;
+     const HO = [];
```

#### 48. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L815-L818` → after: `L19594-L19597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19594-L19597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19594-L19597) · [Before (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L815-L818)

```diff
-       return new Date(ww).toLocaleString(void 0, {
-         dateStyle: "medium",
-         timeStyle: "short"
-       })
+       if (OO !== SO) {
+         SO = OO;
+         for (const OO of HO) OO()
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L822-L825` → after: `L19601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19601) · [Before (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L822-L825)

```diff
-       const Pw = new Date(ww);
-       return Pw.toDateString() === (new Date).toDateString() ? Pw.toLocaleTimeString(void 0, {
-         timeStyle: "short"
-       }) : Dw(ww)
+       HO.push(OO)
```

#### 50. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L828-L849` → after: `L19604-L19610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19604-L19610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19604-L19610) · [Before (L828-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L828-L849)

```diff
-     function jw(ww, Pw) {
-       switch (Pw.reason) {
-         case "notYetRedeemable":
-           return ww("giftCardRedeem:notYetRedeemable", {
-             time: Dw(Pw.redeemableAt)
-           });
-         case "verifyHuman":
-           return ww("accountRecovery:verifyHuman");
-         case "tooFast":
-           return ww(Fw.f);
-         case "rateLimited":
-         case "dailyLimit":
-           return ww(`giftCardRedeem:${Pw.reason}`, {
-             time: uw(Pw.retryAt)
-           });
-         case "invalid":
- ... (6 more removed lines; see GitHub link above)
+     function kO() {
+       return SO
+     }
+     const aO = [];
+ 
+     function QO() {
+       for (const OO of aO) OO()
```

#### 51. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L853` → after: `L19614-L19619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19614-L19619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19614-L19619) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L853)

```diff
-       return "invalid" === ww.reason || "notYetRedeemable" === ww.reason
+       aO.push(OO)
+     }
+ 
+     function gO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return SO || (0, TO.isTextEntry)(OO)
```

#### 52. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L856` → after: `L19622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19622) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L856)

```diff
-   38852: (ww, Pw, Uw) => {
+   42424: (OO, DO, MO) => {
```

#### 53. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L858` → after: `L19624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19624) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L858)

```diff
-       b: () => Dw
+       e: () => HO
```

#### 54. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L860` → after: `L19626-L19627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19626-L19627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19626-L19627) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L860)

```diff
-     var Fw = Uw(1428);
+     var TO = MO(63),
+       SO = MO(4238);
```

#### 55. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L862-L872` → after: `L19629-L19642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19629-L19642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19629-L19642) · [Before (L862-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L862-L872)

```diff
-     function Dw(ww) {
-       let {
-         title: Pw
-       } = ww;
-       return (0, Fw.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, Fw.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: Pw
-         })
-       })
+     function HO() {
+       const OO = (0, SO.i)("lobbyLeaderboardInfo");
+       return (0, TO.useMemo)((() => function(OO) {
+         if (null === OO) return null;
+         const DO = Object.entries(OO),
+           MO = DO.filter((OO => {
+             let [, DO] = OO;
+             return void 0 !== DO
+           }));
+         if (MO.length === DO.length) return OO;
+         const TO = Object.fromEntries(MO),
+           SO = Object.keys(OO).filter((OO => !Object.hasOwn(TO, OO)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${SO.join(", ")}`), TO
+       }(OO)), [OO])
```

#### 56. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L875` → after: `L19645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19645) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L875)

```diff
-   38441: (ww, Pw, Uw) => {
+   42066: (OO, DO, MO) => {
```

#### 57. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L877` → after: `L19647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19647) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L877)

```diff
-       b: () => ow
+       e: () => kO
```

#### 58. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L879-L883` → after: `L19649-L19653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19649-L19653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19649-L19653) · [Before (L879-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L879-L883)

```diff
-     var Fw = Uw(5363),
-       Dw = Uw(1527),
-       uw = Uw(5399),
-       jw = Uw(1943),
-       pw = Uw(1428);
+     var TO = MO(107),
+       SO = MO(13),
+       HO = MO(2654),
+       IO = MO(1770),
+       uO = MO(2005);
```

#### 59. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L885-L913` → after: `L19655-L19694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19655-L19694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19655-L19694) · [Before (L885-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L885-L913)

```diff
-     function ow(ww) {
-       let {
-         text: Pw,
-         shareLabel: Uw
-       } = ww;
-       const {
-         t: ow
-       } = (0, Dw.F)(), [Lw, Kw] = (0, uw.h)(), tw = void 0 !== Uw && (0, uw.b)();
-       return (0, pw.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, pw.jsx)("div", {
-           className: "CopyTextRowText",
-           children: Pw
-         }), (0, pw.jsx)(jw.g, {
-           className: "CopyTextRowButton",
-           onClick: () => {
- ... (13 more removed lines; see GitHub link above)
+     function kO() {
+       const OO = (0, uO.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: DO,
+           review: MO
+         } = (0, HO.i)("connectedGame");
+       return () => {
+         MO ? (0, uO.navigateToHomePage)() : (0, IO.mb)((() => {
+           (0, SO.l)("inGameReplay"), OO((0, TO.b)(DO))
+         }), "video_start")
+       }
+     }
+   },
+   42115: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => SO
+ ... (24 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L916` → after: `L19697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19697) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L916)

```diff
-   39018: (ww, Pw, Uw) => {
+   42394: (OO, DO, MO) => {
```

#### 61. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L920` → after: `L19702-L19748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19702-L19748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19702-L19748) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L920)

```diff
-     var Fw = Uw(76);
+     var TO = MO(675),
+       SO = MO(27),
+       HO = MO(12899);
+     const IO = "replayFileKeptForReload",
+       uO = "replayFileKeptForReloadAt",
+       kO = "replayFileKeptForReloadTab",
+       aO = 3e5,
+       QO = 5e3;
+     async function LO(OO, DO) {
+       const MO = Date.now(),
+         HO = {
+           at: MO,
+           bytes: OO,
+           source: DO
+         },
+         aO = await Promise.race([(async () => await SO.f.setItem(uO, MO) && SO.f.setItem(IO, HO))(), (0, TO.G)(QO).then((() => !1))]);
+ ... (31 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L922-L929` → after: `L19750-L19755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19750-L19755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19750-L19755) · [Before (L922-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L922-L929)

```diff
-     function Dw(ww, Pw) {
-       (0, Fw.useLayoutEffect)((() => {
-         if (!Pw) return;
-         const Uw = document.documentElement.classList;
-         return Uw.add(ww), () => {
-           Uw.remove(ww)
-         }
-       }), [ww, Pw])
+     function SO(OO) {
+       return TO.includes(OO)
+     }
+ 
+     function HO(OO) {
+       return null !== OO && OO >= 3 && OO < TO[0]
```

#### 63. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L932` → after: `L19758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19758) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L932)

```diff
-   38402: (ww, Pw, Uw) => {
+   42384: (OO, DO, MO) => {
```

#### 64. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L934` → after: `L19760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19760) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L934)

```diff
-       b: () => Dw,
+       c: () => IO,
```

#### 65. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L936-L938` → after: `L19762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19762) · [Before (L936-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L936-L938)

```diff
-       f: () => uw,
-       i: () => pw,
-       j: () => jw
+       e: () => SO
```

#### 66. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L940-L942` → after: `L19764-L19770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19764-L19770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19764-L19770) · [Before (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L940-L942)

```diff
-     const Fw = "/index/gift-cards/redeem",
-       Dw = "/index/gift-cards/purchased",
-       uw = "giftCardRedeem:tooFast";
+     const TO = [.25, .5, 1, 2, 4, 8, 16];
+ 
+     function SO(OO, DO) {
+       const MO = TO;
+       let SO = MO.indexOf(OO);
+       return -1 === SO && (SO = MO.findIndex((DO => DO >= OO)), -1 === SO && (SO = MO.length - 1)), "up" === DO ? MO[Math.min(SO + 1, MO.length - 1)] : MO[Math.max(SO - 1, 0)]
+     }
```

#### 67. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L945` → after: `L19773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19773) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L945)

```diff
-       return "notRequired" !== (null === ww || void 0 === ww ? void 0 : ww.cancellationWaiver)
+       return OO <= TO[0]
```

#### 68. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L947-L948` → after: `L19775-L19777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19775-L19777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19775-L19777) · [Before (L947-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L947-L948)

```diff
-     const pw = {
-       cancellationWaiver: "1"
+ 
+     function IO(OO) {
+       return OO >= TO[TO.length - 1]
```

#### 69. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L951` → after: `L19780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19780) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L951)

```diff
-   38411: (ww, Pw, Uw) => {
+   41864: (OO, DO, MO) => {
```

#### 70. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L954-L955` → after: `L19784-L19788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19784-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19784-L19788) · [Before (L954-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L954-L955)

```diff
-       g: () => pw,
-       j: () => jw
+       i: () => gO,
+       m: () => uO,
+       p: () => kO,
+       r: () => zO,
+       t: () => aO
```

#### 71. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L957-L959` → after: `L19790-L19801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19790-L19801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19790-L19801) · [Before (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L957-L959)

```diff
-     const Fw = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
-       Dw = 16,
-       uw = 4;
+     var TO = MO(18),
+       SO = MO(1779);
+     const HO = "clientGameKillfeedChanged";
+     let IO = null;
+ 
+     function uO() {
+       return (0, SO.c)() ? null : IO
+     }
+ 
+     function kO() {
+       TO.k.kL(HO)
+     }
```

#### 72. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L962-L966` → after: `L19804-L19812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19804-L19812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19804-L19812) · [Before (L962-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L962-L966)

```diff
-       const Pw = ww.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
-       if (Pw.length !== Dw) return null;
-       for (const Uw of Pw)
-         if (!Fw.includes(Uw)) return null;
-       return Pw
+       return IO = OO, kO(), () => {
+         IO === OO && (IO = null, kO())
+       }
+     }
+     const QO = "clientGameHeldItemLabelChanged";
+     let LO = null;
+ 
+     function gO() {
+       return (0, SO.c)() ? null : LO
```

#### 73. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L970-L972` → after: `L19816-L19818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19816-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19816-L19818) · [Before (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L970-L972)

```diff
-       const Pw = [];
-       for (let Uw = 0; Uw < ww.length; Uw += uw) Pw.push(ww.slice(Uw, Uw + uw));
-       return Pw.join("-")
+       return LO = OO, TO.k.kL(QO), () => {
+         LO === OO && (LO = null, TO.k.kL(QO))
+       }
```

#### 74. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L975-L976` → after: `L19821-L19926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19821-L19926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/153.js#L19821-L19926) · [Before (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/153.js#L975-L976)

```diff
-   7935: () => {},
-   42367: () => {}
+   41268: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => KO,
+       h: () => jO,
+       l: () => eO,
+       m: () => yO
+     });
+     var TO = MO(41275),
+       SO = MO(10445),
+       HO = MO(10535),
+       IO = MO(41281),
+       uO = MO(41289),
+       kO = MO(41298),
+       aO = MO(10884),
+       QO = MO(11019),
+       LO = MO(41302),
+ ... (90 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L4-L9) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L4-L8)

```diff
-   37969: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => ow
-     });
-     var Fw = Uw(1390),
+   38970: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => gO
+     });
+     var TO = MO(1564),
+       SO = MO(1348),
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L10-L16` → after: `L11-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L11-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L11-L180) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L10-L16)

```diff
-       uw = Uw(76),
-       jw = Uw(7036),
-       pw = Uw(1428);
- 
-     function ow(ww) {
-       let {
-         locked: Pw,
+       IO = MO(1960),
+       uO = MO(1957),
+       kO = MO(2768),
+       aO = MO(2558),
+       QO = MO(1386);
+ 
+     function LO(OO) {
+       return Array.isArray(OO) ? OO.map((OO => "object" === typeof OO && "style" in OO && OO.style ? {
+         ...OO,
+         style: {
+           ...OO.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : OO)) : OO
+     }
+ ... (154 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19-L25` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L183-L185) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L19-L25)

```diff
-       const Fw = (0, uw.useRef)(null),
-         ow = (0, jw.g)(Fw, "y");
-       return (0, pw.jsx)("div", {
-         ref: Fw,
-         className: Dw()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: ow.before,
-           CreateCustomLobbyBodyMoreBelow: ow.after
+       return "OverHotbar" !== DO ? (0, IO.jsx)("div", {
+         className: SO()("ClientGameCentreSlot", DO, {
+           Hidden: MO
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L29-L64` → after: `L188-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L188-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L188-L231) · [Before (L29-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L29-L64)

```diff
-       })
-     }
-   },
-   41679: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       showFirstWorldSetupV2Popup: () => Zw
-     });
-     Uw(7935), Uw(37956);
-     var Fw = Uw(7080),
-       Dw = Uw(76),
-       uw = Uw(3096),
-       jw = Uw(1527),
-       pw = Uw(1813),
-       ow = Uw(37969),
-       Lw = Uw(7939),
-       Kw = Uw(1943),
- ... (20 more removed lines; see GitHub link above)
+       }) : (0, IO.jsx)(HO.h, {
+         children: (0, IO.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, IO.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: TO
+           })
+         })
+       })
+     }
+   },
+   66484: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO,
+       c: () => kO
+     });
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L66-L77` → after: `L233-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L233-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L233-L343) · [Before (L66-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L66-L77)

```diff
-       })
-     }
- 
-     function gw(ww) {
-       let {
-         flow: Pw,
-         close: Uw,
-         onCreating: pw,
-         onCreated: Zw,
-         onFailedClosed: gw,
-         join: Ww
-       } = ww;
+       }
+       getView() {
+         return this.view
+       }
+       onCards(OO) {
+         const DO = OO.map((OO => OO[0])).join("\n");
+         if (DO !== this.cardsKey) return this.cardsKey = DO, this.unsent = !1, void this.set({
+           hidden: !1,
+           pending: null
+         });
+         const MO = this.view.pending;
+         if (null === MO) return;
+         const TO = OO.find((OO => OO[0] === MO));
+         (!TO || TO[6] && !this.unsent) && (this.unsent = !1, this.set({
+           ...this.view,
+           pending: null
+ ... (95 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L80` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L346) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L80)

```diff
-       } = (0, jw.F)(), [sw, aw] = (0, Dw.useState)(Fw.t), [Aw, lw] = (0, Dw.useState)(!1), [dw, Hw] = (0, Dw.useState)(""), qw = (0, ew.b)();
+       } = (0, sO.E)(), [uO, kO] = (0, TO.useState)(!1), [aO, QO] = (0, TO.useState)(!1), LO = SO && "open" === (null === OO || void 0 === OO ? void 0 : OO[0]) ? OO[1] : null, gO = SO && "pending" === (null === OO || void 0 === OO ? void 0 : OO[0]);
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L82-L94` → after: `L348-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L348-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L348-L532) · [Before (L82-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L82-L94)

```diff
-         (0, hw.s)()
-       }), []);
-       const Mw = ww => ({
-         isEnabled: () => sw.plugins[ww],
-         XM: Pw => {
-           (0, hw.o)({
-             plugin: ww,
-             enabled: Pw
-           }), aw({
-             ...sw,
-             plugins: {
-               ...sw.plugins,
-               [ww]: Pw
+         if (!SO) return;
+         DO.showAddMap(!0);
+         const OO = setInterval((() => {
+           DO.showAddMap(!0)
+         }), cO);
+         return () => {
+           clearInterval(OO), DO.showAddMap(!1)
+         }
+       }), [SO, DO]), (0, TO.useEffect)((() => {
+         if (!aO) return;
+         const OO = setTimeout((() => {
+           QO(!1)
+         }), YO.d);
+         return () => {
+           clearTimeout(OO)
+         }
+ ... (169 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L98-L115` → after: `L626-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L626-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L626-L688) · [Before (L98-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L98-L115)

```diff
-       });
-       return (0, Ew.jsxs)("div", {
-         className: "CreateCustomLobby",
-         children: [(0, Ew.jsx)(tw.c, {
-           children: nw("homePage:myWorld")
-         }), (0, Ew.jsx)(ow.d, {
-           locked: Aw,
-           children: (0, Ew.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, Ew.jsx)(Qw.d, {
-               value: sw.defaultGamemode,
-               onChange: ww => {
-                 (0, Fw.u)(ww) && ww !== sw.defaultGamemode && ((0, hw.o)({
-                   defaultGamemode: ww
-                 }), aw({
-                   ...sw,
- ... (2 more removed lines; see GitHub link above)
+       }), [LD, eO]);
+       const gD = hO && !GO;
+       (0, TO.useEffect)((() => {
+         gD && (0, LO.h)()
+       }), [gD]);
+       const zD = null !== (DO = null !== (MO = oO.pending) && void 0 !== MO ? MO : null === (SO = wO.find((OO => OO[6]))) || void 0 === SO ? void 0 : SO[0]) && void 0 !== DO ? DO : null,
+         ED = null !== (gO = null === (EO = wO.find((OO => OO[0] === zD))) || void 0 === EO ? void 0 : EO[1]) && void 0 !== gO ? gO : null;
+       return GO ? null : oO.hidden ? (0, rO.jsx)(uO.h, {
+         children: (0, rO.jsxs)(zO.b, {
+           as: "button",
+           level: 3,
+           surface: "hud",
+           type: "button",
+           className: "MapVoteChip",
+           "data-over-keys": "",
+           ...(0, AO.d)((() => {
+ ... (47 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L117-L128` → after: `L690-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L690-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L690-L729) · [Before (L117-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L117-L128)

```diff
-               showAll: !1,
-               disabled: Aw
-             }), (0, Ew.jsx)(Qw.f, {
-               mapTypes: Fw.j,
-               value: sw.mapType,
-               onChange: ww => {
-                 (0, Fw.x)(ww) && ww !== sw.mapType && ((0, hw.o)({
-                   mapType: ww
-                 }), aw({
-                   ...sw,
-                   mapType: ww
-                 }))
+               touchPressOn: "pointerup",
+               onClick: () => {
+                 (0, LO.e)("voteStrip")
+               }
+             }), kD && (0, rO.jsx)(vO, {
+               adding: ID.adding,
+               price: uD,
+               onOpen: () => {
+                 ID.adding || ID.pressAdd()
+               }
+             }), (0, rO.jsxs)("button", {
+               type: "button",
+               className: "MapVoteHide",
+               ...(0, AO.d)((() => {
+                 eO.setHidden(!0)
+               }), "pointerup"),
+ ... (24 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L130-L139` → after: `L731-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L731-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L731-L804) · [Before (L130-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L130-L139)

```diff
-               showAll: !1,
-               disabled: Aw
-             }), (0, Ew.jsx)(Lw.d, {
-               callbacks: {
-                 dayNight: Mw("dayNight"),
-                 fallDamage: Mw("fallDamage"),
-                 survivalGuns: Mw("survivalGuns")
-               },
-               disabled: Aw,
-               advancedMode: !1
+               showHeads: !bO,
+               imageDir: yO,
+               mutationLabel: iO(OO[3]),
+               addShown: HD
+             }, OO[0])))
+           })]
+         })
+       })
+     }
+ 
+     function SD(OO) {
+       let {
+         map: DO,
+         chance: MO,
+         mine: SO,
+         onVote: IO,
+ ... (58 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L143-L160` → after: `L815-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L815-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L815-L903) · [Before (L143-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L143-L160)

```diff
-           className: "CreateCustomLobbyFooter",
-           children: [(0, Ew.jsx)(Kw.n, {
-             className: "CreateCustomLobbyButton",
-             padDefaultFocus: !0,
-             loading: Aw,
-             onClick: () => {
-               Pw.requested = !0, lw(!0), pw(!0), Hw(""), (0, hw.p)(sw), uw.d.createPersonalWorld(sw).then((ww => {
-                 pw(!1);
-                 const Fw = Zw(ww);
-                 !Pw.closed && qw.current ? (Uw(), Ww(ww)) : Fw || (0, hw.m)("Qt")
-               }), (ww => {
-                 if (console.error("Failed to create personal world:", ww), pw(!1), Pw.requested = !1, Pw.closed || !qw.current) return (0, hw.m)("none"), void gw(ww);
-                 Hw(ww.message), lw(!1)
-               }))
-             },
-             children: nw("general:play")
- ... (2 more removed lines; see GitHub link above)
+           className: "MapVoteCardFooter",
+           children: [uO && (0, rO.jsx)(HD, {
+             voters: wO
+           }), (0, rO.jsx)("span", {
+             className: "MapVoteCardChance",
+             children: EO("clientGameLobby:chance", {
+               percent: MO
+             })
+           })]
+         })]
+       })
+     }
+ 
+     function HD(OO) {
+       let {
+         voters: DO
+ ... (73 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L167-L204` → after: `L1023-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1023-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L1023-L1070) · [Before (L167-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L167-L204)

```diff
-   7939: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Kw
-     });
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(7080),
-       jw = Uw(1527),
-       pw = Uw(1597),
-       ow = Uw(1428);
-     const Lw = [...uw.n, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function Kw(ww) {
-       const {
-         disabled: Pw,
-         hideWrapper: Uw
- ... (22 more removed lines; see GitHub link above)
+   66580: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => kO
+     });
+     var TO = MO(1844),
+       SO = MO(1564),
+       HO = MO(66583),
+       IO = MO(66509),
+       uO = MO(1386);
+ 
+     function kO(OO) {
+       let {
+         killerId: DO,
+         eyebrow: MO,
+         title: kO,
+         detail: aO,
+ ... (32 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L208-L252` → after: `L1074-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1074-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L1074-L1120) · [Before (L208-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L208-L252)

```diff
- 
-     function tw(ww) {
-       let {
-         plugin: Pw,
-         callbacks: {
-           isEnabled: Uw,
-           XM: Fw
-         },
-         disabled: uw
-       } = ww;
-       const {
-         t: Lw
-       } = (0, jw.F)(), Kw = Uw();
-       return (0, ow.jsxs)(pw.d, {
-         level: 2,
-         className: Dw()("PluginCard", {
- ... (29 more removed lines; see GitHub link above)
+   },
+   66572: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => HO
+     });
+     var TO = MO(63),
+       SO = MO(4260);
+ 
+     function HO(OO) {
+       (0, TO.useEffect)((() => {
+         if (!OO) return;
+         const DO = (0, SO.G)(SO.D);
+         return () => {
+           DO(), (0, SO.l)()
+         }
+       }), [OO])
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L254-L272` → after: `L1122-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1122-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L1122-L1149) · [Before (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L254-L272)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       Qw = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
- ... (3 more removed lines; see GitHub link above)
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
+ 
+     function HO(OO, DO) {
+       (0, TO.b)(null === DO ? null : OO, DO, SO)
+     }
+   },
+   66568: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => SO
+     });
+     var TO = MO(63);
+ 
+     function SO(OO) {
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L275-L364` → after: `L1152-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1152-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/154.js#L1152-L1166) · [Before (L275-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/154.js#L275-L364)

```diff
-       f: () => tw
-     });
-     var Fw = Uw(1597),
-       Dw = (Uw(76), Uw(1390)),
-       uw = Uw.n(Dw),
-       jw = Uw(7080),
-       pw = Uw(459),
-       ow = Uw(1527),
-       Lw = Uw(1428);
- 
-     function Kw(ww) {
-       let {
-         value: Pw,
-         onChange: Uw,
-         showAll: Dw,
-         disabled: Kw = !1
- ... (74 more removed lines; see GitHub link above)
+       f: () => HO,
+       j: () => IO,
+       n: () => TO,
+       r: () => SO
+     });
+     const TO = "lobbyMapVote";
+ 
+     function SO(OO, DO) {
+       const MO = OO.reduce(((OO, DO) => OO + DO[5]), 0);
+       return 0 === MO ? 0 === OO.length ? 0 : Math.round(100 / OO.length) : Math.round(OO[DO][5] / MO * 100)
+     }
+     const HO = "lobbyMapAdd",
+       IO = "lobbyMapAddShown",
+       uO = "addMapToVote"
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L4)

```diff
-   37969: (ww, Pw, Uw) => {
+   7863: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L6)

```diff
-       d: () => ow
+       e: () => gO,
+       g: () => LO,
+       i: () => zO
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L10-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L8)

```diff
-     var Fw = Uw(1390),
+     var TO = MO(1564),
+       SO = (MO(7866), MO(1489)),
+       HO = MO(1348),
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L10-L12` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L14-L17) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L10-L12)

```diff
-       uw = Uw(76),
-       jw = Uw(7036),
-       pw = Uw(1428);
+       uO = MO(1812),
+       kO = (MO(63), MO(6797)),
+       aO = MO(1844),
+       QO = MO(1386);
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L16-L17` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L21-L26) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L16-L17)

```diff
-         locked: Pw,
-         children: Uw
+         children: DO,
+         label: MO,
+         className: HO,
+         circleInfoText: kO,
+         disabled: LO,
+         onLabelClick: gO
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L19-L25` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L28-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L28-L34) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L19-L25)

```diff
-       const Fw = (0, uw.useRef)(null),
-         ow = (0, jw.g)(Fw, "y");
-       return (0, pw.jsx)("div", {
-         ref: Fw,
-         className: Dw()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: ow.before,
-           CreateCustomLobbyBodyMoreBelow: ow.after
+       const {
+         t: zO
+       } = (0, SO.E)(), EO = (0, QO.jsxs)(TO.b, {
+         level: 2,
+         surface: "panel",
+         className: IO()("Label", {
+           ClickableLabel: void 0 !== gO
```

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L27-L28` → after: `L36-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L36-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L36-L52) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L27-L28)

```diff
-         "data-pad-ignore": Pw || void 0,
-         children: Uw
+         onClick: gO,
+         children: [zO(MO), kO && (0, QO.jsx)(aO.b, {
+           name: "circle-info"
+         })]
+       });
+       return (0, QO.jsxs)("div", {
+         className: IO()("LabeledInput", {
+           [HO]: HO,
+           DisabledLabelInput: LO
+         }),
+         children: [kO && (0, QO.jsx)(uO.d, {
+           tooltipInner: (0, QO.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: zO(kO)
+           }),
+           children: EO
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L53-L70` → after: `L57-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L57-L70) · [Before (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L53-L70)

```diff
-       const Pw = {
-         requested: !1,
-         closed: !1,
-         requestClose: () => {}
-       };
-       pw.NotificationProvider.showCustomPopup({
-         body: Uw => (0, Zw.jsx)(Ww, {
-           flow: Pw,
-           close: Uw,
-           ...ww
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         ignoreBackgroundPress: !0,
-         onExitButton: () => {
-           Pw.requestClose("x")
-         },
- ... (2 more removed lines; see GitHub link above)
+       let {
+         checked: DO,
+         setChecked: MO,
+         disabled: SO = !1,
+         ariaLabel: HO
+       } = OO;
+       return (0, QO.jsx)(TO.b, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": SO || void 0,
+         onClick: OO => {
+           SO || MO(!DO)
```

#### 9. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L72-L74` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L72-L79) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L72-L74)

```diff
-         onClose: () => {
-           Pw.closed = !0, Pw.requested || (0, Ew.m)("none")
-         }
+         children: (0, QO.jsx)(kO.c, {
+           checked: DO,
+           onChange: OO => {
+             MO(OO.target.checked)
+           },
+           disabled: SO,
+           ariaLabel: HO
+         })
```

#### 10. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L80-L85` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L85-L87) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L80-L85)

```diff
-         flow: Pw,
-         close: Uw,
-         onCreating: pw,
-         onCreated: gw,
-         onFailedClosed: Ww,
-         join: nw
+         checked: DO,
+         setChecked: MO,
+         disabled: TO
```

#### 11. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L87-L107` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L89-L91) · [Before (L87-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L87-L107)

```diff
-       const {
-         t: sw
-       } = (0, jw.F)(), [aw, Aw] = (0, Dw.useState)(Fw.t), [lw, dw] = (0, Dw.useState)(!1), [Hw, qw] = (0, Dw.useState)(!1), [Mw, mw] = (0, Dw.useState)(""), fw = (0, Dw.useRef)(performance.now()), Bw = (0, Qw.b)();
-       (0, Dw.useEffect)((() => {
-         (0, Ew.s)()
-       }), []);
-       const zw = () => (performance.now() - fw.current) / 1e3,
-         Yw = ww => ({
-           isEnabled: () => aw.plugins[ww],
-           XM: Pw => {
-             (0, Ew.o)({
-               plugin: ww,
-               enabled: Pw
-             }), Aw({
-               ...aw,
-               plugins: {
- ... (5 more removed lines; see GitHub link above)
+       return (0, QO.jsx)("div", {
+         className: IO()("SwitchContainer", {
+           SwitchContainerDisabled: TO
```

#### 12. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L109-L197` → after: `L93-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L93-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L93-L102) · [Before (L109-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L109-L197)

```diff
-         Sw = ww => {
-           (0, Ew.k)(ww, zw()), Pw.requested = !0, qw(!0), pw(!0), mw(""), (0, Ew.p)(aw), uw.d.createPersonalWorld(aw).then((ww => {
-             pw(!1);
-             const Fw = gw(ww);
-             !Pw.closed && Bw.current ? (Uw(), nw(ww)) : Fw || (0, Ew.m)("Qt")
-           }), (ww => {
-             if (console.error("Failed to create personal world:", ww), pw(!1), Pw.requested = !1, Pw.closed || !Bw.current) return (0, Ew.m)("none"), void Ww(ww);
-             mw(ww.message), qw(!1)
-           }))
-         };
-       (0, Dw.useLayoutEffect)((() => {
-         Pw.requestClose = ww => {
-           if (Pw.requested || Mw) return (0, Ew.k)(ww, zw()), void Uw();
-           Sw(ww)
-         }
-       }));
- ... (73 more removed lines; see GitHub link above)
+         onClick: () => {
+           TO || MO(!DO)
+         },
+         children: (0, QO.jsx)(kO.c, {
+           checked: DO,
+           onChange: OO => {
+             MO(OO.target.checked)
+           },
+           disabled: !!TO
+         })
```

#### 13. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L201` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L106) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L201)

```diff
-   7939: (ww, Pw, Uw) => {
+   7870: (OO, DO, MO) => {
```

#### 14. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L205` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L110) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L205)

```diff
-     var Fw = Uw(1390),
+     var TO = MO(1348),
```

#### 15. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L207-L211` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L112-L116) · [Before (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L207-L211)

```diff
-       uw = Uw(7080),
-       jw = Uw(1527),
-       pw = Uw(1597),
-       ow = Uw(1428);
-     const Lw = [...uw.n, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       HO = MO(7078),
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(1386);
+     const aO = [...HO.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 16. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L219` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L124) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L219)

```diff
-       } = (0, jw.F)(), Dw = (ww.advancedMode ? Lw.map((Pw => [Pw, ww.callbacks[Pw]])) : uw.n.map((Pw => [Pw, ww.callbacks[Pw]]))).map((ww => {
+       } = (0, IO.E)(), SO = (OO.advancedMode ? aO.map((DO => [DO, OO.callbacks[DO]])) : HO.p.map((DO => [DO, OO.callbacks[DO]]))).map((OO => {
```

#### 17. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L235` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L140) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L235)

```diff
-         }), (0, ow.jsx)(pw.d, {
+         }), (0, kO.jsx)(uO.b, {
```

#### 18. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L248` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L153) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L248)

```diff
-           XM: Fw
+           eZ: TO
```

#### 19. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L254-L255` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L159-L160) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L254-L255)

```diff
-       } = (0, jw.F)(), Kw = Uw();
-       return (0, ow.jsxs)(pw.d, {
+       } = (0, IO.E)(), QO = MO();
+       return (0, kO.jsxs)(uO.b, {
```

#### 20. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L269` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L174) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L269)

```diff
-             src: `/textures/games/classic/customGames/${Pw}.png`,
+             src: `/textures/games/classic/customGames/${DO}.png`,
```

#### 21. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L306` → after: `L211-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L211-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L211-L644) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L306)

```diff
-   37961: (ww, Pw, Uw) => {
+   7888: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => aO
+     });
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(1489),
+       IO = MO(1844),
+       uO = MO(1386);
+ 
+     function kO(OO) {
+       let {
+         textKey: DO,
+         allowed: MO
+       } = OO;
+       const {
+ ... (418 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L311-L312` → after: `L651-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L651-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L651-L662) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L311-L312)

```diff
-     var Fw = Uw(1597),
-       Dw = (Uw(76), Uw(1390)),
+     var TO = MO(63),
+       SO = MO(1804),
+       HO = MO(1940),
+       IO = MO(2236),
+       uO = MO(1489),
+       kO = MO(1951),
+       aO = MO(1812),
+       QO = MO(1844),
+       LO = MO(372),
+       gO = MO(7861),
+       zO = MO(7873),
+       EO = MO(1348),
```

#### 23. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L314-L317` → after: `L664-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L664-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L664-L742) · [Before (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L314-L317)

```diff
-       jw = Uw(7080),
-       pw = Uw(459),
-       ow = Uw(1527),
-       Lw = Uw(1428);
+       xO = MO(2071),
+       XO = MO(1989),
+       pO = MO(2951),
+       wO = MO(1410),
+       CO = MO(7848),
+       ZO = MO(7900),
+       KO = MO(6797),
+       UO = MO(1943),
+       sO = MO(7891),
+       AO = MO(7888),
+       RO = MO(1602),
+       jO = MO(2386),
+       eO = MO(662),
+       yO = MO(2186);
+     const iO = 2048,
+       YO = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
+ ... (63 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L321-L324` → after: `L747-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L747-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L747-L750) · [Before (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L321-L324)

```diff
-         value: Pw,
-         onChange: Uw,
-         showAll: Dw,
-         disabled: Kw = !1
+         schematicId: MO,
+         hasReadUploadPolicy: SO,
+         onPolicyValidationError: kO,
+         onThumbnailReady: aO
```

#### 25. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L328` → after: `L754-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L754-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L754-L804) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L328)

```diff
-       } = (0, ow.F)();
+       } = (0, uO.E)(), [zO, EO] = (0, TO.useState)(null), [xO, XO] = (0, TO.useState)(""), [pO, wO] = (0, TO.useState)(""), [CO, UO] = (0, TO.useState)(!0), [sO, AO] = (0, TO.useState)(!1), RO = (0, TO.useRef)(!1), [iO, qO] = (0, TO.useState)(null), [hO, rO] = (0, TO.useState)(!1 … [truncated]
+         getRootProps: tO,
+         getInputProps: oO,
+         isDragActive: vO
+       } = (0, ZO.c)({
+         accept: {
+           "image/*": YO
+         },
+         multiple: !1,
+         onDropRejected: OO => {
+           OO.some((OO => OO.errors.some((OO => "file-invalid-type" === OO.code)))) && (FO(""), qO(gO("feedback:fileTypeImages")))
+         },
+         onDrop: async OO => {
+           if (0 === OO.length) return;
+           const DO = OO[0],
+             MO = FO(DO.name);
+ ... (35 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L330-L332` → after: `L806-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L806-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L806-L1148) · [Before (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L330-L332)

```diff
-         className: uw()("BloxdForm GamemodeForm", {
-           BasicOptions: !Dw
-         }),
+         className: "ThumbnailUploadContainer",
+         children: [(0, dO.jsxs)("div", {
+           ...tO({
+             className: PO()("ThumbnailUploadDropzone", {
+               ActiveDrag: vO,
+               ValidationError: OD
+             })
+           }),
+           children: [(0, dO.jsx)("input", {
+             ...oO()
+           }), !vO && bO ? (0, dO.jsxs)(dO.Fragment, {
+             children: [(0, dO.jsxs)("div", {
+               className: "ThumbnailAspectPreviews",
+               children: [(0, dO.jsxs)("div", {
+                 className: "ThumbnailAspectPreview",
+                 children: [(0, dO.jsx)("div", {
+ ... (327 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L335-L336` → after: `L1312-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1312-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L1312-L1316) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L335-L336)

```diff
-           children: tw("classic:defaultGamemode")
-         }), (0, Lw.jsx)(Fw.d, {
+           children: [zO("thumbnail:gameThumbnail"), WO && (0, dO.jsx)("span", {
+             className: PO()("ThumbnailActionMsg", `ThumbnailActionMsg--${WO.type}`),
+             children: WO.text
+           })]
+         }), (0, dO.jsxs)(FO.b, {
```

#### 28. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L339-L342` → after: `L1319-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1319-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L1319-L1500) · [Before (L339-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L339-L342)

```diff
-           children: jw.C.map((ww => Dw || (0, jw.u)(ww) ? (0, Lw.jsx)("button", {
-             type: "button",
-             className: uw()("WorldGamemode", {
-               Selected: Pw === ww
+           children: [sO.length > 0 && (0, dO.jsx)(bO, {
+             rejectedThumbnails: sO,
+             isAcknowledging: eO,
+             onAcknowledge: async function() {
+               yO(!0);
+               const OO = await Promise.allSettled(sO.map((OO => {
+                 let {
+                   thumbnail: DO
+                 } = OO;
+                 return XO.d.deleteSchematicThumbnail(EO, DD(DO))
+               })));
+               if (!ZO.current) return;
+               yO(!1);
+               const DO = OO.filter((OO => "rejected" === OO.status));
+               DO.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", DO), JO({
+                 text: zO("thumbnail:failedToHideRejections"),
+ ... (166 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L346` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L1503) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L346)

```diff
-               Uw(ww)
+               xO && (aO(null), MO(null), LO(null))
```

#### 30. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L348-L352` → after: `L1505-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1505-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L1505-L1520) · [Before (L348-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L348-L352)

```diff
-             style: {
-               "--background-image": `url(${pw.x[ww]})`
-             },
-             children: pw.v[ww]
-           }, ww) : null))
+             children: (0, dO.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(TD.n).map((OO => (0, dO.jsx)(HD.h, {
+             id: OO,
+             isSelected: OO === kO,
+             setSelected: wO,
+             disabled: !xO
+           }, OO)))]
+         }), kO === TD.n.CUSTOM && (0, dO.jsx)(ID.c, {
+           folderName: QO,
+           onTexturePackUpdated: wO,
+           disabled: !xO,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
```

#### 31. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L359-L364` → after: `L1532-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1532-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L1532-L1577) · [Before (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L359-L364)

```diff
-         mapTypes: Pw,
-         value: Uw,
-         onChange: Dw,
-         showAll: Kw,
-         disabled: tw = !1,
-         children: ew
+         gameCategory: MO,
+         setGameCategory: TO,
+         disabled: SO
+       } = OO;
+       const IO = null !== (DO = (0, aD.Cb)(MO)) && void 0 !== DO ? DO : "other";
+       return (0, dO.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, dO.jsx)(QD.g, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: SO,
+           children: (0, dO.jsx)(LD.d, {
+             options: aD.rb.map((OO => ({
+               value: OO,
+               label: aD.nb[OO]
+             }))),
+ ... (30 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L368-L375` → after: `L1581-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1581-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L1581-L1664) · [Before (L368-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L368-L375)

```diff
-       } = (0, ow.F)();
-       return (0, Lw.jsxs)("div", {
-         className: uw()("BloxdForm MapTypeForm", {
-           BasicOptions: !Kw
-         }),
-         children: [(0, Lw.jsx)("div", {
-           className: "SectionTitle",
-           children: Qw("customLobby:mapType")
+       } = (0, uO.E)(), {
+         schematicData: SO,
+         updateSchematicData: HO,
+         publishFormEnabled: kO,
+         formEnabled: aO
+       } = DO;
+       return (0, dO.jsxs)(dO.Fragment, {
+         children: [(0, dO.jsxs)(gO.b, {
+           icon: "pen-to-square",
+           title: TO("worldBuilder:basicsSection"),
+           disabled: !aO,
+           children: [(0, dO.jsx)(gO.f, {
+             label: TO("general:name"),
+             caption: TO("worldBuilder:schematicNameTagsHint"),
+             children: (0, dO.jsx)(IO.b, {
+               className: "SchematicPageName",
+ ... (68 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L377-L384` → after: `L1666-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1666-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L1666-L1799) · [Before (L377-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L377-L384)

```diff
-           level: 2,
-           className: "SectionBody",
-           children: Pw.map((ww => Kw || (0, jw.x)(ww) ? (0, Lw.jsx)("button", {
-             type: "button",
-             className: uw()("MapType", {
-               Selected: Uw === ww
-             }),
-             disabled: tw,
+           tooltipInner: (0, dO.jsx)("div", {
+             className: "SaveButtonTooltip",
+             children: MO(SO && !IO ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
+           }),
+           children: (0, dO.jsxs)(HO.f, {
+             className: "SaveChangesButton",
+             onClick: () => DO.saveSchematic(TO.gamePublished),
+             disabled: !EO,
+             children: [(0, dO.jsxs)("span", {
+               className: SO ? "" : "SaveChangesButtonBodyHidden",
+               children: [(0, dO.jsx)(QO.b, {
+                 name: "wrench"
+               }), " ", MO("worldBuilder:saveChanges")]
+             }), !SO && (0, dO.jsx)(kO.c, {})]
+           })
+         })]
+ ... (118 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L386` → after: `L1801-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1801-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L1801-L1802) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L386)

```diff
-               Dw(ww)
+               if (!0 !== xO.isStarterAutoExport) return DO.saveSchematic(!0);
+               UO(!0)
```

#### 35. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L388-L389` → after: `L1804-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1804-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L1804-L2053) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L388-L389)

```diff
-             style: {
-               "--background-image": `url(${pw.l[ww]})`
+             disabled: CO || null !== SO || null !== wO,
+             children: [(0, EO.jsx)(uO.b, {
+               name: "rocket-launch"
+             }), " ", PO("worldBuilder:publishAsGame"), " ", (0, EO.jsx)(uO.b, {
+               name: "info-circle"
+             })]
+           })
+         }), !0 === xO.gamePublished && (0, EO.jsxs)(EO.Fragment, {
+           children: [(0, EO.jsx)(aO.d, {
+             tooltipInner: (0, EO.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: PO("worldBuilder:unpublishAsGameDescription")
+             }),
+             children: (0, EO.jsxs)(kO.R, {
+               onClick: DO.unpublishSchematic,
+               disabled: CO,
+ ... (234 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L391-L393` → after: `L2055-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2055-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L2055-L2141) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L391-L393)

```diff
-             children: pw.i[ww]
-           }, ww) : null))
-         }), ew]
+             confirmText: "general:ok"
+           });
+           setTimeout((() => {
+             eO("Enter")
+           }), 1e3)
+         }))
+       }
+       return {
+         schematicData: AO,
+         updateSchematicData: rO,
+         setTexturePack: iO,
+         initializeTexturePack: cO,
+         updateState: jO,
+         formEnabled: lO,
+         publishFormEnabled: qO,
+         hasUnsavedChanges: hO,
+ ... (71 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L397-L398` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/155.js#L2145) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/155.js#L397-L398)

```diff
-   7935: () => {},
-   37956: () => {}
+   7866: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L4-L19)

```diff
-   7981: (ww, Pw) => {
-     Pw.e = function(ww, Pw) {
-       if (ww && Pw) {
-         var Uw = Array.isArray(Pw) ? Pw : Pw.split(","),
-           Fw = ww.name || "",
-           Dw = (ww.type || "").toLowerCase(),
-           uw = Dw.replace(/\/.*$/, "");
-         return Uw.some((function(ww) {
-           var Pw = ww.trim().toLowerCase();
-           return "." === Pw.charAt(0) ? Fw.toLowerCase().endsWith(Pw) : Pw.endsWith("/*") ? uw === Pw.replace(/\/.*$/, "") : Dw === Pw
-         }))
-       }
-       return !0
-     }
-   },
-   7963: (ww, Pw, Uw) => {
+   38419: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L6) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L21)

```diff
-       b: () => hP
+       d: () => kO
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L23-L25` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L8-L12) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L23-L25)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(7966),
-       uw = Uw.n(Dw);
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(63),
+       IO = MO(7035),
+       uO = MO(1386);
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L27-L52` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L14-L29) · [Before (L27-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L27-L52)

```diff
-     function jw(ww, Pw, Uw, Fw) {
-       return new(Uw || (Uw = Promise))((function(Dw, uw) {
-         function jw(ww) {
-           try {
-             ow(Fw.next(ww))
-           } catch (Pw) {
-             uw(Pw)
-           }
-         }
- 
-         function pw(ww) {
-           try {
-             ow(Fw.throw(ww))
-           } catch (Pw) {
-             uw(Pw)
-           }
- ... (10 more removed lines; see GitHub link above)
+     function kO(OO) {
+       let {
+         locked: DO,
+         children: MO
+       } = OO;
+       const TO = (0, HO.useRef)(null),
+         kO = (0, IO.e)(TO, "y");
+       return (0, uO.jsx)("div", {
+         ref: TO,
+         className: SO()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: kO.before,
+           CreateCustomLobbyBodyMoreBelow: kO.after
+         }),
+         "data-pad-ignore": DO || void 0,
+         children: MO
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L55-L63` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L51-L54) · [Before (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L55-L63)

```diff
-     function pw(ww, Pw) {
-       var Uw, Fw, Dw, uw, jw = {
-         label: 0,
-         sent: function() {
-           if (1 & Dw[0]) throw Dw[1];
-           return Dw[1]
-         },
-         trys: [],
-         ops: []
+     function xO(OO) {
+       const DO = {
+         requested: !1,
+         closed: !1
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L65-L148` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L56-L64) · [Before (L65-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L65-L148)

```diff
-       return uw = {
-         next: pw(0),
-         throw: pw(1),
-         return: pw(2)
-       }, "function" === typeof Symbol && (uw[Symbol.iterator] = function() {
-         return this
-       }), uw;
- 
-       function pw(pw) {
-         return function(ow) {
-           return function(pw) {
-             if (Uw) throw new TypeError("Generator is already executing.");
-             for (; uw && (uw = 0, pw[0] && (jw = 0)), jw;) try {
-               if (Uw = 1, Fw && (Dw = 2 & pw[0] ? Fw.return : pw[0] ? Fw.throw || ((Dw = Fw.return) && Dw.call(Fw), 0) : Fw.next) && !(Dw = Dw.call(Fw, pw[1])).done) return Dw;
-               switch (Fw = 0, Dw && (pw = [2 & pw[0], Dw.value]), pw[0]) {
-                 case 0:
- ... (68 more removed lines; see GitHub link above)
+       uO.NotificationProvider.showCustomPopup({
+         body: MO => (0, PO.jsx)(XO, {
+           flow: DO,
+           close: MO,
+           ...OO
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         onClose: () => {
+           DO.closed = !0, DO.requested || (0, EO.j)("none")
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L150-L157` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L66) · [Before (L150-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L150-L157)

```diff
-       }
-       return jw
-     }
- 
-     function Lw(ww, Pw, Uw) {
-       if (Uw || 2 === arguments.length)
-         for (var Fw, Dw = 0, uw = Pw.length; Dw < uw; Dw++) !Fw && Dw in Pw || (Fw || (Fw = Array.prototype.slice.call(Pw, 0, Dw)), Fw[Dw] = Pw[Dw]);
-       return ww.concat(Fw || Array.prototype.slice.call(Pw))
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L244-L254` → after: `L69-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L69-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L69-L95) · [Before (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L244-L254)

```diff
-     function tw(ww, Pw) {
-       var Uw = function(ww) {
-         var Pw = ww.name;
-         if (Pw && -1 !== Pw.lastIndexOf(".") && !ww.type) {
-           var Uw = Pw.split(".").pop().toLowerCase(),
-             Fw = Kw.get(Uw);
-           Fw && Object.defineProperty(ww, "type", {
-             value: Fw,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
+     function XO(OO) {
+       let {
+         flow: DO,
+         close: MO,
+         onCreating: uO,
+         onCreated: xO,
+         onFailedClosed: XO,
+         join: pO
+       } = OO;
+       const {
+         t: wO
+       } = (0, IO.E)(), [CO, ZO] = (0, SO.useState)(TO.D), [KO, UO] = (0, SO.useState)(!1), [sO, AO] = (0, SO.useState)(""), RO = (0, gO.b)();
+       (0, SO.useEffect)((() => {
+         (0, EO.t)()
+       }), []);
+       const jO = OO => ({
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L257-L387` → after: `L98-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L98-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L98-L155) · [Before (L257-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L257-L387)

```diff
-         return ww
-       }(ww);
-       if ("string" !== typeof Uw.path) {
-         var Fw = ww.webkitRelativePath;
-         Object.defineProperty(Uw, "path", {
-           value: "string" === typeof Pw ? Pw : "string" === typeof Fw && Fw.length > 0 ? Fw : ww.name,
-           writable: !1,
-           configurable: !1,
-           enumerable: !0
-         })
-       }
-       return Uw
-     }
-     var ew = [".DS_Store", "Thumbs.db"];
- 
-     function Qw(ww) {
- ... (115 more removed lines; see GitHub link above)
+       });
+       return (0, PO.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, PO.jsx)(LO.b, {
+           children: wO("homePage:myWorld")
+         }), (0, PO.jsx)(kO.d, {
+           locked: KO,
+           children: (0, PO.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, PO.jsx)(zO.d, {
+               value: CO.defaultGamemode,
+               onChange: OO => {
+                 (0, TO.H)(OO) && OO !== CO.defaultGamemode && ((0, EO.m)({
+                   defaultGamemode: OO
+                 }), ZO({
+                   ...CO,
+ ... (42 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L389-L409` → after: `L157-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L157-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L157-L164) · [Before (L389-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L389-L409)

```diff
-             }))
-           }), (function(ww) {
-             Uw(ww)
-           }))
-         }()
-       }))
-     }
- 
-     function dw(ww) {
-       return jw(this, void 0, void 0, (function() {
-         return pw(this, (function(Pw) {
-           return [2, new Promise((function(Pw, Uw) {
-             ww.file((function(Uw) {
-               var Fw = tw(Uw, ww.fullPath);
-               Pw(Fw)
-             }), (function(ww) {
- ... (5 more removed lines; see GitHub link above)
+             },
+             children: wO("general:play")
+           }), sO && (0, PO.jsx)("div", {
+             className: "CreateCustomLobbyError AnimFadeInScaleUp",
+             children: sO
+           })]
+         })]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L411` → after: `L166-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L166-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L166-L177) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L411)

```diff
-     var Hw = Uw(7981);
+   },
+   7870: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => QO
+     });
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(7078),
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(1386);
+     const aO = [...HO.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L414-L431` → after: `L180-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L180-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L180-L206) · [Before (L414-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L414-L431)

```diff
-       return function(ww) {
-         if (Array.isArray(ww)) return Yw(ww)
-       }(ww) || function(ww) {
-         if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
-       }(ww) || zw(ww) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function Mw(ww, Pw) {
-       var Uw = Object.keys(ww);
-       if (Object.getOwnPropertySymbols) {
-         var Fw = Object.getOwnPropertySymbols(ww);
-         Pw && (Fw = Fw.filter((function(Pw) {
-           return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
-         }))), Uw.push.apply(Uw, Fw)
- ... (2 more removed lines; see GitHub link above)
+       const {
+         disabled: DO,
+         hideWrapper: MO
+       } = OO, {
+         t: TO
+       } = (0, IO.E)(), SO = (OO.advancedMode ? aO.map((DO => [DO, OO.callbacks[DO]])) : HO.p.map((DO => [DO, OO.callbacks[DO]]))).map((OO => {
+         let [MO, TO] = OO;
+         return (0, kO.jsx)(LO, {
+           plugin: MO,
+           callbacks: TO,
+           disabled: DO
+         }, MO)
+       }));
+       return MO ? (0, kO.jsx)("div", {
+         className: "PluginsGrid",
+         children: SO
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L435-L492` → after: `L210-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L210-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L210-L251) · [Before (L435-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L435-L492)

```diff
-       for (var Pw = 1; Pw < arguments.length; Pw++) {
-         var Uw = null != arguments[Pw] ? arguments[Pw] : {};
-         Pw % 2 ? Mw(Object(Uw), !0).forEach((function(Pw) {
-           fw(ww, Pw, Uw[Pw])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Mw(Object(Uw)).forEach((function(Pw) {
-           Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
-         }))
-       }
-       return ww
-     }
- 
-     function fw(ww, Pw, Uw) {
-       return Pw in ww ? Object.defineProperty(ww, Pw, {
-         value: Uw,
-         enumerable: !0,
-         configurable: !0,
- ... (42 more removed lines; see GitHub link above)
+       let {
+         plugin: DO,
+         callbacks: {
+           isEnabled: MO,
+           eZ: TO
+         },
+         disabled: HO
+       } = OO;
+       const {
+         t: aO
+       } = (0, IO.E)(), QO = MO();
+       return (0, kO.jsxs)(uO.b, {
+         level: 2,
+         className: SO()("PluginCard", {
+           PluginCardEnabled: QO,
+           PluginCardDisabledForm: HO
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L494-L516` → after: `L253-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L253-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L253-L260) · [Before (L494-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L494-L516)

```diff
-     var Sw = "file-invalid-type",
-       iw = "file-too-large",
-       kw = "file-too-small",
-       xw = "too-many-files",
-       Gw = function(ww) {
-         ww = Array.isArray(ww) && 1 === ww.length ? ww[0] : ww;
-         var Pw = Array.isArray(ww) ? "one of ".concat(ww.join(", ")) : ww;
-         return {
-           code: Sw,
-           message: "File type must be ".concat(Pw)
-         }
-       },
-       vw = function(ww) {
-         return {
-           code: iw,
-           message: "File is larger than ".concat(ww, " ").concat(1 === ww ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+     const gO = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L519-L563` → after: `L263-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L263-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L263-L269) · [Before (L519-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L519-L563)

```diff
-         code: xw,
-         message: "Too many files"
-       };
- 
-     function Rw(ww, Pw) {
-       var Uw = "application/x-moz-file" === ww.type || (0, Hw.e)(ww, Pw);
-       return [Uw, Uw ? null : Gw(Pw)]
-     }
- 
-     function Ow(ww, Pw, Uw) {
-       if (Tw(ww.size))
-         if (Tw(Pw) && Tw(Uw)) {
-           if (ww.size > Uw) return [!1, vw(Uw)];
-           if (ww.size < Pw) return [!1, Cw(Pw)]
-         } else {
-           if (Tw(Pw) && ww.size < Pw) return [!1, Cw(Pw)];
- ... (29 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L565-L577` → after: `L271-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L271-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L271-L283) · [Before (L565-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L565-L577)

```diff
-     }
- 
-     function Xw(ww) {
-       return "audio/*" === ww || "video/*" === ww || "image/*" === ww || "text/*" === ww || /\w+\/[-+.\w]+/g.test(ww)
-     }
- 
-     function Nw(ww) {
-       return /^.*\.[\w]+$/.test(ww)
-     }
-     var bw = ["children"],
-       wP = ["open"],
-       PP = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       UP = ["refKey", "onChange", "onClick"];
+   },
+   38410: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => QO,
+       g: () => LO
+     });
+     var TO = MO(1564),
+       SO = (MO(63), MO(1348)),
+       HO = MO.n(SO),
+       IO = MO(7078),
+       uO = MO(383),
+       kO = MO(1489),
+       aO = MO(1386);
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L580-L637` → after: `L286-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L286-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L286-L320) · [Before (L580-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L580-L637)

```diff
-       return function(ww) {
-         if (Array.isArray(ww)) return jP(ww)
-       }(ww) || function(ww) {
-         if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
-       }(ww) || uP(ww) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function DP(ww, Pw) {
-       return function(ww) {
-         if (Array.isArray(ww)) return ww
-       }(ww) || function(ww, Pw) {
-         var Uw = null == ww ? null : "undefined" !== typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
-         if (null == Uw) return;
-         var Fw, Dw, uw = [],
- ... (42 more removed lines; see GitHub link above)
+       let {
+         value: DO,
+         onChange: MO,
+         showAll: SO,
+         disabled: QO = !1
+       } = OO;
+       const {
+         t: LO
+       } = (0, kO.E)();
+       return (0, aO.jsxs)("div", {
+         className: HO()("BloxdForm GamemodeForm", {
+           BasicOptions: !SO
+         }),
+         children: [(0, aO.jsx)("div", {
+           className: "SectionTitle",
+           children: LO("classic:defaultGamemode")
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L641-L653` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L324-L325) · [Before (L641-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L641-L653)

```diff
-       for (var Pw = 1; Pw < arguments.length; Pw++) {
-         var Uw = null != arguments[Pw] ? arguments[Pw] : {};
-         Pw % 2 ? pP(Object(Uw), !0).forEach((function(Pw) {
-           LP(ww, Pw, Uw[Pw])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : pP(Object(Uw)).forEach((function(Pw) {
-           Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
-         }))
-       }
-       return ww
-     }
- 
-     function LP(ww, Pw, Uw) {
-       return Pw in ww ? Object.defineProperty(ww, Pw, {
+       let {
+         mapTypes: DO,
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L655-L1075` → after: `L327-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L327-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L327-L359) · [Before (L655-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L655-L1075)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ww[Pw] = Uw, ww
-     }
- 
-     function KP(ww, Pw) {
-       if (null == ww) return {};
-       var Uw, Fw, Dw = function(ww, Pw) {
-         if (null == ww) return {};
-         var Uw, Fw, Dw = {},
-           uw = Object.keys(ww);
-         for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || (Dw[Uw] = ww[Uw]);
-         return Dw
-       }(ww, Pw);
-       if (Object.getOwnPropertySymbols) {
- ... (405 more removed lines; see GitHub link above)
+         onChange: SO,
+         showAll: QO,
+         disabled: LO = !1,
+         children: gO
+       } = OO;
+       const {
+         t: zO
+       } = (0, kO.E)();
+       return (0, aO.jsxs)("div", {
+         className: HO()("BloxdForm MapTypeForm", {
+           BasicOptions: !QO
+         }),
+         children: [(0, aO.jsx)("div", {
+           className: "SectionTitle",
+           children: zO("customLobby:mapType")
+         }), (0, aO.jsx)(TO.b, {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1078-L1116` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/156.js#L362-L364) · [Before (L1078-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/156.js#L1078-L1116)

```diff
- 
-     function EP(ww, Pw) {
-       switch (Pw.type) {
-         case "focus":
-           return oP(oP({}, ww), {}, {
-             pY: !0
-           });
-         case "blur":
-           return oP(oP({}, ww), {}, {
-             pY: !1
-           });
-         case "openDialog":
-           return oP(oP({}, QP), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
- ... (23 more removed lines; see GitHub link above)
+   },
+   7866: () => {},
+   38400: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5-L19478` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L4) · [Before (L5-L19478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L5-L19478)

```diff
-   9117: function(ww, Pw, Uw) {
-     var Fw;
-     ! function() {
-       var Dw, uw = 1e9,
-         jw = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         pw = !0,
-         ow = "[DecimalError] ",
-         Lw = ow + "Invalid argument: ",
-         Kw = ow + "Exponent out of range: ",
-         tw = Math.floor,
- ... (19458 more removed lines; see GitHub link above)
+   38419: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19482-L19648` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L8) · [Before (L19482-L19648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19482-L19648)

```diff
-     var Fw = function(ww, Pw) {
-       for (var Uw = arguments.length, Fw = new Array(Uw > 2 ? Uw - 2 : 0), Dw = 2; Dw < Uw; Dw++) Fw[Dw - 2] = arguments[Dw]
-     }
-   },
-   9140: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => pw,
-       h: () => ew,
-       l: () => Lw
-     });
-     Uw(8390), Uw(76), Uw(8243);
- 
-     function Fw(ww) {
-       return Fw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
-         return typeof ww
-       } : function(ww) {
- ... (151 more removed lines; see GitHub link above)
+     var TO = MO(1348),
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19650-L19680` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L10-L12) · [Before (L19650-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19650-L19680)

```diff
-       pw = Uw(8147),
-       ow = Uw.n(pw),
-       Lw = Uw(8243),
-       Kw = Uw.n(Lw),
-       tw = Uw(8064),
-       ew = Uw.n(tw),
-       Qw = Uw(76),
-       hw = Uw(8410),
-       Ew = Uw(8143),
-       Zw = Uw(8414),
-       gw = Uw(8416),
-       Ww = ["children"],
-       nw = ["children"];
- 
-     function sw(ww, Pw) {
-       if (null == ww) return {};
- ... (15 more removed lines; see GitHub link above)
+       HO = MO(63),
+       IO = MO(7035),
+       uO = MO(1386);
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19683-L19687` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L15-L29) · [Before (L19683-L19687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19683-L19687)

```diff
-       return aw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
-         return typeof ww
-       } : function(ww) {
-         return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
-       }, aw(ww)
+       let {
+         locked: DO,
+         children: MO
+       } = OO;
+       const TO = (0, HO.useRef)(null),
+         kO = (0, IO.e)(TO, "y");
+       return (0, uO.jsx)("div", {
+         ref: TO,
+         className: SO()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: kO.before,
+           CreateCustomLobbyBodyMoreBelow: kO.after
+         }),
+         "data-pad-ignore": DO || void 0,
+         children: MO
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19689-L19715` → after: `L31-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L31-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L31-L56) · [Before (L19689-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19689-L19715)

```diff
-     var Aw = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
-         touchend: "onTouchEnd",
-         touchmove: "onTouchMove",
-         touchstart: "onTouchStart",
-         contextmenu: "onContextMenu",
-         dblclick: "onDoubleClick"
-       },
- ... (11 more removed lines; see GitHub link above)
+   },
+   41731: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       showFirstWorldSetupPopup: () => XO
+     });
+     MO(7866), MO(38400);
+     var TO = MO(7078),
+       SO = MO(63),
+       HO = MO(3053),
+       IO = MO(1489),
+       uO = MO(1804),
+       kO = MO(38419),
+       aO = MO(1844),
+       QO = MO(7870),
+       LO = MO(1940),
+       gO = MO(1602),
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19717-L19783` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L58-L73) · [Before (L19717-L19783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19717-L19783)

```diff
- 
-     function Mw(ww, Pw) {
-       var Uw = [],
-         Fw = [];
-       return Fw = Array.isArray(Pw) ? Pw.map((function(ww) {
-         return lw(ww)
-       })) : [lw(Pw)], qw(ww).forEach((function(ww) {
-         var Pw = Dw()(ww, "type.displayName") || Dw()(ww, "type.name"); - 1 !== Fw.indexOf(Pw) && Uw.push(ww)
-       })), Uw
-     }
- 
-     function mw(ww, Pw) {
-       var Uw = Mw(ww, Pw);
-       return Uw && Uw[0]
-     }
-     var fw = function(ww) {
- ... (51 more removed lines; see GitHub link above)
+       uO.NotificationProvider.showCustomPopup({
+         body: MO => (0, xO.jsx)(pO, {
+           flow: DO,
+           close: MO,
+           ...OO
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         ignoreBackgroundPress: !0,
+         onExitButton: () => {
+           DO.requestClose("x")
+         },
+         dismiss: () => {
+           DO.requestClose("back")
+         },
+         onClose: () => {
+           DO.closed = !0, DO.requested || (0, PO.j)("none")
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19785-L19848` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L75) · [Before (L19785-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19785-L19848)

```diff
-         return !1
-       },
-       xw = function(ww, Pw) {
-         var Uw = [],
-           Fw = {};
-         return qw(ww).forEach((function(ww, Dw) {
-           if (zw(ww)) Uw.push(ww);
-           else if (ww) {
-             var uw = lw(ww.type),
-               jw = Pw[uw] || {},
-               pw = jw.handler,
-               ow = jw.once;
-             if (pw && (!ow || !Fw[uw])) {
-               var Lw = pw(ww, uw, Dw);
-               Uw.push(Lw), Fw[uw] = !0
-             }
- ... (48 more removed lines; see GitHub link above)
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19852-L19901` → after: `L79-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L79-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L79-L106) · [Before (L19852-L19901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19852-L19901)

```diff
-       for (var Pw = 1; Pw < arguments.length; Pw++) {
-         var Uw = null != arguments[Pw] ? arguments[Pw] : {};
-         Pw % 2 ? pw(Object(Uw), !0).forEach((function(Pw) {
-           Lw(ww, Pw, Uw[Pw])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : pw(Object(Uw)).forEach((function(Pw) {
-           Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
-         }))
-       }
-       return ww
-     }
- 
-     function Lw(ww, Pw, Uw) {
-       return (Pw = function(ww) {
-         var Pw = function(ww, Pw) {
-           if ("object" != jw(ww) || !ww) return ww;
-           var Uw = ww[Symbol.toPrimitive];
- ... (34 more removed lines; see GitHub link above)
+       let {
+         flow: DO,
+         close: MO,
+         onCreating: uO,
+         onCreated: XO,
+         onFailedClosed: pO,
+         join: wO
+       } = OO;
+       const {
+         t: CO
+       } = (0, IO.E)(), [ZO, KO] = (0, SO.useState)(TO.D), [UO, sO] = (0, SO.useState)(!1), [AO, RO] = (0, SO.useState)(!1), [jO, eO] = (0, SO.useState)(""), yO = (0, SO.useRef)(performance.now()), iO = (0, zO.b)();
+       (0, SO.useEffect)((() => {
+         (0, PO.t)()
+       }), []);
+       const YO = () => (performance.now() - yO.current) / 1e3,
+         WO = OO => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19903-L19917` → after: `L108-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L108-L122) · [Before (L19903-L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19903-L19917)

```diff
-         })))
-       }), []) : (Uw || []).map((function(ww) {
-         var Pw = ww.item,
-           Uw = Pw.type.defaultProps,
-           Fw = void 0 !== Uw ? ow(ow({}, Uw), Pw.props) : {},
-           uw = Fw.dataKey,
-           jw = Fw.name,
-           pw = Fw.legendType;
-         return {
-           inactive: Fw.hide,
-           dataKey: uw,
-           type: ew.iconType || pw || "square",
-           color: (0, Dw.U)(Pw),
-           value: jw || uw,
-           payload: Fw
+         }),
+         fO = OO => {
+           (0, PO.g)(OO, YO()), DO.requested = !0, RO(!0), uO(!0), eO(""), (0, PO.q)(ZO), HO.e.createPersonalWorld(ZO).then((OO => {
+             uO(!1);
+             const TO = XO(OO);
+             !DO.closed && iO.current ? (MO(), wO(OO)) : TO || (0, PO.j)("LL")
+           }), (OO => {
+             if (console.error("Failed to create personal world:", OO), uO(!1), DO.requested = !1, DO.closed || !iO.current) return (0, PO.j)("none"), void pO(OO);
+             eO(OO.message), RO(!1)
+           }))
+         };
+       (0, SO.useLayoutEffect)((() => {
+         DO.requestClose = OO => {
+           if (DO.requested || jO) return (0, PO.g)(OO, YO()), void MO();
+           fO(OO)
```

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19919-L19921` → after: `L124-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L124-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L124-L197) · [Before (L19919-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19919-L19921)

```diff
-       })), ow(ow(ow({}, ew), Fw.e.getWithHeight(Lw, jw)), {}, {
-         payload: Kw,
-         item: Lw
+       }));
+       const NO = (0, PO.e)(ZO, CO);
+       return (0, xO.jsxs)("div", {
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, xO.jsx)(gO.b, {
+           children: CO("homePage:myWorld")
+         }), (0, xO.jsxs)("div", {
+           className: "FirstWorldSetupLead",
+           children: [(0, xO.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+             children: NO
+           }), (0, xO.jsx)(LO.m, {
+             className: "FirstWorldSetupPlay",
+             padDefaultFocus: !0,
+             loading: AO,
+             onClick: () => {
+ ... (58 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19925` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L201) · [Before (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19925)

```diff
-   8922: (ww, Pw, Uw) => {
+   7870: (OO, DO, MO) => {
```

#### 12. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19929` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L205) · [Before (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19929)

```diff
-     var Fw = Uw(8930),
+     var TO = MO(1348),
```

#### 13. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19931-L19932` → after: `L207-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L207-L211) · [Before (L19931-L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19931-L19932)

```diff
-       uw = Uw(8243),
-       jw = Uw.n(uw);
+       HO = MO(7078),
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(1386);
+     const aO = [...HO.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 14. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19934-L19935` → after: `L213-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L213-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L213-L240) · [Before (L19934-L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19934-L19935)

```diff
-     function pw(ww, Pw, Uw) {
-       return !0 === Pw ? Dw()(ww, Uw) : jw()(Pw) ? Dw()(ww, Pw) : ww
+     function QO(OO) {
+       const {
+         disabled: DO,
+         hideWrapper: MO
+       } = OO, {
+         t: TO
+       } = (0, IO.E)(), SO = (OO.advancedMode ? aO.map((DO => [DO, OO.callbacks[DO]])) : HO.p.map((DO => [DO, OO.callbacks[DO]]))).map((OO => {
+         let [MO, TO] = OO;
+         return (0, kO.jsx)(LO, {
+           plugin: MO,
+           callbacks: TO,
+           disabled: DO
+         }, MO)
+       }));
+       return MO ? (0, kO.jsx)("div", {
+         className: "PluginsGrid",
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19951-L19972` → after: `L244-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L244-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L244-L270) · [Before (L19951-L19972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19951-L19972)

```diff
-       return jw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
-         return typeof ww
-       } : function(ww) {
-         return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
-       }, jw(ww)
-     }
-     var pw = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       ow = ["points", "pathLength"],
-       Lw = {
-         svg: ["viewBox", "children"],
-         polygon: ow,
-         polyline: ow
-       },
-       Kw = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       tw = function(ww, Pw) {
-         if (!ww || "function" === typeof ww || "boolean" === typeof ww) return null;
- ... (6 more removed lines; see GitHub link above)
+       let {
+         plugin: DO,
+         callbacks: {
+           isEnabled: MO,
+           eZ: TO
+         },
+         disabled: HO
+       } = OO;
+       const {
+         t: aO
+       } = (0, IO.E)(), QO = MO();
+       return (0, kO.jsxs)(uO.b, {
+         level: 2,
+         className: SO()("PluginCard", {
+           PluginCardEnabled: QO,
+           PluginCardDisabledForm: HO
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19974` → after: `L272-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L272-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L272-L294) · [Before (L19974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19974)

```diff
-         })), Dw
+         }), (0, kO.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, kO.jsx)("div", {
+             className: "PluginCardTitle",
+             children: aO(gO[DO])
+           }), (0, kO.jsx)("div", {
+             className: "PluginCardDescription",
+             children: aO(zO[DO])
+           })]
+         }), (0, kO.jsx)("span", {
+           className: "PluginCardToggleLabel",
+           children: aO(QO ? "general:on" : "general:off")
+         })]
+       })
+     }
+     const gO = {
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19976-L20032` → after: `L296-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L296-L303) · [Before (L19976-L20032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L19976-L20032)

```diff
-       ew = function(ww, Pw, Uw) {
-         if (!uw()(ww) || "object" !== jw(ww)) return null;
-         var Fw = null;
-         return Object.keys(ww).forEach((function(Dw) {
-           var uw = ww[Dw];
-           Kw.includes(Dw) && "function" === typeof uw && (Fw || (Fw = {}), Fw[Dw] = function(ww, Pw, Uw) {
-             return function(Fw) {
-               return ww(Pw, Uw, Fw), null
-             }
-           }(uw, Pw, Uw))
-         })), Fw
-       }
-   },
-   8412: (ww, Pw) => {
-     var Uw, Fw = Symbol.for("react.element"),
-       Dw = Symbol.for("react.portal"),
- ... (41 more removed lines; see GitHub link above)
+       zO = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 18. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20062` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L306) · [Before (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L20062)

```diff
-   9068: (ww, Pw, Uw) => {
+   38410: (OO, DO, MO) => {
```

#### 19. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20067-L20119` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L311-L317) · [Before (L20067-L20119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L20067-L20119)

```diff
-     var Fw = Uw(9073),
-       Dw = Uw(9075);
- 
-     function uw() {
-       var ww, Pw, Uw = (0, Dw.e)().unknown(void 0),
-         jw = Uw.domain,
-         pw = Uw.range,
-         ow = 0,
-         Lw = 1,
-         Kw = !1,
-         tw = 0,
-         ew = 0,
-         Qw = .5;
- 
-       function hw() {
-         var Uw = jw().length,
- ... (37 more removed lines; see GitHub link above)
+     var TO = MO(1564),
+       SO = (MO(63), MO(1348)),
+       HO = MO.n(SO),
+       IO = MO(7078),
+       uO = MO(383),
+       kO = MO(1489),
+       aO = MO(1386);
```

#### 20. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20207-L20208` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L321-L324) · [Before (L20207-L20208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L20207-L20208)

```diff
-         _intern: Uw,
-         _key: Fw
+         value: DO,
+         onChange: MO,
+         showAll: SO,
+         disabled: QO = !1
```

#### 21. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20210-L20211` → after: `L326-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L326-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L326-L354) · [Before (L20210-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L20210-L20211)

```diff
-       const Dw = Fw(Pw);
-       return Uw.has(Dw) ? Uw.get(Dw) : (Uw.set(Dw, Pw), Pw)
+       const {
+         t: LO
+       } = (0, kO.E)();
+       return (0, aO.jsxs)("div", {
+         className: HO()("BloxdForm GamemodeForm", {
+           BasicOptions: !SO
+         }),
+         children: [(0, aO.jsx)("div", {
+           className: "SectionTitle",
+           children: LO("classic:defaultGamemode")
+         }), (0, aO.jsx)(TO.b, {
+           level: 2,
+           className: "SectionBody",
+           children: IO.M.map((OO => SO || (0, IO.H)(OO) ? (0, aO.jsx)("button", {
+             type: "button",
+             className: HO()("WorldGamemode", {
+ ... (13 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20214` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L357) · [Before (L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L20214)

```diff
-     function jw(ww, Pw) {
+     function LO(OO) {
```

#### 23. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20216-L20217` → after: `L359-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L359-L364) · [Before (L20216-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L20216-L20217)

```diff
-         _intern: Uw,
-         _key: Fw
+         mapTypes: DO,
+         value: MO,
+         onChange: SO,
+         showAll: QO,
+         disabled: LO = !1,
+         children: gO
```

#### 24. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20219-L20372` → after: `L366-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L366-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L366-L394) · [Before (L20219-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L20219-L20372)

```diff
-       const Dw = Fw(Pw);
-       return Uw.has(Dw) && (Pw = Uw.get(Dw), Uw.delete(Dw)), Pw
-     }
- 
-     function pw(ww) {
-       return null !== ww && "object" === typeof ww ? ww.valueOf() : ww
-     }
-     var ow = Uw(9073);
-     const Lw = Symbol("implicit");
- 
-     function Kw() {
-       var ww = new Fw,
-         Pw = [],
-         Uw = [],
-         Dw = Lw;
- 
- ... (138 more removed lines; see GitHub link above)
+       const {
+         t: zO
+       } = (0, kO.E)();
+       return (0, aO.jsxs)("div", {
+         className: HO()("BloxdForm MapTypeForm", {
+           BasicOptions: !QO
+         }),
+         children: [(0, aO.jsx)("div", {
+           className: "SectionTitle",
+           children: zO("customLobby:mapType")
+         }), (0, aO.jsx)(TO.b, {
+           level: 2,
+           className: "SectionBody",
+           children: DO.map((OO => QO || (0, IO.I)(OO) ? (0, aO.jsx)("button", {
+             type: "button",
+             className: HO()("MapType", {
+ ... (13 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20376-L20391` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/157.js#L397-L398) · [Before (L20376-L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/157.js#L20376-L20391)

```diff
-   8898: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => uw
-     });
-     var Fw = !0,
-       Dw = "Invariant failed";
- 
-     function uw(ww, Pw) {
-       if (!ww) {
-         if (Fw) throw new Error(Dw);
-         var Uw = "function" === typeof Pw ? Pw() : Pw,
-           uw = Uw ? "".concat(Dw, ": ").concat(Uw) : Dw;
-         throw new Error(uw)
-       }
-     }
-   }
+   7866: () => {},
+   38400: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 730];
+ export const ids = [158];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L5` → after: `L4-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/158.js#L4-L1113) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/158.js#L4-L5)

```diff
-   7971: (ww, Pw, Uw) => {
-     var Fw = Uw(7974);
+   7926: (OO, DO) => {
+     DO.e = function(OO, DO) {
+       if (OO && DO) {
+         var MO = Array.isArray(DO) ? DO : DO.split(","),
+           TO = OO.name || "",
+           SO = (OO.type || "").toLowerCase(),
+           HO = SO.replace(/\/.*$/, "");
+         return MO.some((function(OO) {
+           var DO = OO.trim().toLowerCase();
+           return "." === DO.charAt(0) ? TO.toLowerCase().endsWith(DO) : DO.endsWith("/*") ? HO === DO.replace(/\/.*$/, "") : SO === DO
+         }))
+       }
+       return !0
+     }
+   },
+   7900: (OO, DO, MO) => {
+ ... (1094 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L5-L19493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L5-L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L5-L19493) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   9703: (ww, Pw, Uw) => {
+   9177: function(OO, DO, MO) {
+     var TO;
+     ! function() {
+       var SO, HO = 1e9,
+         IO = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         uO = !0,
+         kO = "[DecimalError] ",
+         aO = kO + "Invalid argument: ",
+         QO = kO + "Exponent out of range: ",
+         LO = Math.floor,
+ ... (19473 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L12-L15` → after: `L19501-L19554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19501-L19554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L19501-L19554) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L12-L15)

```diff
-     Object.defineProperty(Pw, "__esModule", {
-       value: !0
-     }), Pw.default = void 0;
-     var Dw = tw(Uw(1390)),
+ 
+     function SO(OO, DO) {
+       var MO = Object.keys(OO);
+       if (Object.getOwnPropertySymbols) {
+         var TO = Object.getOwnPropertySymbols(OO);
+         DO && (TO = TO.filter((function(DO) {
+           return Object.getOwnPropertyDescriptor(OO, DO).enumerable
+         }))), MO.push.apply(MO, TO)
+       }
+       return MO
+     }
+ 
+     function HO(OO) {
+       for (var DO = 1; DO < arguments.length; DO++) {
+         var MO = null != arguments[DO] ? arguments[DO] : {};
+         DO % 2 ? SO(Object(MO), !0).forEach((function(DO) {
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L17-L19` → after: `L19556-L19574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19556-L19574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L19556-L19574) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L17-L19)

```diff
-         if (!Pw && ww && ww.__esModule) return ww;
-         if (null === ww || "object" !== Fw(ww) && "function" !== typeof ww) return {
-           default: ww
+         var MO = OO.x,
+           TO = OO.y,
+           SO = DO.cx,
+           HO = DO.cy,
+           IO = function(OO, DO) {
+             var MO = OO.x,
+               TO = OO.y,
+               SO = DO.x,
+               HO = DO.y;
+             return Math.sqrt(Math.pow(MO - SO, 2) + Math.pow(TO - HO, 2))
+           }({
+             x: MO,
+             y: TO
+           }, {
+             x: SO,
+             y: HO
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L21-L24` → after: `L19576-L19668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19576-L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L19576-L19668) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L21-L24)

```diff
-         var Uw = Kw(Pw);
-         if (Uw && Uw.has(ww)) return Uw.get(ww);
-         var Dw = {},
-           uw = Object.defineProperty && Object.getOwnPropertyDescriptor;
+         var uO = (MO - SO) / IO,
+           aO = Math.acos(uO);
+         return TO > HO && (aO = 2 * Math.PI - aO), {
+           radius: IO,
+           angle: kO(aO),
+           angleInRadian: aO
+         }
+       },
+       LO = function(OO, DO) {
+         var MO = DO.startAngle,
+           TO = DO.endAngle,
+           SO = Math.floor(MO / 360),
+           HO = Math.floor(TO / 360);
+         return OO + 360 * Math.min(SO, HO)
+       },
+       gO = function(OO, DO) {
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L26-L35` → after: `L19670-L19680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19670-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L19670-L19680) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L26-L35)

```diff
-           if ("default" !== jw && Object.prototype.hasOwnProperty.call(ww, jw)) {
-             var pw = uw ? Object.getOwnPropertyDescriptor(ww, jw) : null;
-             pw && (pw.get || pw.set) ? Object.defineProperty(Dw, jw, pw) : Dw[jw] = ww[jw]
-           } Dw.default = ww, Uw && Uw.set(ww, Dw);
-         return Dw
-       }(Uw(76)),
-       jw = tw(Uw(7966)),
-       pw = tw(Uw(9710)),
-       ow = Uw(9714),
-       Lw = Uw(1428);
+           if (Object.prototype.hasOwnProperty.call(OO, TO)) {
+             if (DO.indexOf(TO) >= 0) continue;
+             MO[TO] = OO[TO]
+           } return MO
+       }(OO, DO);
+       if (Object.getOwnPropertySymbols) {
+         var HO = Object.getOwnPropertySymbols(OO);
+         for (TO = 0; TO < HO.length; TO++) MO = HO[TO], DO.indexOf(MO) >= 0 || Object.prototype.propertyIsEnumerable.call(OO, MO) && (SO[MO] = OO[MO])
+       }
+       return SO
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L38-L43` → after: `L19683-L19725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19683-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L19683-L19725) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var Pw = new WeakMap,
-         Uw = new WeakMap;
-       return (Kw = function(ww) {
-         return ww ? Uw : Pw
-       })(ww)
+       return ZO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
+         return typeof OO
+       } : function(OO) {
+         return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
+       }, ZO(OO)
+     }
+     var KO = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L46-L48` → after: `L19728-L19809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19728-L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L19728-L19809) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L46-L48)

```diff
-     function tw(ww) {
-       return ww && ww.__esModule ? ww : {
-         default: ww
+     function eO(OO, DO) {
+       var MO = jO(OO, DO);
+       return MO && MO[0]
+     }
+     var yO = function(OO) {
+         if (!OO || !OO.props) return !1;
+         var DO = OO.props,
+           MO = DO.width,
+           TO = DO.height;
+         return !(!(0, PO.y)(MO) || MO <= 0 || !(0, PO.y)(TO) || TO <= 0)
+       },
+       iO = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       YO = function(OO) {
+         return OO && OO.type && kO()(OO.type) && iO.indexOf(OO.type) >= 0
+       },
+       WO = function(OO) {
+ ... (66 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L53-L65` → after: `L19841-L19896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19841-L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L19841-L19896) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L53-L65)

```diff
-       var Uw = "undefined" !== typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
-       if (!Uw) {
-         if (Array.isArray(ww) || (Uw = function(ww, Pw) {
-             if (!ww) return;
-             if ("string" === typeof ww) return Qw(ww, Pw);
-             var Uw = Object.prototype.toString.call(ww).slice(8, -1);
-             "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
-             if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
-             if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return Qw(ww, Pw)
-           }(ww)) || Pw && ww && "number" === typeof ww.length) {
-           Uw && (ww = Uw);
-           var Fw = 0,
-             Dw = function() {};
+       var MO = Object.keys(OO);
+       if (Object.getOwnPropertySymbols) {
+         var TO = Object.getOwnPropertySymbols(OO);
+         DO && (TO = TO.filter((function(DO) {
+           return Object.getOwnPropertyDescriptor(OO, DO).enumerable
+         }))), MO.push.apply(MO, TO)
+       }
+       return MO
+     }
+ 
+     function kO(OO) {
+       for (var DO = 1; DO < arguments.length; DO++) {
+         var MO = null != arguments[DO] ? arguments[DO] : {};
+         DO % 2 ? uO(Object(MO), !0).forEach((function(DO) {
+           aO(OO, DO, MO[DO])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(MO)) : uO(Object(MO)).forEach((function(DO) {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L67-L79` → after: `L19898-L19901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19898-L19901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L19898-L19901) · [Before (L67-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L67-L79)

```diff
-             s: Dw,
-             n: function() {
-               return Fw >= ww.length ? {
-                 done: !0
-               } : {
-                 done: !1,
-                 value: ww[Fw++]
-               }
-             },
-             e: function(ww) {
-               throw ww
-             },
-             f: Dw
+             type: aO.props.iconType || MO.props.legendType,
+             value: OO.name,
+             color: OO.fill,
+             payload: OO
```

#### 10. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L82` → after: `L19919-L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19919-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L19919-L19986) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L82)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       })), kO(kO(kO({}, gO), TO.d.getWithHeight(aO, IO)), {}, {
+         payload: QO,
+         item: aO
+       })
+     }
+   },
+   8944: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => uO
+     });
+     var TO = MO(8949),
+       SO = MO.n(TO),
+       HO = MO(8178),
+       IO = MO.n(HO);
+ 
+     function uO(OO, DO, MO) {
+ ... (52 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L84-L102` → after: `L19988-L20031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19988-L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L19988-L20031) · [Before (L84-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L84-L102)

```diff
-       var uw, jw = !0,
-         pw = !1;
-       return {
-         s: function() {
-           Uw = Uw.call(ww)
-         },
-         n: function() {
-           var ww = Uw.next();
-           return jw = ww.done, ww
-         },
-         e: function(ww) {
-           pw = !0, uw = ww
-         },
-         f: function() {
-           try {
-             jw || null == Uw.return || Uw.return()
- ... (3 more removed lines; see GitHub link above)
+   },
+   8364: (OO, DO) => {
+     var MO, TO = Symbol.for("react.element"),
+       SO = Symbol.for("react.portal"),
+       HO = Symbol.for("react.fragment"),
+       IO = Symbol.for("react.strict_mode"),
+       uO = Symbol.for("react.profiler"),
+       kO = Symbol.for("react.provider"),
+       aO = Symbol.for("react.context"),
+       QO = Symbol.for("react.server_context"),
+       LO = Symbol.for("react.forward_ref"),
+       gO = Symbol.for("react.suspense"),
+       zO = Symbol.for("react.suspense_list"),
+       EO = Symbol.for("react.memo"),
+       PO = Symbol.for("react.lazy"),
+       xO = Symbol.for("react.offscreen");
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L107-L110` → after: `L20121-L20125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20121-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20121-L20125) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L107-L110)

```diff
-     function Qw(ww, Pw) {
-       (null == Pw || Pw > ww.length) && (Pw = ww.length);
-       for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
-       return Fw
+     function IO(OO) {
+       var DO = OO.copy;
+       return OO.padding = OO.paddingOuter, delete OO.paddingInner, delete OO.paddingOuter, OO.copy = function() {
+         return IO(DO())
+       }, OO
```

#### 13. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L114-L116` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20134-L20141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20134-L20141) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L114-L116)

```diff
-       for (var Uw = 0; Uw < Pw.length; Uw++) {
-         var Fw = Pw[Uw];
-         Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, Fw.key, Fw)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(OO);
+           break;
+         default:
+           this.range(DO).domain(OO)
```

#### 14. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L121-L123` → after: `L20147-L20156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20147-L20156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20147-L20156) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L121-L123)

```diff
-       return Ew = Object.setPrototypeOf || function(ww, Pw) {
-         return ww.__proto__ = Pw, ww
-       }, Ew(ww, Pw)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof OO ? this.interpolator(OO) : this.range(OO);
+           break;
+         default:
+           this.domain(OO), "function" === typeof DO ? this.interpolator(DO) : this.range(DO)
+       }
+       return this
```

#### 15. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L125-L147` → after: `L20158-L20191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20158-L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20158-L20191) · [Before (L125-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L125-L147)

```diff
- 
-     function Zw(ww) {
-       var Pw = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (ww) {
-           return !1
-         }
-       }();
-       return function() {
-         var Uw, Dw = Ww(ww);
-         if (Pw) {
-           var uw = Ww(this).constructor;
- ... (7 more removed lines; see GitHub link above)
+     MO.d(DO, {
+       c: () => SO,
+       e: () => TO
+     })
+   },
+   9124: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => QO,
+       f: () => aO
+     });
+     class TO extends Map {
+       constructor(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L151-L153` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20196-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20196-L20202) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L151-L153)

```diff
-     function gw(ww) {
-       if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return ww
+     function SO(OO, DO) {
+       let {
+         _intern: MO,
+         _key: TO
+       } = OO;
+       const SO = TO(DO);
+       return MO.has(SO) ? MO.get(SO) : DO
```

#### 17. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L156-L159` → after: `L20205-L20211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20205-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20205-L20211) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L156-L159)

```diff
-     function Ww(ww) {
-       return Ww = Object.setPrototypeOf ? Object.getPrototypeOf : function(ww) {
-         return ww.__proto__ || Object.getPrototypeOf(ww)
-       }, Ww(ww)
+     function HO(OO, DO) {
+       let {
+         _intern: MO,
+         _key: TO
+       } = OO;
+       const SO = TO(DO);
+       return MO.has(SO) ? MO.get(SO) : (MO.set(SO, DO), DO)
```

#### 18. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L162-L168` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20214-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20214-L20220) · [Before (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L162-L168)

```diff
-     function nw(ww, Pw, Uw) {
-       return Pw in ww ? Object.defineProperty(ww, Pw, {
-         value: Uw,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ww[Pw] = Uw, ww
+     function IO(OO, DO) {
+       let {
+         _intern: MO,
+         _key: TO
+       } = OO;
+       const SO = TO(DO);
+       return MO.has(SO) && (DO = MO.get(SO), MO.delete(SO)), DO
```

#### 19. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L202-L465` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20223-L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20223-L20224) · [Before (L202-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L202-L465)

```diff
-         function jw(ww, Pw) {
-           var Uw;
-           return function(ww, Pw) {
-             if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
-           }(this, jw), nw(gw(Uw = uw.call(this, ww, Pw)), "handleFormat", (function(ww) {
-             var Pw = Uw.props.format;
-             return Pw ? Pw(ww) : ww
-           })), nw(gw(Uw), "handleUpdate", (function() {
-             if (Uw.slider) {
-               var ww = Uw.props.orientation,
-                 Pw = (0, ow.capitalize)(sw.orientation[ww].dimension),
-                 Fw = Uw.slider["offset".concat(Pw)],
-                 Dw = Uw.handle["offset".concat(Pw)];
-               Uw.setState({
-                 limit: Fw - Dw,
-                 grab: Dw / 2
- ... (248 more removed lines; see GitHub link above)
+     function uO(OO) {
+       return null !== OO && "object" === typeof OO ? OO.valueOf() : OO
```

#### 20. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L467-L469` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20226-L20227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20226-L20227) · [Before (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L467-L469)

```diff
-   },
-   7971: (ww, Pw, Uw) => {
-     var Fw = Uw(7974);
+     var kO = MO(9116);
+     const aO = Symbol("implicit");
```

#### 21. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L471` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20229-L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20229-L20233) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L471)

```diff
-     function Dw() {}
+     function QO() {
+       var OO = new TO,
+         DO = [],
+         MO = [],
+         SO = aO;
```

#### 22. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L473-L478` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20235-L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20235-L20239) · [Before (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L473-L478)

```diff
-     function uw() {}
-     uw.resetWarningCache = Dw, ww.exports = function() {
-       function ww(ww, Pw, Uw, Dw, uw, jw) {
-         if (jw !== Fw) {
-           var pw = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw pw.name = "Invariant Violation", pw
+       function HO(TO) {
+         let HO = OO.get(TO);
+         if (void 0 === HO) {
+           if (SO !== aO) return SO;
+           OO.set(TO, HO = DO.push(TO) - 1)
```

#### 23. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L481-L482` → after: `L20243-L20246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20243-L20246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20243-L20246) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L481-L482)

```diff
- 
-       function Pw() {
+       return HO.domain = function(MO) {
+         if (!arguments.length) return DO.slice();
+         DO = [], OO = new TO;
+         for (const TO of MO) OO.has(TO) || OO.set(TO, DO.push(TO) - 1);
```

#### 24. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L484-L509` → after: `L20248-L20254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20248-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20248-L20254) · [Before (L484-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L484-L509)

```diff
-       }
-       ww.isRequired = ww;
-       var Uw = {
-         array: ww,
-         bigint: ww,
-         bool: ww,
-         func: ww,
-         number: ww,
-         object: ww,
-         string: ww,
-         symbol: ww,
-         any: ww,
-         arrayOf: Pw,
-         element: ww,
-         elementType: ww,
-         instanceOf: Pw,
- ... (10 more removed lines; see GitHub link above)
+       }, HO.range = function(OO) {
+         return arguments.length ? (MO = Array.from(OO), HO) : MO.slice()
+       }, HO.unknown = function(OO) {
+         return arguments.length ? (SO = OO, HO) : SO
+       }, HO.copy = function() {
+         return QO(DO, MO).unknown(SO)
+       }, kO.e.apply(HO, arguments), HO
```

#### 25. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L512-L520` → after: `L20257-L20259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20257-L20259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20257-L20259) · [Before (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L512-L520)

```diff
-   7966: (ww, Pw, Uw) => {
-     ww.exports = Uw(7971)()
-   },
-   7974: ww => {
-     ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   9710: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       default: () => dw
+   9195: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO
```

#### 26. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L522-L649` → after: `L20261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20261) · [Before (L522-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L522-L649)

```diff
-     var Fw = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function ww(ww, Pw) {
-           var Uw = -1;
-           return ww.some((function(ww, Fw) {
-             return ww[0] === Pw && (Uw = Fw, !0)
-           })), Uw
-         }
-         return function() {
-           function Pw() {
-             this.__entries__ = []
-           }
-           return Object.defineProperty(Pw.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
- ... (112 more removed lines; see GitHub link above)
+     Array.prototype.slice;
```

#### 27. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L652` → after: `L20264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20264) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L652)

```diff
-       return parseFloat(ww) || 0
+       return "object" === typeof OO && "length" in OO ? OO : Array.from(OO)
```

#### 28. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L654` → after: `L20266-L20267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20266-L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20266-L20267) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L654)

```diff
- 
+   },
+   9069: (OO, DO, MO) => {
```

#### 29. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L656-L659` → after: `L20269-L20271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20269-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20269-L20271) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L656-L659)

```diff
-       for (var Pw = [], Uw = 1; Uw < arguments.length; Uw++) Pw[Uw - 1] = arguments[Uw];
-       return Pw.reduce((function(Pw, Uw) {
-         return Pw + Qw(ww["border-" + Uw + "-width"])
-       }), 0)
+       return function() {
+         return OO
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L663-L671` → after: `L20287-L20299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20287-L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20287-L20299) · [Before (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L663-L671)

```diff
-       var Pw = ww.clientWidth,
-         Uw = ww.clientHeight;
-       if (!Pw && !Uw) return ew;
-       var Fw = tw(ww).getComputedStyle(ww),
-         Dw = function(ww) {
-           for (var Pw = {}, Uw = 0, Fw = ["top", "right", "bottom", "left"]; Uw < Fw.length; Uw++) {
-             var Dw = Fw[Uw],
-               uw = ww["padding-" + Dw];
-             Pw[Dw] = Qw(uw)
+       this._ += OO[0];
+       for (let DO = 1, MO = OO.length; DO < MO; ++DO) this._ += arguments[DO] + OO[DO]
+     }
+     class kO {
+       constructor(OO) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == OO ? uO : function(OO) {
+           let DO = Math.floor(OO);
+           if (!(DO >= 0)) throw new Error(`invalid digits: ${OO}`);
+           if (DO > 15) return uO;
+           const MO = 10 ** DO;
+           return function(OO) {
+             this._ += OO[0];
+             for (let DO = 1, TO = OO.length; DO < TO; ++DO) this._ += Math.round(arguments[DO] * MO) / MO + OO[DO]
```

#### 31. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L673-L692` → after: `L20301-L20359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20301-L20359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20301-L20359) · [Before (L673-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L673-L692)

```diff
-           return Pw
-         }(Fw),
-         uw = Dw.left + Dw.right,
-         jw = Dw.top + Dw.bottom,
-         pw = Qw(Fw.width),
-         ow = Qw(Fw.height);
-       if ("border-box" === Fw.boxSizing && (Math.round(pw + uw) !== Pw && (pw -= hw(Fw, "left", "right") + uw), Math.round(ow + jw) !== Uw && (ow -= hw(Fw, "top", "bottom") + jw)), ! function(ww) {
-           return ww === tw(ww).document.documentElement
-         }(ww)) {
-         var Lw = Math.round(pw + uw) - Pw,
-           Kw = Math.round(ow + jw) - Uw;
-         1 !== Math.abs(Lw) && (pw -= Lw), 1 !== Math.abs(Kw) && (ow -= Kw)
-       }
-       return Ww(Dw.left, Dw.top, pw, ow)
-     }
-     var Zw = "undefined" !== typeof SVGGraphicsElement ? function(ww) {
- ... (4 more removed lines; see GitHub link above)
+         }(OO)
+       }
+       moveTo(OO, DO) {
+         this._append`M${this._x0=this._x1=+OO},${this._y0=this._y1=+DO}`
+       }
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(OO, DO) {
+         this._append`L${this._x1=+OO},${this._y1=+DO}`
+       }
+       quadraticCurveTo(OO, DO, MO, TO) {
+         this._append`Q${+OO},${+DO},${this._x1=+MO},${this._y1=+TO}`
+       }
+       bezierCurveTo(OO, DO, MO, TO, SO, HO) {
+         this._append`C${+OO},${+DO},${+MO},${+TO},${this._x1=+SO},${this._y1=+HO}`
+ ... (43 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L695-L698` → after: `L20362-L20372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20362-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20362-L20372) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L695-L698)

```diff
-       return Dw ? Zw(ww) ? function(ww) {
-         var Pw = ww.getBBox();
-         return Ww(0, 0, Pw.width, Pw.height)
-       }(ww) : Ew(ww) : ew
+       let DO = 3;
+       return OO.digits = function(MO) {
+         if (!arguments.length) return DO;
+         if (null == MO) DO = null;
+         else {
+           const OO = Math.floor(MO);
+           if (!(OO >= 0)) throw new RangeError(`invalid digits: ${MO}`);
+           DO = OO
+         }
+         return OO
+       }, () => new kO(DO)
```

#### 33. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L701-L706` → after: `L20383-L20388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR20383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L20383-L20388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/159.js#L20383-L20388) · [Before (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/159.js#L701-L706)

```diff
-     function Ww(ww, Pw, Uw, Fw) {
-       return {
-         x: ww,
-         y: Pw,
-         width: Uw,
-         height: Fw
+     function HO(OO, DO) {
+       if (!OO) {
+         if (TO) throw new Error(SO);
+         var MO = "function" === typeof DO ? DO() : DO,
+           HO = MO ? "".concat(SO, ": ").concat(MO) : SO;
+         throw new Error(HO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/160.js#L3)

```diff
- export const ids = [160];
+ export const ids = [160, 727];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L5-L294` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/160.js#L4-L5) · [Before (L5-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/160.js#L5-L294)

```diff
-   41208: (ww, Pw) => {
-     var Uw = "anchor",
-       Fw = [9875],
-       Dw = "f13d",
-       uw = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     Pw.e = {
-       prefix: "fas",
-       iconName: Uw,
-       icon: [576, 512, Fw, Dw, uw]
-     }, Pw.h = Pw.e
-   },
-   9984: (ww, Pw) => {
-     Object.defineProperty(Pw, "__esModule", {
-       value: !0
-     });
-     var Uw = "bolt",
- ... (274 more removed lines; see GitHub link above)
+   7911: (OO, DO, MO) => {
+     var TO = MO(7919);
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L337-L338` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/160.js#L48-L49) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/160.js#L337-L338)

```diff
-   7966: (ww, Pw, Uw) => {
-     ww.exports = Uw(7971)()
+   7908: (OO, DO, MO) => {
+     OO.exports = MO(7911)()
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L340` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/160.js#L51) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/160.js#L340)

```diff
-   7974: ww => {
+   7919: OO => {
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L343-L345` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/160.js#L54-L56) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/160.js#L343-L345)

```diff
-   42061: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => jw
+   10033: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => QO
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L347-L364` → after: `L58-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L58-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/160.js#L58-L88) · [Before (L347-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/160.js#L347-L364)

```diff
-     var Fw = Uw(76);
-     const Dw = Fw.useLayoutEffect;
-     const uw = function(ww) {
-       var Pw = (0, Fw.useRef)(ww);
-       return Dw((function() {
-         Pw.current = ww
-       })), Pw
-     };
-     var jw = function(ww) {
-       var Pw = uw(ww);
-       (0, Fw.useEffect)((function() {
-         var ww = function(ww) {
-           var Uw;
-           if (null != Pw.current && (Uw = Pw.current(ww)), ww.defaultPrevented && (ww.returnValue = ""), "string" === typeof Uw) return ww.returnValue = Uw, Uw
-         };
-         return window.addEventListener("beforeunload", ww),
- ... (2 more removed lines; see GitHub link above)
+     var TO = MO(2005),
+       SO = MO(6557),
+       HO = MO(1489),
+       IO = MO(10039),
+       uO = MO(10015),
+       kO = MO(7815),
+       aO = MO(1386);
+ 
+     function QO() {
+       const {
+         t: OO
+       } = (0, HO.E)(), DO = (0, TO.useNavigatePreserveSearch)();
+       return (0, uO.b)(), (0, aO.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, aO.jsx)("div", {
+           className: "ShaderPackPublishBack",
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L366` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/160.js#L90-L91) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/160.js#L366)

```diff
-       }), [])
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 162];
+ export const ids = [161];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/161.js#L4-L446) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/161.js#L4-L7)

```diff
-   7989: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => jw,
-       e: () => uw
+   10133: (OO, DO, MO) => {
+     function TO(OO) {
+       return TO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
+         return typeof OO
+       } : function(OO) {
+         return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
+       }, TO(OO)
+     }
+     Object.defineProperty(DO, "__esModule", {
+       value: !0
+     }), DO.default = void 0;
+     var SO = LO(MO(1348)),
+       HO = function(OO, DO) {
+         if (!DO && OO && OO.__esModule) return OO;
+         if (null === OO || "object" !== TO(OO) && "function" !== typeof OO) return {
+           default: OO
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/161.js#L448-L449) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/161.js#L9-L28)

```diff
-     var Fw = Uw(1538),
-       Dw = Uw(1998);
-     async function uw(ww, Pw) {
-       try {
-         return await Dw.e.getGame(ww, Pw, !0)
-       } catch (Uw) {
-         if ((0, Dw.i)(Uw)) throw Uw;
-         return console.error("Failed to get game, asking again", Uw), await Dw.e.getGame(ww, Pw, !0)
-       }
-     }
-     async function jw(ww) {
-       const Pw = await fetch(`${Fw.clientSideServerUrls.s3Url}/${ww}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var KO = ZO;
+     DO.default = KO
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L30-L36` → after: `L451-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L451-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/161.js#L451-L520) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/161.js#L30-L36)

```diff
-   12477: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => ew,
-       g: () => ow,
-       i: () => Lw,
-       m: () => tw,
-       o: () => Qw
+   10128: (OO, DO, MO) => {
+     var TO;
+     DO.e = void 0;
+     var SO = ((TO = MO(10133)) && TO.__esModule ? TO : {
+       default: TO
+     }).default;
+     DO.e = SO
+   },
+   10145: (OO, DO) => {
+     Object.defineProperty(DO, "__esModule", {
+       value: !0
+     }), DO.capitalize = function(OO) {
+       return OO.charAt(0).toUpperCase() + OO.substr(1)
+     }, DO.clamp = function(OO, DO, MO) {
+       return Math.min(Math.max(OO, DO), MO)
+     }
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L38-L104` → after: `L522-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L522-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/161.js#L522-L794) · [Before (L38-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/161.js#L38-L104)

```diff
-     var Fw = Uw(776),
-       Dw = Uw(1573),
-       uw = Uw(2410);
-     const jw = 5e3;
- 
-     function pw(ww) {
-       return ww.code !== Fw.n.REQUEST_TO_MATCHMAKING || !0 === ww.debugResult.bP ? null : void 0 !== ww.debugResult.error ? (0, uw.d)(ww.debugResult.error) ? "unreachable" : null : ww.message === Fw.q || ww.message === Fw.k ? "noServer" : null
-     }
- 
-     function ow(ww, Pw) {
-       return Dw.e.errorWithCode(ww, Fw.n.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== Pw && Number.isFinite(Pw) ? {
-           retryAfterMs: Pw
-         } : {}
-       })
- ... (51 more removed lines; see GitHub link above)
+     var TO = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function OO(OO, DO) {
+           var MO = -1;
+           return OO.some((function(OO, TO) {
+             return OO[0] === DO && (MO = TO, !0)
+           })), MO
+         }
+         return function() {
+           function DO() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(DO.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (257 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L106-L248` → after: `L796-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/161.js#L796-L799) · [Before (L106-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/161.js#L106-L248)

```diff
-         if (!Fw.result.isError()) return Uw.placed(), Fw;
-         const ww = Fw.result.asError(),
-           {
-             retryAfterMs: Lw,
-             ...Kw
-           } = ww.debugResult,
-           tw = void 0 === Lw ? pw(ww) : null;
-         if (void 0 === Lw && null === tw) return Fw;
-         const ew = await Uw.waitToAskAgain(null !== Lw && void 0 !== Lw ? Lw : jw, null === tw ? null : null !== (ow = Fw.askedAt) && void 0 !== ow ? ow : Fw.at);
-         if ("left" === ew) return null;
-         if ("over" === ew) {
-           if (null !== tw && !uw) return Fw;
-           return {
-             result: Dw.e.errorWithCode(ww.message, ww.code, {
-               ...Kw,
-               serverWaitEnded: !0
- ... (127 more removed lines; see GitHub link above)
+         return (DO = KO.get(this))[OO].apply(DO, arguments)
+       }
+     }));
+     const sO = "undefined" !== typeof HO.ResizeObserver ? HO.ResizeObserver : UO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L5-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/162.js#L5-L343) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   7989: (ww, Pw, Uw) => {
+   41275: (OO, DO) => {
+     var MO = "anchor",
+       TO = [9875],
+       SO = "f13d",
+       HO = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     DO.d = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [576, 512, TO, SO, HO]
+     }, DO.e = DO.d
+   },
+   10445: (OO, DO) => {
+     Object.defineProperty(DO, "__esModule", {
+       value: !0
+     });
+     var MO = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/162.js#L345) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/162.js#L6-L7)

```diff
-       c: () => jw,
-       e: () => uw
+       b: () => IO
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/162.js#L347-L366) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/162.js#L9-L17)

```diff
-     var Fw = Uw(1538),
-       Dw = Uw(1998);
-     async function uw(ww, Pw) {
-       try {
-         return await Dw.e.getGame(ww, Pw, !0)
-       } catch (Uw) {
-         if ((0, Dw.i)(Uw)) throw Uw;
-         return console.error("Failed to get game, asking again", Uw), await Dw.e.getGame(ww, Pw, !0)
-       }
+     var TO = MO(63);
+     const SO = TO.useLayoutEffect;
+     const HO = function(OO) {
+       var DO = (0, TO.useRef)(OO);
+       return SO((function() {
+         DO.current = OO
+       })), DO
+     };
+     var IO = function(OO) {
+       var DO = HO(OO);
+       (0, TO.useEffect)((function() {
+         var OO = function(OO) {
+           var MO;
+           if (null != DO.current && (MO = DO.current(OO)), OO.defaultPrevented && (OO.returnValue = ""), "string" === typeof MO) return OO.returnValue = MO, MO
+         };
+         return window.addEventListener("beforeunload", OO),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L19-L41` → after: `L368-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L368-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/162.js#L368-L482) · [Before (L19-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/162.js#L19-L41)

```diff
-     async function jw(ww) {
-       const Pw = await fetch(`${Fw.clientSideServerUrls.s3Url}/${ww}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === Pw.status || 403 === Pw.status) return null;
-       if (!Pw.ok) throw new Error(`Failed to download the texture pack (${Pw.status})`);
-       return await Pw.json()
-     }
-   },
-   44098: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       gamePackSource: () => Dw
-     });
-     var Fw = Uw(7989);
- ... (7 more removed lines; see GitHub link above)
+   },
+   42036: OO => {
+     var DO, MO = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       TO = /OS X/.test(MO),
+       SO = /Opera/.test(MO),
+       HO = !/like Gecko/.test(MO) && !SO,
+       IO = OO.exports = {
+         0: TO ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (99 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163];
+ export const ids = [163, 164];
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4-L55` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L4-L55)

```diff
-   8010: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Kw,
-       h: () => Lw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(1943),
-       uw = Uw(1527),
-       jw = Uw(127),
-       pw = Uw(6022),
-       ow = Uw(1428);
- 
-     function Lw() {
-       return !(0, jw.isMobile)()
-     }
- 
- ... (36 more removed lines; see GitHub link above)
+   7928: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L60-L123` → after: `L9-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L9-L27) · [Before (L60-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L60-L123)

```diff
-     var Fw = Uw(1853),
-       Dw = Uw(8007),
-       uw = Uw(1428);
-     const jw = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
- 
-     function pw(ww) {
-       let {
-         diagnostics: Pw,
-         more: Uw = 0,
- ... (48 more removed lines; see GitHub link above)
+     var TO = MO(1501),
+       SO = MO(1989);
+     async function HO(OO, DO) {
+       try {
+         return await SO.d.getGame(OO, DO, !0)
+       } catch (MO) {
+         if ((0, SO.f)(MO)) throw MO;
+         return console.error("Failed to get game, asking again", MO), await SO.d.getGame(OO, DO, !0)
+       }
+     }
+     async function IO(OO) {
+       const DO = await fetch(`${TO.clientSideServerUrls.s3Url}/${OO}`, {
+         headers: {
+           Accept: "application/json"
+         }
+       });
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L126` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L30) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L126)

```diff
-   9624: (ww, Pw, Uw) => {
+   12927: (OO, DO, MO) => {
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L129-L182` → after: `L33-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L33-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L33-L92) · [Before (L129-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L129-L182)

```diff
-       g: () => Zw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(1390),
-       uw = Uw.n(Dw),
-       jw = Uw(7963),
-       pw = Uw(1951),
-       ow = Uw(1853),
-       Lw = Uw(1527),
-       Kw = Uw(9632),
-       tw = Uw(6067),
-       ew = Uw(8007),
-       Qw = Uw(8010),
-       hw = Uw(1428);
- 
-     function Ew(ww) {
- ... (38 more removed lines; see GitHub link above)
+       h: () => kO,
+       j: () => aO,
+       m: () => LO,
+       p: () => zO
+     });
+     var TO = MO(662),
+       SO = MO(1538),
+       HO = MO(2379);
+     const IO = 5e3;
+ 
+     function uO(OO) {
+       return OO.code !== TO.l.REQUEST_TO_MATCHMAKING || !0 === OO.debugResult.WO ? null : void 0 !== OO.debugResult.error ? (0, HO.f)(OO.debugResult.error) ? "unreachable" : null : OO.message === TO.o || OO.message === TO.k ? "noServer" : null
+     }
+ 
+     function kO(OO, DO) {
+       return SO.d.errorWithCode(OO, TO.l.REQUEST_TO_MATCHMAKING, {
+ ... (44 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L184-L220` → after: `L94-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L94-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L94-L124) · [Before (L184-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L184-L220)

```diff
-             }), (0, hw.jsx)("div", {
-               className: "ShaderPackDropZoneInstructions",
-               children: Kw((0, Qw.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-             }), (0, hw.jsx)(Qw.e, {
-               disabled: Uw,
-               openFolderPicker: Zw,
-               onFiles: Fw
-             })]
-           })]
-         }), Dw && (0, hw.jsx)("div", {
-           className: "ShaderPackDropZoneFooter",
-           onDrop: ww => {
-             ww.preventDefault()
-           },
-           children: Dw
-         })]
- ... (21 more removed lines; see GitHub link above)
+             }))
+           }(MO, this.joinSignal) ? "again" : "left")
+       }
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
+       }
+     }
+     async function zO(OO, DO, MO) {
+       let TO = OO,
+         HO = !1;
+       for (;;) {
+         var kO;
+         if (!TO.result.isError()) return MO.placed(), TO;
+         const OO = TO.result.asError(),
+           {
+             retryAfterMs: aO,
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L226-L279` → after: `L131-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L131-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L131-L141) · [Before (L226-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L226-L279)

```diff
-   8007: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => pw,
-       g: () => jw,
-       j: () => uw
-     });
-     var Fw = Uw(5732);
-     const Dw = [ww => ww.strict ? "strict" : "nonStrict", ww => ww.program];
- 
-     function uw(ww, Pw) {
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Fw = {};
-       for (const Dw in Uw) Fw[Dw] = `\0${Dw}\0`;
-       return ww(Pw, Fw).replace(/\0(\w+)\0/g, ((ww, Pw) => Uw[Pw]))
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+   44219: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       gamePackSource: () => SO
+     });
+     var TO = MO(7928);
+ 
+     function SO(OO) {
+       return {
+         packKey: async DO => (await (0, TO.i)(OO, DO)).customTexturePackKey,
+         fetchPack: TO.e
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L282-L333` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L144) · [Before (L282-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L282-L333)

```diff
-   9671: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => ew
-     });
-     var Fw = Uw(76),
-       Dw = Uw(7877),
-       uw = Uw(1527),
-       jw = Uw(7875),
-       pw = Uw(1428);
-     const ow = "\ue000",
-       Lw = "\ue001",
-       Kw = new RegExp(`([${ow}${Lw}])`);
- 
-     function tw(ww) {
-       let {
-         href: Pw,
- ... (36 more removed lines; see GitHub link above)
+   56493: (OO, DO, MO) => {
```

#### 9. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L335-L405` → after: `L146-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L146-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L146-L217) · [Before (L335-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L335-L405)

```diff
-       ShaderPackPublishForm: () => sw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(7877),
-       uw = Uw(417),
-       jw = Uw(5739),
-       pw = Uw(1853),
-       ow = Uw(1943),
-       Lw = Uw(2289),
-       Kw = Uw(1455),
-       tw = Uw(9616),
-       ew = Uw(9624),
-       Qw = Uw(1998),
-       hw = Uw(1527),
-       Ew = Uw(9641),
-       Zw = Uw(9657),
- ... (55 more removed lines; see GitHub link above)
+       fetchGuestContext: () => EO,
+       guestJoinTarget: () => ZO,
+       guestJoinWithPack: () => xO,
+       guestPackForGame: () => PO,
+       invalidateGuestTrafficCode: () => CO
+     });
+     var TO = MO(1538),
+       SO = MO(1501),
+       HO = MO(1989),
+       IO = MO(96),
+       uO = MO(41794),
+       kO = MO(12927),
+       aO = MO(1415),
+       QO = MO(41468),
+       LO = MO(44219),
+       gO = MO(43939);
+ ... (56 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L407-L646` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L219-L222) · [Before (L407-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L407-L646)

```diff
-         }), qw && (0, nw.jsxs)("div", {
-           className: "ShaderPackPublishSummary",
-           children: [(0, nw.jsx)("div", {
-             className: "ShaderPackPublishPackName",
-             children: qw.pack.manifest.name
-           }), (0, nw.jsxs)("div", {
-             className: "ShaderPackPublishPackSize",
-             children: [lw("shaderPackListing:sizeValue", {
-               kilobytes: String((0, gw.T)(qw.sourceBytes))
-             }), " \xb7", " ", lw("shaderPackListing:filesValue", {
-               files: String(qw.pack.files.length)
-             })]
-           }), (0, nw.jsx)(aw, {
-             picked: qw
-           })]
-         }), !sw && (0, nw.jsxs)(nw.Fragment, {
- ... (224 more removed lines; see GitHub link above)
+           return {
+             result: aO,
+             at: performance.now(),
+             askedAt: IO
```

#### 11. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L648-L652` → after: `L224-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L224-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L224-L239) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L648-L652)

```diff
-         };
-       return await (0, uw.replaceShaderPack)(ww, tw, Pw) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), tw
-     }
- 
-     function hw(ww, Pw, Uw) {
+         }, IO = new kO.e((new AbortController).signal, (() => {})), aO = await (0, kO.p)(await SO(!1), SO, IO);
+         if (!aO.result.isError()) return aO.result.getValue();
+         const QO = aO.result.asError(),
+           {
+             error: LO
+           } = QO.debugResult;
+         if (LO instanceof Error) throw LO;
+         if (void 0 !== LO) throw new Error(QO.message);
+         throw new Error(`matchmaking refused: ${QO.message}`)
+       }(QO, DO, OO), EO = performance.now(), PO = SO.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(LO.gameServerHost);
+       if (PO.isError()) throw new Error(`no socket URL for ${LO.gameServerHost}: ${PO.asError().message}`);
+       const xO = {
+         endpoint: PO.getValue(),
+         gameNameWithVariation: LO.gameNameWithVariation,
+         lobbyName: LO.lobbyName
+       };
```

#### 12. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L654-L659` → after: `L241-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/163.js#L241-L246) · [Before (L654-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/163.js#L654-L659)

```diff
-         headerVersion: (0, uw.pageShaderPackValidationVersion)(ww),
-         ok: 0 === Pw.length,
-         errors: Pw.slice(0, ow),
-         moreErrors: Math.max(0, Pw.length - ow),
-         offInStrict: Uw.offInStrict,
-         warnings: Uw.warnings
+         target: {
+           ...await (0, gO.i)(QO, xO, MO, !1),
+           postCookies: wO
+         },
+         matchedAt: EO,
+         freshMs: gO.e
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L5-L30` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/164.js#L4-L7) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/164.js#L5-L30)

```diff
-   9335: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       Graph: () => Cw,
-       debug: () => BU,
-       default: () => YU,
-       graphlib: () => uw,
-       layout: () => hU,
-       util: () => zU,
-       version: () => jP
-     });
-     var Fw = Object.defineProperty,
-       Dw = (ww, Pw, Uw) => ((ww, Pw, Uw) => Pw in ww ? Fw(ww, Pw, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Uw
- ... (10 more removed lines; see GitHub link above)
+   7928: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO,
+       i: () => HO
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L32-L606` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/164.js#L9-L11) · [Before (L32-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/164.js#L32-L606)

```diff
-     var jw = Object.defineProperty,
-       pw = (ww, Pw) => {
-         for (var Uw in Pw) jw(ww, Uw, {
-           get: Pw[Uw],
-           enumerable: !0
-         })
-       },
-       ow = class {
-         constructor(ww) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (559 more removed lines; see GitHub link above)
+     var TO = MO(1501),
+       SO = MO(1989);
+     async function HO(OO, DO) {
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L608` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/164.js#L13) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/164.js#L608)

```diff
-         Bw(ww)
+         return await SO.d.getGame(OO, DO, !0)
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L610-L1190` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/164.js#L15-L16) · [Before (L610-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/164.js#L610-L1190)

```diff
-         if (Pw instanceof fw) return !1;
-         throw Pw
-       }
-       return !0
-     }
- 
-     function Yw(ww, Pw, Uw, Fw, Dw) {
-       Array.isArray(Pw) || (Pw = [Pw]);
-       let uw = Pw => {
-           var Uw;
-           return null != (Uw = ww.isDirected() ? ww.successors(Pw) : ww.neighbors(Pw)) ? Uw : []
-         },
-         jw = {};
-       return Pw.forEach((function(Pw) {
-         if (!ww.hasNode(Pw)) throw new Error("Graph does not have node: " + Pw);
-         Dw = Sw(ww, Pw, "post" === Uw, jw, uw, Fw, Dw)
- ... (565 more removed lines; see GitHub link above)
+         if ((0, SO.f)(MO)) throw MO;
+         return console.error("Failed to get game, asking again", MO), await SO.d.getGame(OO, DO, !0)
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1198-L1250` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/164.js#L19-L22) · [Before (L1198-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/164.js#L1198-L1250)

```diff
-     var GP = function(ww) {
-       let Pw = function(ww) {
-           let Pw = {},
-             Uw = 0;
- 
-           function Fw(Dw) {
-             let uw = Uw;
-             ww.children(Dw).forEach(Fw), Pw[Dw] = {
-               low: uw,
-               lim: Uw++
-             }
-           }
-           return ww.children(DP).forEach(Fw), Pw
-         }(ww),
-         Uw = ww.graph();
-       if (!Array.isArray(Uw.dummyChains)) return;
- ... (37 more removed lines; see GitHub link above)
+     async function IO(OO) {
+       const DO = await fetch(`${TO.clientSideServerUrls.s3Url}/${OO}`, {
+         headers: {
+           Accept: "application/json"
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1252-L1275` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/164.js#L24-L27) · [Before (L1252-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/164.js#L1252-L1275)

```diff
-       }))
-     };
- 
-     function vP(ww) {
-       let Pw = yw(ww, "root", {}, "_root"),
-         Uw = function(ww) {
-           let Pw = {};
- 
-           function Uw(Fw, Dw) {
-             let uw = ww.children(Fw);
-             uw && uw.length && uw.forEach((ww => Uw(ww, Dw + 1))), Pw[Fw] = Dw
-           }
-           return ww.children(DP).forEach((ww => Uw(ww, 1))), Pw
-         }(ww),
-         Fw = Object.values(Uw),
-         Dw = rw(Math.max, Fw) - 1,
- ... (8 more removed lines; see GitHub link above)
+       });
+       if (404 === DO.status || 403 === DO.status) return null;
+       if (!DO.ok) throw new Error(`Failed to download the texture pack (${DO.status})`);
+       return await DO.json()
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1277-L2003` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/164.js#L29-L34) · [Before (L1277-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/164.js#L1277-L2003)

```diff
- 
-     function CP(ww, Pw, Uw, Fw, Dw, uw, jw) {
-       var pw;
-       let ow = ww.children(jw);
-       if (!ow.length) return void(jw !== Pw && ww.setEdge(Pw, jw, {
-         weight: 0,
-         minlen: Uw
-       }));
-       let Lw = Jw(ww, "_bt"),
-         Kw = Jw(ww, "_bb"),
-         tw = ww.node(jw);
-       ww.setParent(Lw, jw), tw.borderTop = Lw, ww.setParent(Kw, jw), tw.borderBottom = Kw, ow.forEach((pw => {
-         var ow;
-         CP(ww, Pw, Uw, Fw, Dw, uw, pw);
-         let tw = ww.node(pw),
-           ew = tw.borderTop ? tw.borderTop : pw,
- ... (711 more removed lines; see GitHub link above)
+   },
+   44219: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       gamePackSource: () => SO
+     });
+     var TO = MO(7928);
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2006-L2014` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/164.js#L37-L39) · [Before (L2006-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/164.js#L2006-L2014)

```diff
-       return ZU(ww, Nw, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ww
-     }
- 
-     function EU(ww, Pw, Uw) {
-       let Fw = Pw;
-       for (; void 0 !== Fw;) {
-         let Pw = ww.parent(Fw);
-         if (Pw === Uw) return Fw;
-         Fw = Pw
+       return {
+         packKey: async DO => (await (0, TO.i)(OO, DO)).customTexturePackKey,
+         fetchPack: TO.e
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L171` → after: `L4-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L4-L39) · [Before (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L4-L171)

```diff
-     9399: (ww, Pw, Uw) => {
-       Uw.d(Pw, {
-         A: () => Ew,
-         B: () => Bw,
-         e: () => iw,
-         g: () => Lw,
-         j: () => ew,
-         n: () => qw,
-         q: () => Cw,
-         t: () => gw,
-         x: () => tw,
-         y: () => ow
-       });
-       var Fw = Uw(9344),
-         Dw = Uw(9401);
-       const uw = {
- ... (152 more removed lines; see GitHub link above)
+   7944: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => QO,
+       d: () => aO
+     });
+     var TO = MO(63),
+       SO = MO(1940),
+       HO = MO(1489),
+       IO = MO(96),
+       uO = MO(6020),
+       kO = MO(1386);
+ 
+     function aO() {
+       return !(0, IO.isMobile)()
+     }
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L173-L245` → after: `L41-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L41-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L41-L219) · [Before (L173-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L173-L245)

```diff
-         }
-         return null
-       }
- 
-       function Ww(ww) {
-         const Pw = ww.replace(/\/\/.*$/, "").trim();
-         return hw.test(Pw) && !/[{;]$/.test(Pw)
-       }
- 
-       function nw(ww, Pw, Uw) {
-         var Fw, Dw;
-         if (!jw.has(null !== (Fw = kw(ww)) && void 0 !== Fw ? Fw : "") || null === Pw.line) return !0;
-         const uw = Kw(ww),
-           pw = yw(null !== (Dw = null === Uw || void 0 === Uw ? void 0 : Uw.constants) && void 0 !== Dw ? Dw : []);
-         return null !== uw && sw(uw, Pw.line, pw)
-       }
- ... (57 more removed lines; see GitHub link above)
+         }), aO() && (0, kO.jsx)(SO.f, {
+           disabled: DO,
+           onClick: MO,
+           children: QO("general:chooseFolder")
+         }), (0, kO.jsx)(SO.f, {
+           disabled: DO,
+           onClick: () => {
+             (0, uO.e)(LO.current)
+           },
+           children: QO("general:chooseZip")
+         })]
+       })
+     }
+   },
+   10042: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (163 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L248` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L222) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L248)

```diff
-         return null
+         }
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L250-L278` → after: `L224-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L224-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L224-L267) · [Before (L250-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L250-L278)

```diff
-       const Mw = 4,
-         mw = 2,
-         fw = 50;
- 
-       function Bw(ww) {
-         var Pw, Uw;
-         if (null === ww || void 0 === ww) return null;
-         const Fw = (null !== (Pw = ww.calls) && void 0 !== Pw ? Pw : []).flatMap((ww => {
-             let {
-               name: Pw,
-               strings: Uw,
-               where: Fw
-             } = ww;
-             return "onPlayerJoin" !== (0, Dw.h)(Fw) || void 0 === Uw[0] ? [] : "giveItem" === Pw ? [Uw[0]] : "applyEffect" === Pw ? [`the ${Uw[0]} effect`] : []
-           })),
-           uw = (null !== (Uw = ww.messages) && void 0 !== Uw ? Uw : []).filter((ww => {
- ... (13 more removed lines; see GitHub link above)
+     }
+   },
+   7937: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => uO,
+       d: () => IO,
+       g: () => HO
+     });
+     var TO = MO(5672);
+     const SO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];
+ 
+     function HO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const TO = {};
+       for (const SO in MO) TO[SO] = `\0${SO}\0`;
+       return OO(DO, TO).replace(/\0(\w+)\0/g, ((OO, DO) => MO[DO]))
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L281` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L272-L274) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L281)

```diff
-       function zw(ww) {
+     function LO(OO, DO) {
+       const MO = new Map;
+       for (const SO of OO) {
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L283-L300` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L276-L277) · [Before (L283-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L283-L300)

```diff
-         return ww.length <= 1 ? null !== (Pw = ww[0]) && void 0 !== Pw ? Pw : "" : `${ww.slice(0,-1).join(", ")} and ${ww[ww.length-1]}`
-       }
-       const Yw = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
- 
-       function Sw(ww) {
-         return new Set(ww.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ww => "" === ww || Yw.has(ww) ? [] : /^(?:minutes?|mins?)$/.test(ww) ? ["min"] : /^(?:seconds?|secs?)$/.test(ww) ? ["sec"] : [ww.length > 3 && ww … [truncated]
-       }
- 
-       function iw(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const Fw = Sw(ww),
-           Dw = Sw(Pw);
-         return Fw.size >= 2 && Fw.size >= Uw * Dw.size && [...Fw].every((ww => Dw.has(ww)))
-       }
- 
-       function kw(ww) {
- ... (2 more removed lines; see GitHub link above)
+         const OO = DO(SO);
+         MO.set(OO, [...null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [], SO])
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L302-L351` → after: `L279-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L279-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L279-L383) · [Before (L302-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L302-L351)

```diff
-       const xw = .7,
-         Gw = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         vw = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function Cw(ww, Pw, Uw, jw, Kw) {
-         var tw, Qw;
-         if (null === ww || null === Pw || null === Kw || void 0 === Kw || ww.length > Fw.t) return null;
-         const hw = (null !== (tw = Kw.messages) && void 0 !== tw ? tw : []).filter((ww => !ww.text.includes("\u2026"))),
-           Ew = yw(Kw.constants),
-           Zw = [];
-         for (const Fw of ww.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const Pw = Fw[1],
-             Uw = Object.hasOwn(uw, Pw) ? uw[Pw] : void 0,
-             Dw = void 0 === Uw ? null : ow(ww, Fw.index + Fw[0].length),
-             jw = null === Dw || void 0 === Uw ? null : Lw(Dw[Uw], Ew);
-           null !== jw && Zw.push({
- ... (34 more removed lines; see GitHub link above)
+       return [...MO.values()]
+     }
+   },
+   10098: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => gO
+     });
+     var TO = MO(63),
+       SO = MO(7822),
+       HO = MO(1489),
+       IO = MO(7815),
+       uO = MO(1386);
+     const kO = "\ue000",
+       aO = "\ue001",
+       QO = new RegExp(`([${kO}${aO}])`);
+ 
+ ... (89 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L353-L358` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L385-L386) · [Before (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L353-L358)

```diff
-           if (void 0 !== ww) return {
-             kind: "sameWords",
-             where: ww.where,
-             line: null !== (dw = ww.line) && void 0 !== dw ? dw : null,
-             text: ww.text
-           }
+           if ("" !== WO.current.trim() && WO.current !== fO.current || (fO.current = (0, SO.O)(OO.manifest.name.trim(), SO.D), NO(fO.current)), "" === qO.current.trim() || qO.current === hO.current) hO.current = (0, SO.O)((null !== (TO = OO.manifest.description) && void 0 !== TO  … [truncated]
+           yO((OO => OO + 1))
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L360-L402` → after: `L388-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L388-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L388-L509) · [Before (L360-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L360-L402)

```diff
-         const Hw = lw.find((ww => void 0 !== ww.line && /\bapi\.sendMessage\b/.test(ww.line))),
-           qw = Gw.test(`${null!==Uw&&void 0!==Uw?Uw:""}\n${jw}`);
-         var Mw;
-         if ("onPlayerJoin" === Aw && void 0 !== Hw && qw && Zw.some((ww => {
-             let {
-               name: Pw
-             } = ww;
-             return "sendMessage" === Pw
-           }))) return {
-           kind: "secondMessage",
-           where: Hw.where,
-           line: null !== (Mw = Hw.line) && void 0 !== Mw ? Mw : null,
-           text: Hw.text
-         };
-         const mw = (null !== (Qw = Kw.calls) && void 0 !== Qw ? Qw : []).filter((ww => "giveItem" === ww.name && (0, Dw.h)(ww.where) === Aw && void 0 !== ww.strings[0]));
-         return vw.test(null !== Uw && void 0 !== Uw ? Uw : "") && ww.split("\n").some((ww => /\bapi\.giveItem\s*\(/.test(ww) && null !== ew(ww, Pw, Kw, !0))) && mw.length > 0 ? {
- ... (27 more removed lines; see GitHub link above)
+       })), oO = !AO && !sO.isLoggedIn() && !HO.e.offlineMode, vO = iO.trim(), VO = vO.length < SO.F, bO = null !== RO && !1 !== (null === (LO = RO.validation) || void 0 === LO ? void 0 : LO.ok) && !BO && !VO && !oO && !AO;
+       return (0, wO.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, wO.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: CO ? UO("shaderPackListing:uploadIntro", {
+             minutes: String(SO.K / 6e4)
+           }) : UO("shaderPackListing:publishIntro")
+         }), (0, wO.jsx)(pO.d, {
+           className: "ShaderPackPublishIntro"
+         }), oO && (0, wO.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: UO("shaderPackListing:publishNeedsLogin")
+         }), (0, wO.jsx)(gO.b, {
+           busy: BO,
+           disabled: BO || cO,
+ ... (106 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L404-L412` → after: `L511-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L511-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L511-L533) · [Before (L404-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L404-L412)

```diff
-       const Fw = /\b(?:on[A-Z]\w*|tick)\b/g,
-         Dw = /tick|loop|update/i;
- 
-       function uw(ww) {
-         return ww.split(" > ")[0].trim()
-       }
- 
-       function jw(ww) {
-         return ww.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ww => ww.split(">").map((ww => ww.trim()))))
+       if (!SO.ok) {
+         const {
+           forWarnings: OO,
+           errors: DO,
+           warnings: MO
+         } = (0, xO.c)(SO);
+         return (0, wO.jsxs)(wO.Fragment, {
+           children: [(0, wO.jsxs)("div", {
+             className: "ShaderPackPublishNote Error",
+             children: [(0, wO.jsx)(uO.b, {
+               name: "triangle-exclamation"
+             }), " ", TO(OO ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
+           }), (0, wO.jsx)(LO.d, {
+             diagnostics: DO,
+             more: SO.moreErrors,
+             t: TO
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L414-L423` → after: `L535-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L535-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L535-L580) · [Before (L414-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L414-L423)

```diff
- 
-       function pw(ww) {
-         var Pw;
-         const Uw = ww.trim(),
-           Fw = null === (Pw = /^\((.*)\)$/.exec(Uw)) || void 0 === Pw ? void 0 : Pw[1];
-         if (void 0 === Fw) return Uw;
-         let Dw = 0;
-         for (const uw of Fw)
-           if (Dw += "(" === uw ? 1 : ")" === uw ? -1 : 0, Dw < 0) return Uw;
-         return Fw.trim()
+       return (0, wO.jsxs)(wO.Fragment, {
+         children: [(0, wO.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, wO.jsx)(uO.b, {
+             name: "circle-check"
+           }), " ", TO("shaderPackListing:publishReady")]
+         }), (0, wO.jsx)(LO.g, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:offInStrict",
+           diagnostics: SO.offInStrict,
+           t: TO
+         }), (0, wO.jsx)(LO.g, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:notEveryBrowser",
+           diagnostics: null !== (DO = SO.warnings) && void 0 !== DO ? DO : [],
+           t: TO
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L425-L460` → after: `L582-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L582-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L582-L600) · [Before (L425-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L425-L460)

```diff
-     },
-     9393: (ww, Pw, Uw) => {
-       Uw.d(Pw, {
-         d: () => Hw,
-         f: () => qw
-       });
-       var Fw = Uw(9344),
-         Dw = Uw(7866);
-       const uw = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
-         jw = /(<=|>=|<|>)\s*$/,
-         pw = /^\s*(<=|>=|<|>)(?![<>=])/,
-         ow = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
-         Lw = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
-         Kw = 50,
-         tw = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
- 
- ... (20 more removed lines; see GitHub link above)
+     }
+ 
+     function LO(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
+       return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
+     }
+     async function gO(OO, DO, MO, SO) {
+       if (DO.errors.length > 0) return EO(OO, DO.errors, DO);
+       const HO = await
+       function(OO) {
+         return (0, uO.e)(OO, "validate the shader pack")
+       }(SO);
+       if (!HO) return null;
+       if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
+       const IO = await async function(OO) {
+         try {
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L462-L463` → after: `L602-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L602-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L602-L632) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L462-L463)

```diff
-         const uw = (1 === Uw ? ww.slice(Pw, Dw) : ww.slice(Dw + 1, Pw + 1)).trim();
-         return "" === uw || uw.includes("\u2026") || 0 !== Fw ? null : uw
+       }(HO);
+       if (!IO) return null;
+       let kO = !1;
+       IO.lost.then((() => {
+         kO = !0
+       }));
+       try {
+         const MO = await Promise.all(DO.validationModules.map((DO => async function(OO, DO, MO) {
+           DO.pushErrorScope("validation");
+           const TO = DO.createShaderModule({
+               code: MO.code
+             }),
+             SO = DO.popErrorScope(),
+             {
+               messages: HO
+             } = await TO.getCompilationInfo(),
+ ... (15 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L465-L472` → after: `L634-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L634-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L634-L641) · [Before (L465-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L465-L472)

```diff
-       const hw = {
-           bigger: "bigger = lasts longer",
-           smaller: "smaller = ends sooner"
-         },
-         Ew = {
-           bigger: "bigger = waits longer",
-           smaller: "smaller = waits less"
-         },
+     }
+     async function zO(OO, DO) {
+       var MO, TO;
+       let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => DO.UW((0, HO.storedShaderPackFiles)(OO), (0, IO.shaderPackTextures)());
+       if (!(0, HO.shaderPackNeedsCheck)(OO, DO) || (0, HO.isOtherApiVersion)(OO) || null !== (MO = OO.validation) && void 0 !== MO && MO.failedInGame) return OO;
+       const aO = await gO(DO, kO(), (0, SO.shippedPresetOf)(OO), (0, uO.z)());
+       if (!aO) return OO;
+       const QO = !1 === (null === (TO = OO.validation) || void 0 === TO ? void 0 : TO.ok) && !OO.validation.fromRecheck,
```

#### 15. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L474-L529` → after: `L643-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L643-L646) · [Before (L474-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L474-L529)

```diff
-           bigger: "bigger = happens more often",
-           smaller: "smaller = happens less often"
-         },
-         gw = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
- 
-       function Ww(ww) {
-         return ww.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
-       }
- 
-       function nw(ww) {
-         const Pw = Ww(ww);
-         return /^(?:cost|price)$/.test(Pw.at(-1)) ? {
-           bigger: "bigger = costs more",
-           smaller: "smaller = costs less"
-         } : /^(?:need|needed|required)$/.test(Pw[0]) || /^(?:needed|required)$/.test(Pw.at(-1)) ? {
-           bigger: "bigger = players need more",
- ... (40 more removed lines; see GitHub link above)
+           ...OO,
+           validation: QO ? aO : {
+             ...aO,
+             fromRecheck: !0
```

#### 16. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L565-L569` → after: `L649-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L649-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L649-L659) · [Before (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L565-L569)

```diff
-         const Dw = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Uw}(?![\\w$])(?!\\s*[/-])`);
-         return ew(ww) && Dw.test(Pw) ? {
-           hint: `a bigger ${ww} makes it last longer`,
-           ...hw
-         } : null
+       return await (0, HO.replaceShaderPack)(OO, LO, DO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), LO
+     }
+ 
+     function EO(OO, DO, MO) {
+       return {
+         headerVersion: (0, HO.pageShaderPackValidationVersion)(OO),
+         ok: 0 === DO.length,
+         errors: DO.slice(0, kO),
+         moreErrors: Math.max(0, DO.length - kO),
+         offInStrict: MO.offInStrict,
+         warnings: MO.warnings
```

#### 17. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L571-L1193` → after: `L661-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L661-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/165.js#L661-L665) · [Before (L571-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/165.js#L571-L1193)

```diff
- 
-       function Hw(ww, Pw) {
-         var Uw;
-         return null !== (Uw = function(ww, Pw, Uw) {
-           const uw = `${(0,Fw.i)(ww)}(?![\\w$])`,
-             Kw = ww => (0, Dw.e)(ww, new RegExp(uw), Dw.n).length > 0;
-           for (const Fw of (0, Dw.e)(Pw, new RegExp(uw, "g"), Dw.n)) {
-             const uw = Pw.slice(0, Fw.index),
-               hw = Pw.slice(Fw.index + ww.length),
-               Ew = (0, Dw.e)(uw, jw, (0, Dw.m)("<>=!"))[0];
-             if (void 0 !== Ew && ow.test(hw)) {
-               const Fw = Ew[1],
-                 Dw = Qw(Pw, uw.length - Ew[0].length - 1, -1);
-               if (null !== Dw && !Kw(Dw)) {
-                 const Pw = Fw.startsWith(">") && ew(ww) && tw.test(Dw);
-                 return lw(ww, `${Dw} ${Fw} ${ww}`, Fw.startsWith("<"), Pw, Dw, Uw, sw.test(hw))
- ... (607 more removed lines; see GitHub link above)
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const OO in modules) Object.freeze(modules[OO]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/166.js#L5-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/166.js#L4-L6)

```diff
-   9380: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Fw
+   9403: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       Graph: () => rO,
+       debug: () => yM,
+       default: () => YM,
+       graphlib: () => HO,
+       layout: () => zM,
+       util: () => iM,
+       version: () => HD
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L15-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/166.js#L15-L457) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/166.js#L8-L47)

```diff
-     const Fw = {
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
+     var TO = Object.defineProperty,
+       SO = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? TO(OO, DO, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: MO
+       }) : OO[DO] = MO)(OO, "symbol" != typeof DO ? DO + "" : DO, MO),
+       HO = {};
+     ((OO, DO) => {
+       for (var MO in DO) TO(OO, MO, {
+         get: DO[MO],
+         enumerable: !0
+       })
+     })(HO, {
+       Graph: () => rO,
+       alg: () => XO
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L50-L150` → after: `L460-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L460-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/166.js#L460-L874) · [Before (L50-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/166.js#L50-L150)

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
- ... (85 more removed lines; see GitHub link above)
+       KO = () => 1;
+ 
+     function UO(OO, DO, MO, TO) {
+       return function(OO, DO, MO, TO) {
+         let SO, HO, IO = {},
+           uO = new ZO,
+           kO = function(OO) {
+             let DO = OO.v !== SO ? OO.v : OO.w,
+               TO = IO[DO];
+             if (!TO) return;
+             let kO = MO(OO),
+               aO = HO.distance + kO;
+             if (kO < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + OO + " Weight: " + kO);
+             aO < TO.distance && (TO.distance = aO, TO.predecessor = SO, uO.decrease(DO, aO))
+           };
+         for (OO.nodes().forEach((function(OO) {
+ ... (399 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L152-L205` → after: `L876-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L876-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/166.js#L876-L1074) · [Before (L152-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/166.js#L152-L205)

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
+       aD = () => 1;
+ 
+     function QD(OO, DO) {
+       if (OO.nodeCount() <= 1) return [];
+       let MO = function(OO, DO) {
+         let MO = new rO,
+           TO = 0,
+           SO = 0;
+         OO.nodes().forEach((OO => {
+           MO.setNode(OO, {
+             v: OO,
+             in: 0,
+             out: 0
+           })
+         })), OO.edges().forEach((OO => {
+           let HO = MO.edge(OO.v, OO.w) || 0,
+ ... (183 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L207-L212` → after: `L1076-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1076-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/166.js#L1076-L2596) · [Before (L207-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/166.js#L207-L212)

```diff
-         return ww[ww.KART = 0] = "KART", ww[ww.OFF_ROADER = 1] = "OFF_ROADER", ww[ww.CAR = 2] = "CAR", ww[ww.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ww[ww.ARMORED_CAR = 4] = "ARMORED_CAR", ww[ww.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ww[ww.DIAMOND_MINING_DRILL = 6] = … [truncated]
-       }({});
-     Fw.DEFAULT, Fw.BOAT, Dw.SPEED, Fw.GLIDER, uw.DIAMOND, Fw.BALLOON, jw.BLACK, Fw.SLEEPING, pw.ROTATION_4, Fw.RIDING_MOB, Fw.CAR, ow.MOONSTONE_MINING_DRILL, Fw.HOVERCRAFT;
-     let Lw = function(ww) {
-       return ww[ww.NORMAL = 0] = "NORMAL", ww[ww.GLIDING = 1] = "GLIDING", ww[ww.FLOATING = 2] = "FLOATING", ww
-     }({})
+         let DO = (new rO).setGraph(OO.graph());
+         return OO.nodes().forEach((MO => DO.setNode(MO, OO.node(MO)))), OO.edges().forEach((MO => {
+           let TO = DO.edge(MO.v, MO.w) || {
+               weight: 0,
+               minlen: 1
+             },
+             SO = OO.edge(MO);
+           DO.setEdge(MO.v, MO.w, {
+             weight: TO.weight + SO.weight,
+             minlen: Math.max(TO.minlen, SO.minlen)
+           })
+         })), DO
+       }(OO), PD(OO);
+       let DO, MO, TO = XD(OO);
+       for (jD(TO), AD(TO, OO); DO = yD(TO);) MO = iD(TO, OO, DO), YD(TO, OO, DO, MO)
+     }
+ ... (1505 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167, 274];
+ export const ids = [167];
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L75` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L4-L28) · [Before (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L4-L75)

```diff
-   42022: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Zw,
-       g: () => dw
-     });
-     Uw(38579);
-     var Fw = Uw(76),
-       Dw = Uw(1938),
-       uw = Uw(2629),
-       jw = Uw(2683),
-       pw = Uw(18),
-       ow = Uw(4325),
-       Lw = Uw(42031),
-       Kw = Uw(42033),
-       tw = Uw(38538),
-       ew = Uw(38574),
- ... (56 more removed lines; see GitHub link above)
+     9441: (OO, DO, MO) => {
+       MO.d(DO, {
+         d: () => NO,
+         f: () => aO,
+         j: () => gO,
+         k: () => RO,
+         l: () => rO,
+         m: () => XO,
+         n: () => LO,
+         p: () => kO,
+         r: () => PO,
+         t: () => iO
+       });
+       var TO = MO(9408),
+         SO = MO(9448);
+       const HO = {
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L77-L129` → after: `L30-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L30-L46) · [Before (L77-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L77-L129)

```diff
-       return (0, Ew.jsxs)(Ew.Fragment, {
-         children: [iw && (0, Ew.jsx)(mw, {
-           custom: kw.forGuns && "shapes" === kw.style ? kw : null,
-           touch: Pw,
-           watched: null !== Sw
-         }), !iw && (0, Ew.jsx)(ew.b, {
-           settings: kw,
-           touch: Pw,
-           pressRef: sw,
-           pressed: "shapes" === kw.style ? vw : aw.current
-         })]
-       })
-     }));
- 
-     function gw() {
-       return uw.gameBridge.lookup("cameraZoom", null)
- ... (37 more removed lines; see GitHub link above)
+ 
+       function kO(OO, DO) {
+         const MO = [];
+         let TO = 0,
+           SO = null,
+           HO = DO;
+         for (let IO = DO; IO < OO.length; IO++) {
+           const DO = OO[IO];
+           if (null !== SO) "\\" === DO ? IO++ : DO === SO && (SO = null);
+           else if ('"' === DO || "'" === DO || "`" === DO) SO = DO;
+           else if ("([{".includes(DO)) TO++;
+           else if (")]}".includes(DO)) {
+             if (0 === TO) return MO.push(OO.slice(HO, IO).trim()), MO;
+             TO--
+           } else "," === DO && 0 === TO && (MO.push(OO.slice(HO, IO).trim()), HO = IO + 1)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L131-L253` → after: `L48-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L48-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L48-L92) · [Before (L131-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L131-L253)

```diff
-       nw.current && (nw.current.style.filter = `blur(${Math.round(ww/10)}px)`)
-     }
- 
-     function mw(ww) {
-       let {
-         custom: Pw,
-         touch: Uw,
-         watched: uw
-       } = ww;
-       const jw = (0, Dw.m)("aimingOverlay", "none"),
-         pw = "1.2vh",
-         ow = "0.3vh";
-       (0, Fw.useEffect)((() => {
-         aw && !lw && Mw(aw)
-       }), []);
-       const Lw = (0, Fw.useRef)(null !== Pw),
- ... (107 more removed lines; see GitHub link above)
+ 
+       function aO(OO, DO) {
+         var MO, TO, SO, HO;
+         const IO = null !== (MO = null !== (TO = null === (SO = /^\[\s*(.*?)\s*\]$/.exec(null !== OO && void 0 !== OO ? OO : "")) || void 0 === SO ? void 0 : SO[1]) && void 0 !== TO ? TO : OO) && void 0 !== MO ? MO : "",
+           uO = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(IO);
+         return null !== uO ? uO[2] : null !== (HO = DO.get(IO)) && void 0 !== HO ? HO : null
+       }
+ 
+       function QO(OO) {
+         const DO = /\bapi\.\w+\s*\(/.exec(OO);
+         return null === DO ? null : kO(OO, DO.index + DO[0].length)
+       }
+ 
+       function LO(OO, DO, MO, TO) {
+         var SO, HO;
+         const IO = null === (SO = QO(DO)) || void 0 === SO ? void 0 : SO[0];
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L255-L257` → after: `L94-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L94-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L94-L119) · [Before (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L255-L257)

```diff
-           null === (Pw = Dw.turnDamageIndicators.at(-1)) || void 0 === Pw || Pw.hook(ww)
-         },
-         turnSoundCues: ww => {
+           const DO = TO[1],
+             gO = kO(OO, TO.index + TO[0].length);
+           if (null === gO) continue;
+           const zO = Object.hasOwn(HO, DO) ? HO[DO] : void 0;
+           if (void 0 !== zO) {
+             var XO;
+             const OO = aO(gO[zO], PO),
+               TO = null === OO ? void 0 : (null !== (XO = MO.messages) && void 0 !== XO ? XO : []).find((MO => {
+                 var TO;
+                 const HO = void 0 === MO.line || null === (TO = /\bapi\.(\w+)/.exec(MO.line)) || void 0 === TO ? void 0 : TO[1];
+                 return (0, SO.j)(MO.where) === EO && !MO.text.includes("\u2026") && uO(MO.text) === uO(OO) && (void 0 === HO || HO === DO)
+               }));
+             var pO;
+             if (void 0 !== TO) return {
+               where: TO.where,
+               line: null !== (pO = TO.line) && void 0 !== pO ? pO : null,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L259` → after: `L121-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L121-L125) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L259)

```diff
-           null === (Pw = Dw.turnSoundCues.at(-1)) || void 0 === Pw || Pw.hook(ww)
+           if (void 0 !== KO) return {
+             where: KO.where,
+             line: null !== (wO = KO.line) && void 0 !== wO ? wO : null,
+             text: KO.strings.join(", ")
+           }
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L261` → after: `L127-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L127-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L127-L130) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L261)

```diff
-       };
+         return null
+       }
+       const zO = /^\s*api\.\w+\s*\(/,
+         EO = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L263-L270` → after: `L132-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L132-L151) · [Before (L263-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L263-L270)

```diff
-     function jw(ww, Pw) {
-       const Uw = {
-           hook: Pw
-         },
-         jw = Dw[ww];
-       if (jw.push(Uw), "crosshairAccuracy" === ww && null !== Fw) {
-         const ww = Fw;
-         Fw = null, uw.crosshairAccuracy(ww)
+       function PO(OO, DO, MO) {
+         if (null === OO || OO.length > TO.x) return null;
+         const SO = OO.split("\n"),
+           HO = [],
+           IO = [];
+         let uO = "";
+         for (const TO of SO) {
+           const OO = xO(TO) && !pO(uO) ? gO(TO, DO, MO) : null;
+           null !== OO && wO(TO, OO, MO) ? HO.push({
+             line: TO.trim(),
+             done: OO
+           }) : IO.push(TO), "" === TO.trim() || /^\s*\/\//.test(TO) || (uO = TO)
+         }
+         const kO = IO.join("\n").trim(),
+           aO = kO.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
+           QO = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(aO);
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L272-L273` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L153-L158) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L272-L273)

```diff
-       return () => {
-         const ww = jw.indexOf(Uw); - 1 !== ww && jw.splice(ww, 1)
+ 
+       function xO(OO) {
+         const DO = zO.exec(OO);
+         if (null === DO) return !1;
+         const MO = XO(OO, DO[0].length);
+         return null !== MO && /^\s*;?\s*(?:\/\/.*)?$/.test(OO.slice(MO + 1))
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L275-L358` → after: `L160-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L160-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L160-L174) · [Before (L275-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L275-L358)

```diff
-     }
- 
-     function pw() {
-       return uw
-     }
-   },
-   12205: (ww, Pw, Uw) => {
-     function Fw(ww, Pw) {
-       return 0 === ww.length ? 0 : ww[Math.min(ww.length - 1, Math.floor(Pw * ww.length))]
-     }
- 
-     function Dw(ww) {
-       return ww.toFixed(1)
-     }
-     Uw.d(Pw, {
-       b: () => Dw,
- ... (68 more removed lines; see GitHub link above)
+ 
+       function XO(OO, DO) {
+         let MO = 0,
+           TO = null;
+         for (let SO = DO; SO < OO.length; SO++) {
+           const DO = OO[SO];
+           if (null !== TO) "\\" === DO ? SO++ : DO === TO && (TO = null);
+           else if ('"' === DO || "'" === DO || "`" === DO) TO = DO;
+           else if ("([{".includes(DO)) MO++;
+           else if (")]}".includes(DO)) {
+             if (0 === MO) return SO;
+             MO--
+           }
+         }
+         return null
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L360-L367` → after: `L176-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L176-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L176-L196) · [Before (L360-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L360-L367)

```diff
-       play() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Pw = this._howl.play(jw.c);
-         ww && this._howl.loop(!0, Pw);
-         let Uw = 1;
-         (0, jw.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pw);
-         const Fw = {
-           stop: () => {
+ 
+       function pO(OO) {
+         const DO = OO.replace(/\/\/.*$/, "").trim();
+         return EO.test(DO) && !/[{;]$/.test(DO)
+       }
+ 
+       function wO(OO, DO, MO) {
+         var TO, SO;
+         if (!IO.has(null !== (TO = lO(OO)) && void 0 !== TO ? TO : "") || null === DO.line) return !0;
+         const HO = QO(OO),
+           uO = cO(null !== (SO = null === MO || void 0 === MO ? void 0 : MO.constants) && void 0 !== SO ? SO : []);
+         return null !== HO && CO(HO, DO.line, uO)
+       }
+ 
+       function CO(OO, DO, MO) {
+         var TO, SO;
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L369-L371` → after: `L198-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L198-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L198-L230) · [Before (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L369-L371)

```diff
-             return null === (ww = this.liveHowl()) || void 0 === ww || ww.stop(Pw), Fw
-           },
-           fade: (ww, Uw, Dw) => {
+             return null !== (DO = aO(OO, MO)) && void 0 !== DO ? DO : OO.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let QO = 1; QO < Math.max(OO.length, IO.length); QO++) {
+           var LO, gO;
+           const DO = null !== (LO = OO[QO]) && void 0 !== LO ? LO : uO[QO],
+             TO = null !== (gO = IO[QO]) && void 0 !== gO ? gO : uO[QO];
+           if (void 0 === DO || void 0 === TO) return !1;
+           if ((!HO || null === aO(DO, MO)) && kO(DO) !== kO(TO)) return !1
+         }
+         return !0
+       }
+       const ZO = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         KO = {
+           giveItem: 1,
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L373-L375` → after: `L232-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L232-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L232-L240) · [Before (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L373-L375)

```diff
-             return null === (uw = this.liveHowl()) || void 0 === uw || uw.fade(ww, Uw, Dw, Pw), Fw
-           },
-           rate: ww => {
+             const MO = OO[1],
+               LO = Object.hasOwn(KO, MO) ? KO[MO] : void 0,
+               gO = void 0 === LO ? null : kO(QO, OO.index + OO[0].length),
+               zO = null === gO || void 0 === LO ? null : aO(gO[LO], HO);
+             if (null === zO) continue;
+             const EO = (null !== (IO = DO.calls) && void 0 !== IO ? IO : []).find((OO => {
+               var DO;
+               return OO.name === MO && (0, SO.j)(OO.where) === TO && (null === (DO = OO.strings[0]) || void 0 === DO ? void 0 : DO.trim().toLowerCase()) === zO.trim().toLowerCase()
+             }));
```
