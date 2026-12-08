# Changed — Bundle Modifications Report (Part 016 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `16 / 85` (**313** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/247.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/247.js` (175 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0)

#### 47. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1420-L1451` → after: `L416-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L416-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L416-L428) · [Before (L1420-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1420-L1451)

```diff
-       const mb = `${Vb}Title`;
-       return (0, sb.jsx)(gL.d, {
-         show: Lb,
-         close: Qb,
-         togglePointerLock: !1,
-         ignorePressesAsShown: !0,
-         className: "GreenvilleBoardOverlay",
-         children: (0, sb.jsxs)("section", {
-           className: Gb()("GreenvilleBoard", Vb),
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": mb,
-           children: [(0, sb.jsxs)("header", {
-             className: "GreenvilleBoardHeader",
-             children: [(0, sb.jsx)("h2", {
-               id: mb,
- ... (16 more removed lines; see GitHub link above)
+       return "codexUnidentified" === JP.codexEntryState ? (0, hP.jsx)(WP, {
+         itemName: "Book"
+       }) : (0, hP.jsxs)("span", {
+         className: "CodexPhoto",
+         children: [(0, hP.jsx)(mP, {
+           anomalyId: JP.codexEntryId,
+           caught: "codexContained" === JP.codexEntryState
+         }), (0, hP.jsx)("img", {
+           className: "CodexPaperclip",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
+           alt: "",
+           draggable: !1
+         })]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1457` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L434) · [Before (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1457)

```diff
-         tabs: Lb,
+         entry: JP,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1461-L1479` → after: `L438-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L438-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L438-L457) · [Before (L1461-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1461-L1479)

```diff
-       return (0, sb.jsx)("nav", {
-         className: "GreenvilleBoardTabs",
-         "data-pad-tabs": "1",
-         children: Lb.map((bb => {
-           const Lb = bb.id === Qb;
-           return (0, sb.jsxs)("button", {
-             type: "button",
-             className: Gb()("GreenvilleBoardTab", {
-               Selected: Lb
-             }),
-             "aria-pressed": Lb,
-             "data-pad-tab": !0,
-             "data-pad-selected": Lb ? "true" : void 0,
-             onClick: () => {
-               Yb(bb.id)
-             },
- ... (3 more removed lines; see GitHub link above)
+       const fP = "codexUnidentified" === JP.codexEntryState;
+       return (0, hP.jsxs)(oP, {
+         icon: (0, hP.jsx)(MP, {
+           entry: JP
+         }),
+         name: CP(JP),
+         selected: RP,
+         locked: fP,
+         className: wP()("CodexFolder", dP[JP.codexEntryState]),
+         onSelect: () => {
+           AP(JP.codexEntryId)
+         },
+         children: [!fP && (0, hP.jsx)(QP, {
+           entry: JP
+         }), fP && (0, hP.jsx)("img", {
+           className: "CodexSeal",
+ ... (4 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1485-L1487` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L463) · [Before (L1485-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1485-L1487)

```diff
-         className: Lb,
-         roomy: Qb = !1,
-         children: Yb
+         count: JP
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1489-L1499` → after: `L465-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L465-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L465-L480) · [Before (L1489-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1489-L1499)

```diff
-       return (0, sb.jsx)("div", {
-         className: Gb()("GreenvilleBoardTiles", Lb, {
-           Roomy: Qb
-         }),
-         style: Qb ? {
-           "--tile-columns": (Hb = Vb.Children.count(Yb), Hb <= 3 ? Hb : Math.min(4, Math.ceil(Hb / 2)))
-         } : void 0,
-         "data-pad-select-on-focus": !0,
-         children: Yb
-       });
-       var Hb
+       const RP = [];
+       for (let AP = Math.min(JP, 25); AP > 0; AP -= 5) RP.push(Math.min(AP, 5));
+       return (0, hP.jsx)("span", {
+         className: "CodexTallyMarks",
+         "aria-hidden": "true",
+         children: RP.map(((PP, JP) => (0, hP.jsx)("span", {
+           className: wP()("CodexTallyGroup", {
+             Gate: 5 === PP
+           }),
+           children: Array.from({
+             length: Math.min(PP, 4)
+           }, ((PP, JP) => (0, hP.jsx)("span", {
+             className: "CodexTallyMark"
+           }, JP)))
+         }, JP)))
+       })
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1504-L1510` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L485-L486) · [Before (L1504-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1504-L1510)

```diff
-         icon: Lb,
-         name: Qb,
-         selected: Yb,
-         locked: Vb = !1,
-         className: Hb,
-         onSelect: Sb,
-         children: rb
+         contained: JP,
+         total: RP
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1512-L1523` → after: `L488-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L488-L495) · [Before (L1512-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1512-L1523)

```diff
-       return (0, sb.jsxs)("button", {
-         type: "button",
-         className: Gb()("GreenvilleBoardTile", Hb, {
-           Selected: Yb,
-           Locked: Vb
-         }),
-         "aria-pressed": Yb,
-         "data-pad-default-focus": Yb || void 0,
-         onClick: Sb,
-         children: [(0, sb.jsx)("span", {
-           className: "GreenvilleBoardTileIcon",
-           children: Lb
+       const {
+         t: AP
+       } = (0, gP.A)();
+       return (0, hP.jsxs)("div", {
+         className: "CodexProgress",
+         children: [AP(`${aP}:codexProgress`, {
+           contained: String(JP),
+           total: String(RP)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1525-L1527` → after: `L497-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L497-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L497-L503) · [Before (L1525-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1525-L1527)

```diff
-           className: "GreenvilleBoardTileName",
-           children: Qb
-         }), rb]
+           className: "CodexProgressMeter",
+           children: (0, hP.jsx)("span", {
+             style: {
+               width: JP / RP * 100 + "%"
+             }
+           })
+         })]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1533-L1536` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L509-L510) · [Before (L1533-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1533-L1536)

```diff
-         icon: Lb,
-         name: Qb,
-         badges: Yb,
-         children: Vb
+         entry: JP,
+         fileNumber: RP
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1538-L1541` → after: `L512-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L512-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L512-L518) · [Before (L1538-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1538-L1541)

```diff
-       return (0, sb.jsxs)("section", {
-         className: "GreenvilleBoardDetail",
-         children: [(0, sb.jsxs)("header", {
-           className: "GreenvilleBoardDetailHeader",
+       const {
+         t: AP
+       } = (0, gP.A)(), fP = "codexContained" === JP.codexEntryState;
+       return (0, hP.jsx)("section", {
+         className: "BoardDetail",
+         children: (0, hP.jsxs)("article", {
+           className: wP()("CodexDossier", dP[JP.codexEntryState]),
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1543-L1546` → after: `L520-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L520-L522) · [Before (L1543-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1543-L1546)

```diff
-             className: "GreenvilleBoardDetailHero",
-             children: (0, sb.jsx)("span", {
-               className: "GreenvilleBoardDetailIcon",
-               children: Lb
+             className: "CodexFileNumber",
+             children: AP(`${aP}:codexFileNumber`, {
+               number: String(RP).padStart(3, "0")
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1548-L1640` → after: `L524-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L524-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L524-L530) · [Before (L1548-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1548-L1640)

```diff
-           }), (0, sb.jsxs)("div", {
-             className: "GreenvilleBoardDetailHeading",
-             children: [(0, sb.jsx)("h3", {
-               children: Qb
-             }), Yb && (0, sb.jsx)("span", {
-               className: "GreenvilleBoardDetailBadges",
-               children: Yb
-             })]
-           })]
-         }), Vb]
-       })
-     }
- 
-     function IL(bb) {
-       let {
-         level: Lb
- ... (77 more removed lines; see GitHub link above)
+           }), (0, hP.jsx)(NP, {
+             icon: (0, hP.jsx)(MP, {
+               entry: JP
+             }),
+             name: CP(JP),
+             children: (0, hP.jsx)(QP, {
+               entry: JP
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1643` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L572) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1643)

```diff
-         })]
+         })
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1651` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L580) · [Before (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1651)

```diff
-       const Qb = (0, ab.h)(iL, Lb.getView()),
+       const RP = (0, IP.l)(kP, JP.getSnapshot()),
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1654-L1655` → after: `L583-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L583-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L583-L588) · [Before (L1654-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1654-L1655)

```diff
-         } = (0, jb.F)();
-       return 0 === Qb.explosives.length ? null : (0, sb.jsxs)(KL, {
+         } = (0, gP.A)();
+       if (0 === RP.entries.length) return null;
+       const fP = RP.entries.find((PP => PP.codexEntryId === RP.selectedId)),
+         sP = RP.entries.filter((PP => "codexContained" === PP.codexEntryState)).length,
+         SP = RP.entries.map((PP => PP.codexEntryId)).sort().indexOf(fP.codexEntryId) + 1;
+       return (0, hP.jsxs)(iP, {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1658-L1664` → after: `L591-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L591-L595) · [Before (L1658-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1658-L1664)

```diff
-         title: Yb("greenvilleGame:demolitionDepotTitle"),
-         className: "GreenvilleDepotBoard",
-         headerExtra: (0, sb.jsx)("span", {
-           className: "GreenvilleBoardLevel",
-           children: Yb("greenvilleGame:demolitionDepotLevel", {
-             level: Qb.level
-           })
+         title: AP(`${aP}:codexTitle`),
+         className: "ContainmentCodexPanel",
+         headerExtra: (0, hP.jsx)(bP, {
+           contained: sP,
+           total: RP.entries.length
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1666-L1701` → after: `L597-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L597-L603) · [Before (L1666-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1666-L1701)

```diff
-         status: {
-           speaker: Yb("greenvilleGame:demolitionGrubnikName"),
-           line: Yb(`greenvilleGame:${Qb.line}`)
-         },
-         children: [(0, sb.jsx)(ML, {
-           roomy: !0,
-           children: Qb.explosives.map(((bb, Vb) => {
-             const [Hb, Sb, rb, fb, mb] = bb;
-             return (0, sb.jsxs)(oL, {
-               icon: (0, sb.jsx)(eL, {
-                 item: Hb
-               }),
-               name: Yb(`greenvilleGame:${Sb}`),
-               selected: Vb === Qb.selected,
-               locked: fb > Qb.level,
-               className: Gb()("GreenvilleDepotCrate", {
- ... (20 more removed lines; see GitHub link above)
+         children: [(0, hP.jsx)("div", {
+           className: "BoardTiles",
+           children: RP.entries.map((PP => (0, hP.jsx)(UP, {
+             entry: PP,
+             selected: PP === fP,
+             onSelect: JP.select
+           }, PP.codexEntryId)))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1703-L1704` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L605-L606) · [Before (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1703-L1704)

```diff
-           view: Qb,
-           controller: Lb
+           entry: fP,
+           fileNumber: SP
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1708-L1738` → after: `L610-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L610-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L610-L624) · [Before (L1708-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1708-L1738)

```diff
-     const tL = "greenvilleGarageView",
-       CL = {
-         open: !1,
-         cars: [],
-         out: null,
-         awaiting: !1,
-         selected: null,
-         line: "dealershipGarageIntro"
-       };
-     class qL extends kL {
-       constructor(bb, Lb, Qb) {
-         super(CL, bb, Lb), this.picks = void 0, this.select = bb => {
-           this.set({
-             ...this.getView(),
-             selected: bb
-           })
- ... (15 more removed lines; see GitHub link above)
+     var uP = RP(457),
+       PJ = RP(37160);
+     class JJ extends FP.b {
+       constructor(PP, JP, RP, AP, fP, sP) {
+         super(PP, JP, RP), this.requests = AP, this.toRequest = fP, this.predict = sP, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = PP => {
+           this.selectedId = PP, this.emit()
+         }, this.act = (PP, JP) => {
+           if (!this.open || null === this.board || !this.requests.send(this.toRequest(PP, JP), this.rollBack)) return;
+           const RP = this.predict(this.board, PP, JP);
+           null !== RP && (this.board = RP.board, this.notice = RP.notice, this.emit())
+         }, this.rollBack = () => {
+           this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
+         }, this.unsubscribeRequests = AP.subscribe((() => {
+           this.emit()
+         }))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1741-L1759` → after: `L627-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L627-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L627-L633) · [Before (L1741-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1741-L1759)

```diff
-         if ("open" === bb[0]) {
-           var Lb;
-           const Qb = bb[3];
-           null !== Qb && this.picks.takeAnswer(Qb, bb[2]);
-           const Yb = this.getView();
-           if (null !== Qb && !Yb.open) return;
-           this.picks.confirm(bb[2]);
-           const Vb = bb[1],
-             Hb = this.picks.getLatest(),
-             Sb = !Yb.open;
-           this.show({
-             open: !0,
-             cars: Vb,
-             out: Hb,
-             awaiting: !this.picks.sF(),
-             selected: Sb ? null !== (Lb = null !== Hb && void 0 !== Hb ? Hb : Vb[0]) && void 0 !== Lb ? Lb : null : Yb.selected,
- ... (3 more removed lines; see GitHub link above)
+         const JP = this.messageOpens(PP);
+         if (JP && this.open) return this.board === this.confirmed && (this.board = PP), this.confirmed = PP, void this.emit();
+         this.board = PP, this.confirmed = PP;
+         const RP = this.requests.settle();
+         if (JP) return this.notice = null, this.selectedId = this.openingSelection(PP), void this.show();
+         const AP = this.messageNotice(PP);
+         (null !== AP || RP) && (this.notice = AP), this.emit()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1761-L1762` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L635-L639) · [Before (L1761-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1761-L1762)

```diff
-       dropPresses() {
-         this.picks.clear()
+       dispose() {
+         this.unsubscribeRequests(), super.dispose()
+       }
+       onClosed() {
+         this.notice = null
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1766-L1773` → after: `L643-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L643-L646) · [Before (L1766-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1766-L1773)

```diff
-     function uL() {
-       const {
-         t: bb
-       } = (0, jb.F)();
-       return (0, sb.jsx)("span", {
-         className: "GreenvilleBoardBadge",
-         children: bb("greenvilleGame:dealershipGarageOut")
-       })
+     function RJ(PP, JP) {
+       return PP.loadoutCoins >= JP.loadoutCostCoins && JP.loadoutCostParts.every((JP => function(PP, JP) {
+         return AJ(PP, JP).loadoutHeldPartAmount
+       }(PP, JP.loadoutPartCurrency) >= JP.loadoutPartAmount))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1776-L1806` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L649-L650) · [Before (L1776-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1776-L1806)

```diff
-     function cL(bb) {
-       let {
-         car: Lb,
-         out: Qb,
-         awaiting: Yb,
-         controller: Vb
-       } = bb;
-       const {
-         t: Hb
-       } = (0, jb.F)();
-       return (0, sb.jsx)(jL, {
-         icon: (0, sb.jsx)(eL, {
-           item: Lb
-         }),
-         name: (0, sb.jsx)(JL, {
-           item: Lb
- ... (15 more removed lines; see GitHub link above)
+     function AJ(PP, JP) {
+       return PP.loadoutHeldParts.find((PP => PP.loadoutHeldPartCurrency === JP))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1809-L1854` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L653-L654) · [Before (L1809-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1809-L1854)

```diff
-     function yL(bb) {
-       let {
-         controller: Lb
-       } = bb;
-       const Qb = (0, ab.h)(tL, Lb.getView()),
-         {
-           t: Yb
-         } = (0, jb.F)(),
-         Vb = 0 === Qb.cars.length;
-       return (0, sb.jsxs)(KL, {
-         open: Qb.open,
-         onDismiss: Lb.dismiss,
-         title: Yb("greenvilleGame:dealershipGarageTitle"),
-         className: "GreenvilleGarageBoard",
-         status: {
-           speaker: Yb("greenvilleGame:dealershipDelName"),
- ... (30 more removed lines; see GitHub link above)
+     function fJ(PP, JP) {
+       return PP.loadoutSlots.find((PP => PP.loadoutSlotKind === JP))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1873-L1885` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L658) · [Before (L1873-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1873-L1885)

```diff
-       let [Lb, Qb, Yb, Vb, Hb, Sb] = bb;
-       return {
-         slot: Lb,
-         titleKey: Qb,
-         items: Yb,
-         exp: Vb,
-         gold: Hb,
-         sA: Sb,
-         ready: Yb.every((bb => {
-           let [, Lb, Qb] = bb;
-           return Qb >= Lb
-         }))
-       }
+       return PP.loadoutPerks.filter((PP => PP.loadoutPerkEquipped)).length >= PP.loadoutMaxPerks
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1888-L1896` → after: `L661-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L661-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L661-L682) · [Before (L1888-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1888-L1896)

```diff
-     function ZL(bb, Lb) {
-       return "sell" === Lb.action ? function(bb, Lb) {
-         const Qb = bb.sellLines.map((bb => {
-           const [Qb, , Yb] = bb;
-           return null !== Lb && Lb !== Qb ? bb : [Qb, 0, Yb]
-         }));
-         return {
-           ...bb,
-           sellLines: Qb
+     function SJ(PP, JP, RP) {
+       for (const fP of PP.loadoutSlots) {
+         const AP = fP.loadoutSlotOptions.find((PP => PP.loadoutOptionId === RP));
+         if (AP) return "loadoutArmour" === fP.loadoutSlotKind ? lJ(PP, fP, AP, JP) : GJ(PP, fP, AP, JP)
+       }
+       const AP = PP.loadoutPerks.find((PP => PP.loadoutPerkId === RP));
+       return AP ? function(PP, JP, RP) {
+         const AP = JP.loadoutPerkOwned,
+           fP = JP.loadoutPerkEquipped,
+           sP = JP.loadoutPerkName,
+           SP = sJ(PP);
+         if ("loadoutUnlock" === RP) {
+           if (AP || !RJ(PP, JP.loadoutPerkCost)) return null;
+           const RP = {
+             ...JP,
+             loadoutPerkOwned: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1898-L1900` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L684) · [Before (L1898-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1898-L1900)

```diff
-       }(bb, Lb.item) : "accept" === Lb.action ? function(bb, Lb) {
-         var Qb;
-         const Yb = bb.orders[Lb];
+         if ("loadoutUpgrade" === RP || !AP || "loadoutEquip" === RP === fP || !fP && SP) return null;
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1902-L1904` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L686) · [Before (L1902-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1902-L1904)

```diff
-           ...bb,
-           tracked: null !== (Qb = bb.tracked) && void 0 !== Qb ? Qb : Lb,
-           orders: bb.orders.map((bb => bb === Yb ? {
+           board: IJ(PP, {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1906-L1914` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L688-L690) · [Before (L1906-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1906-L1914)

```diff
-             sA: !0
-           } : bb)),
-           sellLines: bb.sellLines.map((bb => {
-             const [Lb, Qb, Vb] = bb, Hb = Yb.items.find((bb => {
-               let [Qb] = bb;
-               return Qb === Lb
-             }));
-             return void 0 === Hb ? bb : [Lb, Math.max(0, Qb - Hb[1]), Vb]
-           }))
+             loadoutPerkEquipped: !fP
+           }),
+           notice: jJ(fP ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", sP)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1916-L1922` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L692) · [Before (L1916-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1916-L1922)

```diff
-       }(bb, Lb.slot) : "track" === Lb.action ? {
-         ...bb,
-         tracked: Lb.slot
-       } : {
-         ...bb,
-         delivering: [...bb.delivering, Lb.slot]
-       }
+       }(PP, AP, JP) : null
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1924-L2050` → after: `L694-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L694-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L694-L713) · [Before (L1924-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L1924-L2050)

```diff
-     const nL = "greenvilleLumberMillView",
-       vL = "greenvilleLumberTrackerView";
-     class RL extends kL {
-       constructor(bb, Lb, Qb, Yb) {
-         super(DL, bb, Qb), this.publishTracker = Lb, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = WL, this.selectTab = bb => {
-           this.tab = bb, this.set({
-             ...this.getView(),
-             tab: bb
-           })
-         }, this.selectOrder = bb => {
-           this.selectedSlot = bb, this.set({
-             ...this.getView(),
-             selectedSlot: bb
-           })
-         }, this.selectWood = bb => {
-           this.selectedWood = bb, this.set({
- ... (111 more removed lines; see GitHub link above)
+ 
+     function GJ(PP, JP, RP, AP) {
+       const fP = RP.loadoutOptionOwnedTier,
+         sP = RP.loadoutOptionName;
+       if ("loadoutEquip" === AP) return 0 === fP ? null : {
+         board: wJ(PP, JP, RP.loadoutOptionId, null),
+         notice: jJ("loadoutNoticeEquipped", sP)
+       };
+       const SP = "loadoutUnlock" === AP;
+       if (SP && 0 !== fP || "loadoutUpgrade" === AP && (0 === fP || fP >= RP.loadoutOptionTiers.length) || "loadoutUnequip" === AP) return null;
+       const GP = RP.loadoutOptionTiers[fP].loadoutTierCost;
+       if (!RJ(PP, GP)) return null;
+       const lP = {
+           ...RP,
+           loadoutOptionOwnedTier: fP + 1
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L2056-L2073` → after: `L717-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L717-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L717-L728) · [Before (L2056-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L2056-L2073)

```diff
-     function LQ(bb) {
-       let {
-         amount: Lb,
-         fullAmount: Qb = Lb,
-         item: Yb = VL,
-         zA: Vb,
-         inTile: Hb = !1,
-         iconRef: Sb
-       } = bb;
-       return (0, sb.jsx)(dL.d, {
-         delayShow: 200,
-         hoverOnly: Hb,
-         placement: "top",
-         tooltipClassName: "GreenvilleChipTooltipBox",
-         tooltipInner: (0, sb.jsx)(QQ, {
-           item: Yb,
- ... (2 more removed lines; see GitHub link above)
+     function lJ(PP, JP, RP, AP) {
+       const fP = RP.loadoutOptionOwnedTier > 0,
+         sP = RP.loadoutOptionName;
+       if ("loadoutEquip" === AP && fP) return {
+         board: wJ(PP, JP, RP.loadoutOptionId, null),
+         notice: jJ("loadoutNoticeEquipped", sP)
+       };
+       const SP = RP.loadoutOptionTiers[0].loadoutTierCost;
+       return "loadoutUnlock" !== AP || fP || !RJ(PP, SP) ? null : {
+         board: wJ(gJ(PP, SP), JP, RP.loadoutOptionId, {
+           ...RP,
+           loadoutOptionOwnedTier: 1
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L2075-L2090` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L730-L731) · [Before (L2075-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L2075-L2090)

```diff
-         children: (0, sb.jsxs)("span", {
-           className: Gb()("GreenvilleBoardChip", {
-             Short: void 0 !== Vb && Vb < Lb
-           }),
-           children: [(0, sb.jsx)("span", {
-             ref: Sb,
-             className: "GreenvilleBoardChipIcon",
-             children: (0, sb.jsx)(eL, {
-               item: Yb
-             })
-           }), Qb > Lb && (0, sb.jsx)("s", {
-             className: "GreenvilleBoardChipFull",
-             children: Qb.toLocaleString()
-           }), Lb.toLocaleString()]
-         })
-       })
+         notice: jJ("loadoutNoticeUnlocked", sP)
+       }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L2093-L2140` → after: `L734-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L734-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L734-L743) · [Before (L2093-L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L2093-L2140)

```diff
-     function QQ(bb) {
-       let {
-         item: Lb,
-         amount: Qb,
-         zA: Yb
-       } = bb;
-       const {
-         t: Vb
-       } = (0, jb.F)(), Hb = (0, bQ.f)("itemInfo", (bb => bb[Lb]));
-       return (0, sb.jsxs)("div", {
-         className: "GreenvilleChipTooltip",
-         children: [(0, sb.jsxs)("div", {
-           className: "GreenvilleChipTooltipHeader",
-           children: [(0, sb.jsx)("span", {
-             className: "GreenvilleChipTooltipIcon",
-             children: (0, sb.jsx)(eL, {
- ... (32 more removed lines; see GitHub link above)
+     function wJ(PP, JP, RP, AP) {
+       const fP = {
+         ...JP,
+         loadoutSlotEquippedId: RP,
+         loadoutSlotOptions: JP.loadoutSlotOptions.map((PP => null !== AP && PP.loadoutOptionId === AP.loadoutOptionId ? AP : PP))
+       };
+       return {
+         ...PP,
+         loadoutSlots: PP.loadoutSlots.map((PP => PP === JP ? fP : PP))
+       }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L2143-L2156` → after: `L746-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L746-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L746-L750) · [Before (L2143-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L2143-L2156)

```diff
-     function YQ(bb) {
-       let {
-         children: Lb
-       } = bb;
-       const Qb = (0, Vb.useRef)(null);
-       (0, QL.e)(YL, Qb);
-       const Yb = (0, QL.h)(YL, HL());
-       return (0, sb.jsxs)("div", {
-         className: "GreenvilleBoardWallet",
-         children: [Lb, (0, sb.jsx)(LQ, {
-           amount: Yb,
-           iconRef: Qb
-         })]
-       })
+     function IJ(PP, JP) {
+       return {
+         ...PP,
+         loadoutPerks: PP.loadoutPerks.map((PP => PP.loadoutPerkId === JP.loadoutPerkId ? JP : PP))
+       }
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L4904-L4922` → after: `L755-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L755-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L755-L763) · [Before (L4904-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L4904-L4922)

```diff
-         x0: NY + bb,
-         z0: NY + Lb,
-         x1: NY + bb + Qb - 1,
-         z1: NY + Lb + Yb - 1
-       }
-     }
-     let pV = null;
- 
-     function MV(bb, Lb, Qb, Yb) {
-       if (Yb && "outside" !== Yb.kind) {
-         const {
-           box: Qb
-         } = Yb;
-         if (!PY(Qb, bb, Lb) && PY({
-             x0: Qb.x0 - 2,
-             z0: Qb.z0 - 2,
- ... (3 more removed lines; see GitHub link above)
+         ...PP,
+         loadoutCoins: PP.loadoutCoins - JP.loadoutCostCoins,
+         loadoutHeldParts: PP.loadoutHeldParts.map((PP => {
+           const RP = JP.loadoutCostParts.find((JP => JP.loadoutPartCurrency === PP.loadoutHeldPartCurrency));
+           return RP ? {
+             ...PP,
+             loadoutHeldPartAmount: PP.loadoutHeldPartAmount - RP.loadoutPartAmount
+           } : PP
+         }))
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5032-L5299` → after: `L767-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L767-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L767-L772) · [Before (L5032-L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5032-L5299)

```diff
-     function oV(bb) {
-       switch (bb.kind) {
-         case "outside":
-           return "outside";
-         case "junction":
-           return `junction|${bb.along.name}|${bb.cross.name}`;
-         case "plot":
-         case "tile":
-           return `${bb.kind}|${bb.number}|${bb.street.name}`;
-         case "street":
-           return `street|${bb.block}|${bb.street.name}`
-       }
-     }
-     const jV = iY.f.aF,
-       IV = {
-         origin: NY,
- ... (252 more removed lines; see GitHub link above)
+     function jJ(PP, JP) {
+       return {
+         loadoutNoticeKey: PP,
+         loadoutNoticeRefused: !1,
+         loadoutNoticeName: JP,
+         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5302-L5308` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L775-L776) · [Before (L5302-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5302-L5308)

```diff
-     const ZV = "greenvilleNavAddress",
-       nV = "greenvilleNavPlots",
-       vV = "greenvilleNavMarkers",
-       RV = {
-         kind: "outside"
-       };
-     class dV {
+     const vJ = "containmentLoadoutView";
+     class yJ extends JJ {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5310-L5406` → after: `L778-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L778-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L778-L782) · [Before (L5310-L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5310-L5406)

```diff
-         this.map = bb, this.publishAddress = Lb, this.publishPlots = Qb, this.publishMarkers = Yb, this.address = RV, this.addressKey = oV(RV), this.block = {
-           x: NaN,
-           y: NaN,
-           z: NaN
-         }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = tV.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.l … [truncated]
-           this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
-         }, this.minimap = new UV(this.placeTerrain), this.fullMap = new UV(this.placeTerrain);
-         const {
-           origin: Vb,
-           size: Hb
-         } = bb.area;
-         this.logLocalScale = Math.log(Hb / 80), this.plots = {
-           plots: (bb.city ? KY() : []).map(((bb, Lb) => {
-             let {
-               chunk: Qb,
-               facing: Yb
- ... (81 more removed lines; see GitHub link above)
+         super(PP, JP, RP, AP, ((PP, JP) => ({
+           messageType: "containmentLoadoutAction",
+           data: {
+             loadoutAction: PP,
+             loadoutOptionId: JP
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5408-L5443` → after: `L784-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L784-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L784-L804) · [Before (L5408-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5408-L5443)

```diff
-         })), this.publishMarkers(this.markers)
-       }
-       setFullMapOpen(bb) {
-         bb !== this.fullMapOpen && (this.fullMapOpen = bb, this.fullMapZoom = tV.g, this.placeTerrain())
-       }
-       setFullMapZoom(bb) {
-         this.fullMapZoom = bb
-       }
-       frame(bb, Lb, Qb) {
-         if (!Lb) return;
-         const Yb = Math.floor(Lb[0]),
-           Vb = Math.floor(Lb[1]),
-           Hb = Math.floor(Lb[2]),
-           {
-             origin: Sb,
-             size: rb
- ... (20 more removed lines; see GitHub link above)
+         })), SJ), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = PP => {
+           this.slot = PP, this.selectedId = zJ(this.board, PP), this.emit()
+         }
+       }
+       messageOpens(PP) {
+         return PP.loadoutMessageOpens
+       }
+       messageNotice(PP) {
+         return PP.loadoutNotice
+       }
+       openingSelection(PP) {
+         return zJ(PP, this.slot)
+       }
+       buildSnapshot() {
+         return {
+           open: this.open,
+ ... (5 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5560-L5899` → after: `L808-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L808-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L808-L826) · [Before (L5560-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5560-L5899)

```diff
- 
-     function TH(bb) {
-       let {
-         controller: Lb,
-         full: Qb = !1
-       } = bb;
-       const Yb = Qb ? Lb.fullMap : Lb.minimap;
-       (0, ab.h)(nV, null), (0, ab.h)(ZV, null);
-       const Vb = Lb.isInSewers(),
-         {
-           plots: Hb,
-           animate: Sb
-         } = Lb.getPlots(),
-         {
-           city: rb
-         } = Lb.map;
- ... (324 more removed lines; see GitHub link above)
+ 
+     function zJ(PP, JP) {
+       if ("loadoutPerks" === JP) {
+         var RP;
+         const JP = PP.loadoutPerks;
+         return (null !== (RP = JP.find((PP => PP.loadoutPerkEquipped))) && void 0 !== RP ? RP : JP[0]).loadoutPerkId
+       }
+       return fJ(PP, JP).loadoutSlotEquippedId
+     }
+     const pJ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
+     var xJ = RP(40769),
+       LJ = RP(1521);
+     const HJ = {
+         loadoutPrimary: `${aP}:loadoutSlotPrimary`,
+         loadoutSecondary: `${aP}:loadoutSlotSecondary`,
+         loadoutOffensive: `${aP}:loadoutSlotOffensive`,
+ ... (3 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5902-L5905` → after: `L829-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L829-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L829-L836) · [Before (L5902-L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5902-L5905)

```diff
-         area: OV,
-         imageUrl: PH,
-         city: !1
-       };
+         section: "right",
+         pv: "bottom",
+         act: "top"
+       },
+       nJ = (0, AP.createContext)({
+         step: null,
+         targetRef: () => {}
+       });
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5907-L5908` → after: `L838-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L838-L843) · [Before (L5907-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5907-L5908)

```diff
-     function eH(bb) {
-       return bb >= 75 ? "face-smile" : bb >= 50 ? "face-diagonal-mouth" : bb >= 25 ? "face-worried" : "face-dizzy"
+     function DJ() {
+       const {
+         step: PP,
+         targetRef: JP
+       } = (0, AP.useContext)(nJ);
+       return (RP, AP) => (null === PP || void 0 === PP ? void 0 : PP.kind) === RP && PP.id === AP ? JP : void 0
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5911-L5913` → after: `L846-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L846-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L846-L862) · [Before (L5911-L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5911-L5913)

```diff
-     function KH(bb) {
-       const Lb = Math.round(bb);
-       return `${Lb>0?"+":""}${Lb}%`
+     function TJ(PP, JP) {
+       const RP = JP.loadoutTargetId;
+       if ("loadoutPerks" === JP.loadoutTargetSection) {
+         const JP = PP.loadoutPerks.find((PP => PP.loadoutPerkId === RP));
+         return {
+           name: JP.loadoutPerkName,
+           owned: JP.loadoutPerkOwned,
+           equipped: JP.loadoutPerkEquipped
+         }
+       }
+       const AP = fJ(PP, JP.loadoutTargetSection),
+         fP = AP.loadoutSlotOptions.find((PP => PP.loadoutOptionId === RP));
+       return {
+         name: fP.loadoutOptionName,
+         owned: fP.loadoutOptionOwnedTier > 0,
+         equipped: AP.loadoutSlotEquippedId === RP
+ ... (1 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5916-L5927` → after: `L865-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L865-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L865-L874) · [Before (L5916-L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5916-L5927)

```diff
-     function pH(bb) {
-       let {
-         controller: Lb
-       } = bb;
-       (0, ab.h)(mY, null);
-       const Qb = Lb.getMood();
-       return Qb ? (0, sb.jsx)(Tb.e, {
-         placement: "statBars",
-         children: (0, sb.jsx)(MH, {
-           mood: Qb
-         })
-       }) : null
+     function hJ(PP, JP, RP, AP) {
+       const [fP, sP] = PP(`${aP}:${JP}`, {
+         [RP]: "\x01"
+       }).split("\x01");
+       return (0, hP.jsxs)(hP.Fragment, {
+         children: [fP, (0, hP.jsx)("span", {
+           className: "LoadoutWalkthroughName",
+           children: AP
+         }), sP]
+       })
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5932` → after: `L879-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L879-L881) · [Before (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5932)

```diff
-         mood: Lb
+         view: JP,
+         onDismiss: RP,
+         children: fP
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L5936-L6021` → after: `L885-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L885-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L885-L933) · [Before (L5936-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L5936-L6021)

```diff
-       } = (0, jb.F)(), Yb = function(bb) {
-         const [, Lb] = (0, Vb.useState)(0);
-         return (0, Vb.useEffect)((() => {
-           const Qb = bb - performance.now();
-           if (Qb <= 0) return;
-           const Yb = window.setTimeout((() => {
-             Lb((bb => bb + 1))
-           }), Qb);
-           return () => {
-             window.clearTimeout(Yb)
-           }
-         }), [bb]), bb > performance.now()
-       }(Lb.restedEndsAt), {
-         energy: Hb,
-         breakEvenEnergy: Sb,
-         luckPercent: rb
- ... (70 more removed lines; see GitHub link above)
+       } = (0, gP.A)(), SP = JP.loadout, GP = JP.open ? SP.loadoutWalkthrough.map((PP => ({
+         target: PP,
+         info: TJ(SP, PP)
+       }))).find((PP => {
+         let {
+           info: JP
+         } = PP;
+         return !JP.equipped
+       })) : void 0;
+       let lP = null,
+         wP = null;
+       if (void 0 !== GP) {
+         const {
+           target: PP,
+           info: RP
+         } = GP;
+ ... (33 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6027` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L939-L942) · [Before (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6027)

```diff
-         startedAt: Lb
+         target: JP,
+         placement: RP,
+         onDismiss: fP,
+         children: sP
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6029-L6036` → after: `L944-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L944-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L944-L970) · [Before (L6029-L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6029-L6036)

```diff
-       const Qb = Math.max(0, Math.floor(-(0, vY.g)(Lb)));
-       return (0, sb.jsx)("div", {
-         className: "GreenvilleMarketCountdown",
-         role: "timer",
-         children: (0, sb.jsxs)("div", {
-           className: "GreenvilleMarketCountdownTime FullyFancyText",
-           children: [Math.floor(Qb / 60), ":", String(Qb % 60).padStart(2, "0")]
-         })
+       const {
+         t: SP
+       } = (0, gP.A)(), GP = (0, AP.useRef)(JP);
+       return GP.current = JP, (0, LJ.t)("popup", GP, fP), (0, hP.jsxs)(xJ.f, {
+         target: JP,
+         placement: RP,
+         className: "LoadoutWalkthroughStep",
+         spotlightMargin: 10,
+         children: [(0, hP.jsxs)("div", {
+           className: "LoadoutWalkthroughHeader",
+           children: [(0, hP.jsx)("img", {
+             className: "LoadoutWalkthroughPortrait",
+             src: pJ,
+             alt: "",
+             draggable: !1
+           }), (0, hP.jsx)("span", {
+ ... (11 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6039-L6100` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L973) · [Before (L6039-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6039-L6100)

```diff
-     const IH = "greenvilleSmugglerView",
-       EH = {
-         open: !1,
-         deals: [],
-         soldOutSlots: [],
-         selected: 0,
-         rotatesAtMs: 0,
-         statusKey: null,
-         boughtSlot: null
-       };
-     class OH extends kL {
-       constructor(bb, Lb, Qb, Yb) {
-         super(EH, bb, Lb), this.onBought = Yb, this.purchases = void 0, this.day = 0, this.select = bb => {
-           this.set({
-             ...this.getView(),
-             selected: bb
- ... (46 more removed lines; see GitHub link above)
+     const iJ = new Set(["loadoutStatReload", "loadoutStatResupply"]);
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6104` → after: `L977-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L977-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L977-L978) · [Before (L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6104)

```diff
-         deal: Lb
+         cost: JP,
+         loadout: RP
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6108-L6112` → after: `L982-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L982-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L982-L999) · [Before (L6108-L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6108-L6112)

```diff
-       } = (0, jb.F)(), [Yb, Vb] = Lb;
-       return (0, sb.jsxs)(sb.Fragment, {
-         children: [(0, sb.jsx)(JL, {
-           item: Yb
-         }), Vb > 1 && ` ${Qb("greenvilleGame:smugglerAmount",{amount:Vb})}`]
+       } = (0, gP.A)();
+       return JP.loadoutCostCoins <= 0 && 0 === JP.loadoutCostParts.length ? (0, hP.jsx)("span", {
+         className: "LoadoutCost",
+         children: AP(`${aP}:loadoutFree`)
+       }) : (0, hP.jsxs)("span", {
+         className: "LoadoutCost",
+         children: [JP.loadoutCostCoins > 0 && (0, hP.jsx)(OP, {
+           itemName: YP,
+           amount: JP.loadoutCostCoins,
+           held: RP.loadoutCoins
+         }), JP.loadoutCostParts.map((PP => {
+           const JP = AJ(RP, PP.loadoutPartCurrency);
+           return (0, hP.jsx)(OP, {
+             itemName: JP.loadoutHeldPartItem,
+             amount: PP.loadoutPartAmount,
+             held: JP.loadoutHeldPartAmount
+ ... (2 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6115-L6118` → after: `L1002-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1002-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1002-L1006) · [Before (L6115-L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6115-L6118)

```diff
- 
-     function CH(bb, Lb) {
-       return bb.boughtSlot === Lb ? "bought" : bb.soldOutSlots.includes(Lb) ? "soldOut" : "forSale"
-     }
+     const mJ = {
+       loadoutStatFireRate: `${aP}:loadoutUnitPerMinute`,
+       loadoutStatReload: `${aP}:loadoutUnitSeconds`,
+       loadoutStatResupply: `${aP}:loadoutUnitSeconds`
+     };
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6121-L6122` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1009) · [Before (L6121-L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6121-L6122)

```diff
-       let [, , Lb, Qb] = bb;
-       return Lb < Qb
+       return "loadoutStatPotency" === PP.loadoutStatKind ? (0, uP.W)(PP.loadoutStatValue) : String(PP.loadoutStatValue)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6127-L6128` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1015) · [Before (L6127-L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6127-L6128)

```diff
-         state: Lb,
-         deal: Qb
+         option: RP
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6132-L6144` → after: `L1019-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1019-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1019-L1071) · [Before (L6132-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6132-L6144)

```diff
-       } = (0, jb.F)();
-       return (0, sb.jsxs)(sb.Fragment, {
-         children: ["bought" === Lb && (0, sb.jsx)("span", {
-           className: "GreenvilleBoardBadge",
-           children: Yb("greenvilleGame:smugglerJustBought")
-         }), "soldOut" === Lb && (0, sb.jsx)("span", {
-           className: "GreenvilleBoardBadge Muted",
-           children: Yb("greenvilleGame:smugglerSoldOut")
-         }), "forSale" === Lb && qH(Qb) && (0, sb.jsxs)("span", {
-           className: "GreenvilleBoardBadge",
-           children: [(0, sb.jsx)(NL.b, {
-             name: "cloud-fog"
-           }), Yb("greenvilleGame:smugglerFogSale")]
+       } = (0, gP.A)(), fP = RP.loadoutOptionTiers, sP = null === (JP = fP[0]) || void 0 === JP ? void 0 : JP.loadoutTierStats.map((PP => PP.loadoutStatKind));
+       if (!sP || 0 === sP.length) return null;
+       const SP = RP.loadoutOptionOwnedTier,
+         GP = (PP, JP) => {
+           var RP;
+           return null === (RP = fP[PP]) || void 0 === RP ? void 0 : RP.loadoutTierStats.find((PP => PP.loadoutStatKind === JP))
+         };
+       return (0, hP.jsxs)("table", {
+         className: "LoadoutTierTable",
+         children: [(0, hP.jsx)("thead", {
+           children: (0, hP.jsxs)("tr", {
+             children: [(0, hP.jsx)("th", {}), fP.map(((PP, JP) => (0, hP.jsx)("th", {
+               className: wP()({
+                 Current: JP + 1 === SP,
+                 Next: JP === SP
+               }),
+ ... (37 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6157-L6158` → after: `L1079-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1079-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1079-L1081) · [Before (L6157-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6157-L6158)

```diff
-         gold: Qb,
-         controller: Yb
+         controller: RP,
+         slot: AP,
+         option: fP
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6162-L6183` → after: `L1085-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1085-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1085-L1114) · [Before (L6162-L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6162-L6183)

```diff
-       } = (0, jb.F)(), Hb = Lb.selected, Sb = Lb.deals[Hb], [rb, , fb, mb] = Sb, Ab = CH(Lb, Hb), Fb = fb > Qb;
-       return (0, sb.jsxs)(jL, {
-         icon: (0, sb.jsx)(eL, {
-           item: rb
-         }),
-         name: (0, sb.jsx)(tH, {
-           deal: Sb
-         }),
-         badges: (0, sb.jsx)(uH, {
-           state: Ab,
-           deal: Sb
-         }),
-         children: [(0, sb.jsx)("dl", {
-           className: "GreenvilleBoardFacts",
-           children: (0, sb.jsxs)("div", {
-             children: [(0, sb.jsx)("dt", {
- ... (6 more removed lines; see GitHub link above)
+       } = (0, gP.A)(), SP = JP.loadout, GP = fP.loadoutOptionOwnedTier, lP = fP.loadoutOptionTiers.length, wP = AP.loadoutSlotEquippedId === fP.loadoutOptionId, IP = GP < lP ? fP.loadoutOptionTiers[GP].loadoutTierCost : null, jP = null !== IP && RJ(SP, IP), vP = fP.loadoutOptionI … [truncated]
+       return (0, hP.jsxs)(hP.Fragment, {
+         children: [(0, hP.jsx)(NJ, {
+           icon: fP.loadoutOptionIcon,
+           name: fP.loadoutOptionName,
+           status: 0 === GP ? sP(`${aP}:loadoutLocked`) : lP > 1 ? sP(`${aP}:loadoutTier`, {
+             tier: (0, uP.W)(GP)
+           }) : null,
+           locked: 0 === GP,
+           equipped: wP
+         }), (0, hP.jsx)("p", {
+           className: "BoardDescription",
+           children: fP.loadoutOptionDescription
+         }), (0, hP.jsx)(rJ, {
+           option: fP
+         }), (0, hP.jsxs)("div", {
+ ... (14 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6186-L6193` → after: `L1117-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1117-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1117-L1121) · [Before (L6186-L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6186-L6193)

```diff
-           })
-         }), (0, sb.jsxs)("div", {
-           className: "GreenvilleBoardActions",
-           children: ["forSale" === Ab && Fb && (0, sb.jsx)("span", {
-             className: "GreenvilleBoardHint",
-             children: Vb("greenvilleGame:smugglerRefusedMissingGold")
-           }), (0, sb.jsx)(sL.m, {
-             disabled: "forSale" !== Ab || Fb,
+           }), null === IP && lP > 1 && (0, hP.jsx)("span", {
+             className: "BoardHint",
+             children: sP(`${aP}:loadoutMaxed`)
+           }), GP > 0 && !wP && (0, hP.jsx)(yP.c, {
+             disabled: JP.pending,
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6195` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1123) · [Before (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6195)

```diff
-               Yb.buy(Hb)
+               RP.act("loadoutEquip", vP)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6197` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1125) · [Before (L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6197)

```diff
-             children: Vb(cH[Ab])
+             children: sP(`${aP}:loadoutEquip`)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6206` → after: `L1133-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1133-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1133-L1135) · [Before (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6206)

```diff
-         controller: Qb
+         view: JP,
+         controller: RP,
+         perk: AP
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6208-L6228` → after: `L1137-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1137-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1137-L1140) · [Before (L6208-L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6208-L6228)

```diff
-       const Yb = (0, ab.h)(IH, Qb.getView()),
-         Vb = HL(),
-         {
-           t: Hb
-         } = (0, jb.F)(),
-         Sb = (0, BH.b)(hH, Yb.rotatesAtMs, Yb.open);
-       return 0 === Yb.deals.length ? null : (0, sb.jsxs)(KL, {
-         open: Yb.open,
-         onDismiss: Qb.dismiss,
-         title: Hb("greenvilleGame:smugglerTitle"),
-         className: "GreenvilleSmugglerBoard",
-         headerExtra: (0, sb.jsx)(YQ, {
-           children: (0, sb.jsx)("span", {
-             className: "GreenvilleBoardLevel",
-             children: Sb
-           })
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: fP
+       } = (0, gP.A)(), sP = JP.loadout, SP = sJ(sP), GP = AP.loadoutPerkId, lP = DJ();
+       return (0, hP.jsxs)(hP.Fragment, {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6230-L6246` → after: `L1142-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1142-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1142-L1161) · [Before (L6230-L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6230-L6246)

```diff
-           roomy: !0,
-           children: Yb.deals.map(((bb, Lb) => {
-             const [Hb, , Sb] = bb, rb = CH(Yb, Lb);
-             return (0, sb.jsxs)(oL, {
-               icon: (0, sb.jsx)(eL, {
-                 item: Hb
-               }),
-               name: (0, sb.jsx)(tH, {
-                 deal: bb
-               }),
-               selected: Lb === Yb.selected,
-               locked: "soldOut" === rb,
-               className: Gb()("GreenvilleSmugglerPocket", {
-                 Bought: "bought" === rb
-               }),
-               onSelect: () => {
- ... (1 more removed lines; see GitHub link above)
+           icon: AP.loadoutPerkIcon,
+           name: AP.loadoutPerkName,
+           status: AP.loadoutPerkOwned ? null : fP(`${aP}:loadoutLocked`),
+           locked: !AP.loadoutPerkOwned,
+           equipped: AP.loadoutPerkEquipped
+         }), (0, hP.jsx)("p", {
+           className: "BoardDescription",
+           children: AP.loadoutPerkDescription
+         }), (0, hP.jsxs)("div", {
+           ref: lP("act", GP),
+           className: "BoardActions",
+           children: [!AP.loadoutPerkOwned && (0, hP.jsxs)("div", {
+             className: "LoadoutBuy",
+             children: [(0, hP.jsx)(WJ, {
+               cost: AP.loadoutPerkCost,
+               loadout: sP
+ ... (4 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6248-L6384` → after: `L1163-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1163-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1163-L1179) · [Before (L6248-L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6248-L6384)

```diff
-               children: [(0, sb.jsx)(uH, {
-                 state: rb,
-                 deal: bb
-               }), (0, sb.jsx)(LQ, {
-                 amount: Sb,
-                 zA: "forSale" === rb ? Vb : void 0,
-                 inTile: !0
-               })]
-             }, Lb)
-           }))
-         }), (0, sb.jsx)(yH, {
-           view: Yb,
-           gold: Vb,
-           controller: Qb
-         })]
-       })
- ... (121 more removed lines; see GitHub link above)
+               children: fP(`${aP}:loadoutUnlock`)
+             })]
+           }), AP.loadoutPerkOwned && !AP.loadoutPerkEquipped && (0, hP.jsx)(yP.c, {
+             disabled: SP || JP.pending,
+             onClick: () => {
+               RP.act("loadoutEquip", GP)
+             },
+             children: fP(`${aP}:loadoutEquip`)
+           }), AP.loadoutPerkOwned && !AP.loadoutPerkEquipped && SP && (0, hP.jsx)("span", {
+             className: "BoardHint",
+             children: fP(`${aP}:loadoutSocketsFullHint`)
+           }), AP.loadoutPerkEquipped && (0, hP.jsx)(yP.O, {
+             disabled: JP.pending,
+             onClick: () => {
+               RP.act("loadoutUnequip", GP)
+             },
+ ... (1 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6398-L6399` → after: `L1187-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1187-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1187-L1191) · [Before (L6398-L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6398-L6399)

```diff
-         blade: Lb,
-         textRef: Qb
+         icon: JP,
+         name: RP,
+         status: AP,
+         locked: fP,
+         equipped: sP
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6401-L6412` → after: `L1193-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1193-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1193-L1208) · [Before (L6401-L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6401-L6412)

```diff
-       return (0, sb.jsxs)("span", {
-         ref: Qb,
-         className: "GreenvilleNavBladeText",
-         children: [null !== Lb.number && (0, sb.jsx)("span", {
-           className: "GreenvilleNavNumber",
-           children: Lb.number
-         }), (0, sb.jsxs)("span", {
-           className: "GreenvilleNavStreet",
-           children: [Lb.street.shortName, " ", (0, sb.jsx)("span", {
-             className: "GreenvilleNavSuffix",
-             children: Lb.street.suffix
-           })]
+       const {
+         t: SP
+       } = (0, gP.A)();
+       return (0, hP.jsxs)(NP, {
+         icon: (0, hP.jsx)(WP, {
+           itemName: JP
+         }),
+         name: RP,
+         children: [null !== AP && (0, hP.jsx)("span", {
+           className: wP()("LoadoutStatusText", {
+             Locked: fP
+           }),
+           children: AP
+         }), sP && (0, hP.jsx)("span", {
+           className: "BoardBadge",
+           children: SP(`${aP}:loadoutEquippedBadge`)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6443-L6444` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1215-L1216) · [Before (L6443-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6443-L6444)

```diff
-         controller: Qb,
-         nav: Yb
+         view: JP,
+         controller: RP
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6446-L6558` → after: `L1218-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1218-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1218-L1239) · [Before (L6446-L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6446-L6558)

```diff
-       (0, ab.h)(fY, null), (0, ab.h)(ZV, null);
-       const {
-         t: Hb
-       } = (0, jb.F)(), Sb = (0, ib.e)(), rb = (0, Vb.useRef)(null), fb = (0, Vb.useRef)(null), mb = (0, Vb.useRef)(null), Fb = (0, Vb.useRef)(null), wb = (0, Vb.useRef)(null), Xb = (0, Vb.useRef)(null), Gb = (0, bQ.g)("hiddenPlayerNames"), [kb, lb] = (0, Vb.useState)(null), {
-         top: Nb,
-         bottom: xb,
-         belowToasts: zb
-       } = (0, DH.m)(kb, kb, !1, !0), Pb = Qb.getPlace(), gb = Yb.getAddress(), Jb = Yb.isInSewers(), eb = Pb && function(bb, Lb, Qb, Yb, Vb) {
-         if (Yb) return {
-           key: "sewers",
-           name: bb("greenvilleGame:placeSewers"),
-           eyebrow: null
-         };
-         switch (Lb.kind) {
-           case "hudTown":
-             return "city" !== Lb.place ? {
- ... (97 more removed lines; see GitHub link above)
+       const AP = JP.loadout;
+       if ("loadoutPerks" === JP.slot) {
+         const PP = AP.loadoutPerks.find((PP => PP.loadoutPerkId === JP.selectedId));
+         return (0, hP.jsx)("section", {
+           className: "BoardDetail",
+           children: PP && (0, hP.jsx)(oJ, {
+             view: JP,
+             controller: RP,
+             perk: PP
+           })
+         })
+       }
+       const fP = fJ(AP, JP.slot),
+         sP = fP.loadoutSlotOptions.find((PP => PP.loadoutOptionId === JP.selectedId));
+       return (0, hP.jsx)("section", {
+         className: "BoardDetail",
+ ... (6 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6564-L6568` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1245-L1246) · [Before (L6564-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6564-L6568)

```diff
-         title: Lb,
-         tagRef: Qb,
-         job: Yb,
-         home: Vb,
-         sewers: Hb
+         view: JP,
+         controller: RP
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6570-L6585` → after: `L1248-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1248-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1248-L1289) · [Before (L6570-L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6570-L6585)

```diff
-       return (0, sb.jsxs)("div", {
-         ref: Qb,
-         className: Gb()("GreenvillePlaceTag", {
-           Sewers: Hb
-         }),
-         role: "status",
-         children: [null !== Lb.eyebrow && (0, sb.jsx)("span", {
-           className: "GreenvillePlaceTagEyebrow",
-           children: Lb.eyebrow
-         }), (0, sb.jsx)("strong", {
-           className: "GreenvillePlaceTagName",
-           children: Lb.name
-         }), Yb && (0, sb.jsx)(HS, {
-           job: Yb
-         }), Vb && (0, sb.jsx)(rS, {
-           home: Vb
+       const {
+         t: AP
+       } = (0, gP.A)(), fP = JP.loadout, sP = DJ();
+       return (0, hP.jsxs)("nav", {
+         className: "LoadoutKit",
+         "aria-label": AP(`${aP}:loadoutKit`),
+         children: [fP.loadoutSlots.map((PP => {
+           const fP = PP.loadoutSlotOptions.find((JP => JP.loadoutOptionId === PP.loadoutSlotEquippedId));
+           return (0, hP.jsxs)("button", {
+             ref: sP("section", PP.loadoutSlotKind),
+             type: "button",
+             className: wP()("LoadoutKitSlot", {
+               Selected: JP.slot === PP.loadoutSlotKind
+             }),
+             onClick: () => {
+               RP.selectSlot(PP.loadoutSlotKind)
+ ... (26 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6592` → after: `L1296-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1296-L1297) · [Before (L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6592)

```diff
-         job: Lb
+         view: JP,
+         controller: RP
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6596-L6609` → after: `L1301-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1301-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1301-L1322) · [Before (L6596-L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6596-L6609)

```diff
-       } = (0, jb.F)(), {
-         level: Yb,
-         expInto: Vb,
-         expNeeded: Hb
-       } = Lb, Sb = 0 === Hb;
-       return (0, sb.jsxs)("div", {
-         className: "GreenvillePlaceTagRow",
-         children: [(0, sb.jsx)("span", {
-           className: "GreenvillePlaceTagJob",
-           "aria-hidden": "true",
-           children: (0, sb.jsx)(kb.c, {
-             itemName: pY[Lb.job],
-             amount: 0
-           })
+       } = (0, gP.A)(), fP = JP.loadout, sP = fP.loadoutPerks.filter((PP => PP.loadoutPerkEquipped)), SP = DJ();
+       return (0, hP.jsxs)("button", {
+         ref: SP("section", "loadoutPerks"),
+         type: "button",
+         className: wP()("LoadoutKitSlot", "LoadoutPerks", {
+           Selected: "loadoutPerks" === JP.slot
+         }),
+         onClick: () => {
+           RP.selectSlot("loadoutPerks")
+         },
+         children: [(0, hP.jsxs)("span", {
+           className: "LoadoutKitTop",
+           children: [(0, hP.jsx)("span", {
+             className: "LoadoutKitLabel",
+             children: AP(HJ.loadoutPerks)
+           }), (0, hP.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6611-L6634` → after: `L1324-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1324-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1324-L1344) · [Before (L6611-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6611-L6634)

```diff
-           className: "GreenvillePlaceTagLevel",
-           children: Qb("greenvilleGame:levelShort", {
-             level: Yb
-           })
-         }), (0, sb.jsx)("div", {
-           className: "GreenvillePlaceTagBar",
-           role: "progressbar",
-           "aria-valuemin": 0,
-           "aria-valuemax": 100,
-           "aria-valuenow": Sb ? 100 : Math.round(Vb / Hb * 100),
-           children: (0, sb.jsx)("div", {
-             className: "GreenvillePlaceTagBarFill",
-             style: {
-               transform: `scaleX(${Sb?1:Math.min(1,Vb/Hb)})`
-             }
-           })
- ... (8 more removed lines; see GitHub link above)
+           className: "LoadoutSockets",
+           children: Array.from({
+             length: fP.loadoutMaxPerks
+           }, ((PP, JP) => {
+             const RP = sP[JP];
+             return (0, hP.jsxs)("span", {
+               className: wP()("LoadoutSocket", {
+                 Filled: RP,
+                 Empty: !RP
+               }),
+               children: [(0, hP.jsx)("span", {
+                 className: "LoadoutSocketWell",
+                 children: RP && (0, hP.jsx)(WP, {
+                   itemName: RP.loadoutPerkIcon
+                 })
+               }), (0, hP.jsx)("span", {
+ ... (5 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6641` → after: `L1351-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1351-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1351-L1359) · [Before (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6641)

```diff
-         status: Lb
+         icon: JP,
+         name: RP,
+         selected: AP,
+         equipped: fP,
+         locked: sP,
+         ownedTier: SP,
+         tiers: GP,
+         buttonRef: lP,
+         onSelect: wP
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6645-L6684` → after: `L1363-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1363-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1363-L1383) · [Before (L6645-L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6645-L6684)

```diff
-       } = (0, jb.F)();
-       switch (Lb.kind) {
-         case "hudTier":
-           return (0, sb.jsxs)("span", {
-             className: Gb()("GreenvillePlaceChip", {
-               Locked: Lb.locked
-             }),
-             children: [Lb.locked && (0, sb.jsx)(NL.b, {
-               name: "lock"
-             }), Qb(`greenvilleGame:${Lb.tierKey}`)]
-           });
-         case "hudBay":
-           return (0, sb.jsxs)("span", {
-             className: "GreenvillePlaceChip",
-             children: [Qb("greenvilleGame:demolitionBayObject", {
-               material: Qb(`greenvilleGame:${Lb.materialKey}`),
- ... (24 more removed lines; see GitHub link above)
+       } = (0, gP.A)();
+       return (0, hP.jsxs)(oP, {
+         icon: (0, hP.jsx)(WP, {
+           itemName: JP
+         }),
+         name: RP,
+         selected: AP,
+         locked: sP,
+         buttonRef: lP,
+         onSelect: wP,
+         children: [fP && (0, hP.jsx)("span", {
+           className: "BoardBadge",
+           children: IP(`${aP}:loadoutEquippedBadge`)
+         }), sP && (0, hP.jsx)("span", {
+           className: "BoardBadge Muted",
+           children: IP(`${aP}:loadoutLocked`)
+ ... (5 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6689` → after: `L1388-L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1388-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1388-L1389) · [Before (L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6689)

```diff
-         home: Lb
+         view: JP,
+         controller: RP
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6691-L6811` → after: `L1391-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1391-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1391-L1405) · [Before (L6691-L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6691-L6811)

```diff
-       const {
-         t: Qb
-       } = (0, jb.F)();
-       return Lb.pvp || Lb.parkour || !Lb.visitorsAllowed ? (0, sb.jsxs)("div", {
-         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
-         children: [Lb.pvp && (0, sb.jsx)("span", {
-           className: "GreenvillePlaceChip Danger",
-           children: Qb("greenvilleGame:houseChipPvp")
-         }), Lb.parkour && (0, sb.jsx)("span", {
-           className: "GreenvillePlaceChip",
-           children: Qb("greenvilleGame:houseChipParkour")
-         }), !Lb.visitorsAllowed && (0, sb.jsxs)("span", {
-           className: "GreenvillePlaceChip Locked",
-           children: [(0, sb.jsx)(NL.b, {
-             name: "lock"
-           }), Qb("greenvilleGame:houseChipVisitorsOff")]
- ... (105 more removed lines; see GitHub link above)
+       const AP = JP.loadout,
+         fP = DJ();
+       if ("loadoutPerks" === JP.slot) return (0, hP.jsx)("div", {
+         className: "BoardTiles",
+         children: AP.loadoutPerks.map((PP => (0, hP.jsx)(qJ, {
+           icon: PP.loadoutPerkIcon,
+           name: PP.loadoutPerkName,
+           selected: JP.selectedId === PP.loadoutPerkId,
+           equipped: PP.loadoutPerkEquipped,
+           locked: !PP.loadoutPerkOwned,
+           ownedTier: 0,
+           tiers: 0,
+           buttonRef: fP("pv", PP.loadoutPerkId),
+           onSelect: () => {
+             RP.select(PP.loadoutPerkId)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6813-L6840` → after: `L1407-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1407-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1407-L1422) · [Before (L6813-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6813-L6840)

```diff
-           case "tutJobs":
-             this.setCard({
-               kind: "jobs",
-               places: bb[1]
-             });
-             break;
-           case "tutHidden":
-             this.setCard(null);
-             break;
-           case "tutPicker": {
-             var Lb;
-             const [, Qb, Yb, Vb] = bb, Hb = this.view.picker;
-             null !== Vb && this.tries.takeAnswer(Vb), this.confirmedHouse = Yb, this.set({
-               ...this.view,
-               picker: {
-                 houses: Qb.map((bb => {
- ... (12 more removed lines; see GitHub link above)
+         }, PP.loadoutPerkId)))
+       });
+       const sP = fJ(AP, JP.slot);
+       return (0, hP.jsx)("div", {
+         className: "BoardTiles",
+         children: sP.loadoutSlotOptions.map((PP => (0, hP.jsx)(qJ, {
+           icon: PP.loadoutOptionIcon,
+           name: PP.loadoutOptionName,
+           selected: JP.selectedId === PP.loadoutOptionId,
+           equipped: sP.loadoutSlotEquippedId === PP.loadoutOptionId,
+           locked: 0 === PP.loadoutOptionOwnedTier,
+           ownedTier: PP.loadoutOptionOwnedTier,
+           tiers: PP.loadoutOptionTiers.length,
+           buttonRef: fP("pv", PP.loadoutOptionId),
+           onSelect: () => {
+             RP.select(PP.loadoutOptionId)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6842-L6908` → after: `L1424-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1424-L1425) · [Before (L6842-L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6842-L6908)

```diff
-           case "tutPickerClosed":
-             this.dropPickerPresses(), this.set({
-               ...this.view,
-               picker: null
-             });
-             break;
-           case "tutCelebrate":
-             this.celebrate(bb[1], bb[2]);
-             break;
-           case "tutHomeMarker":
-             this.set({
-               ...this.view,
-               homeMarker: bb[1]
-             })
-         }
-       }
- ... (51 more removed lines; see GitHub link above)
+         }, PP.loadoutOptionId)))
+       })
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6916` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1430) · [Before (L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6916)

```diff
-         controller: Lb
+         loadout: JP
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6918-L6935` → after: `L1432-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1432-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1432-L1437) · [Before (L6918-L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6918-L6935)

```diff
-       (0, ab.h)(fS, null);
-       const Qb = Lb.getView().picker;
-       return (0, sb.jsx)(gL.d, {
-         show: null !== Qb,
-         forcePointerUnlock: null !== Qb,
-         close: kS,
-         globallyUniqueKey: "greenvilleHousePicker",
-         escDoesExit: !1,
-         closeOnPressBackground: !1,
-         padBackCloses: !1,
-         doGameplayStartStopOnShow: !0,
-         cameraKeeper: !0,
-         ignorePressesAsShown: !0,
-         className: "GreenvilleHousePickerOverlay",
-         children: null !== Qb && (0, sb.jsx)(aS, {
-           picker: Qb,
- ... (2 more removed lines; see GitHub link above)
+       return (0, hP.jsx)(cP, {
+         coins: JP.loadoutCoins,
+         children: JP.loadoutHeldParts.filter((PP => PP.loadoutHeldPartAmount > 0)).map((PP => (0, hP.jsx)(OP, {
+           itemName: PP.loadoutHeldPartItem,
+           amount: PP.loadoutHeldPartAmount
+         }, PP.loadoutHeldPartCurrency)))
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6944-L6991` → after: `L1445-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1445-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1445-L1483) · [Before (L6944-L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6944-L6991)

```diff
-       const {
-         t: Yb
-       } = (0, jb.F)();
-       return (0, sb.jsxs)("section", {
-         className: "GreenvilleHousePicker",
-         role: "dialog",
-         "aria-modal": "true",
-         "aria-labelledby": TS,
-         children: [(0, sb.jsx)("h2", {
-           id: TS,
-           className: "GreenvilleHousePickerTitle",
-           children: Yb("greenvilleGame:tutPickerTitle")
-         }), (0, sb.jsx)("div", {
-           className: "GreenvilleHousePickerHouses",
-           children: Lb.houses.map((bb => {
-             let {
- ... (32 more removed lines; see GitHub link above)
+       const RP = (0, IP.l)(vJ, JP.getSnapshot()),
+         {
+           t: AP
+         } = (0, gP.A)();
+       if (null === RP.loadout) return null;
+       const fP = RP.notice;
+       return (0, hP.jsx)(aJ, {
+         view: RP,
+         onDismiss: JP.dismiss,
+         children: (0, hP.jsxs)(iP, {
+           open: RP.open,
+           onDismiss: JP.dismiss,
+           title: AP(`${aP}:loadoutTitle`),
+           className: "ContainmentLoadoutPanel",
+           headerExtra: (0, hP.jsx)(dJ, {
+             loadout: RP.loadout
+ ... (23 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L6999-L7007` → after: `L1487-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1487-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1487-L1510) · [Before (L6999-L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L6999-L7007)

```diff
-     function zS(bb, Lb, Qb, Yb, Hb) {
-       const Sb = Hb ? null : Yb,
-         {
-           isTouchScreen: rb
-         } = (0, Mb.m)(["isTouchScreen"]),
-         fb = (0, ib.e)(),
-         mb = (0, Vb.useRef)(1 / 0),
-         Ab = Lb => () => {
-           performance.now() >= mb.current && !(0, NS.o)() && null === bb.getView().picker && Lb()
+     function BJ(PP, JP, RP) {
+       const AP = PP.locatorEntries.find((PP => PP.locatorEntryId === RP));
+       if (!AP) return null;
+       const fP = AP.locatorEntryName;
+       if ("locatorDisarm" === JP) return AP.locatorEntryArmed ? {
+         board: QJ(PP, null),
+         notice: CJ("locatorNoticeDisarmed", fP)
+       } : null;
+       if ("locatorArm" === JP) return AP.locatorEntryOwned && !AP.locatorEntryArmed ? {
+         board: QJ(PP, RP),
+         notice: CJ("locatorNoticeArmed", fP)
+       } : null;
+       if (AP.locatorEntryOwned || PP.locatorCoins < AP.locatorEntryPrice) return null;
+       const sP = QJ({
+         ...PP,
+         locatorCoins: PP.locatorCoins - AP.locatorEntryPrice
+ ... (8 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7009-L7016` → after: `L1512-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1512-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1512-L1513) · [Before (L7009-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7009-L7016)

```diff
-         Fb = !rb && !fb && (null !== Qb || null !== Sb),
-         wb = (0, xS.h)("hudCard", Fb ? {
-           yes: Qb && Ab(Qb),
-           no: Sb && Ab(Sb)
-         } : null);
-       return (0, Vb.useLayoutEffect)((() => {
-         mb.current = wb ? performance.now() + sS.w : 1 / 0
-       }), [wb, Lb]), wb
+         notice: CJ("locatorNoticeBought", fP)
+       }
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7019-L7027` → after: `L1516-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1516-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1516-L1566) · [Before (L7019-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7019-L7027)

```diff
-     function PS(bb) {
-       let {
-         keyCode: Lb
-       } = bb;
-       return (0, sb.jsx)(ob.b, {
-         className: "GreenvilleTutorialCardKey",
-         keyCode: Lb,
-         padHidesKey: !0
-       })
+     function QJ(PP, JP) {
+       return {
+         ...PP,
+         locatorEntries: PP.locatorEntries.map((PP => {
+           const RP = PP.locatorEntryId === JP;
+           return PP.locatorEntryArmed === RP ? PP : {
+             ...PP,
+             locatorEntryArmed: RP
+           }
+         }))
+       }
+     }
+ 
+     function CJ(PP, JP) {
+       return {
+         locatorNoticeKey: PP,
+ ... (35 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7030-L7034` → after: `L1569-L1571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1569-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1569-L1571) · [Before (L7030-L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7030-L7034)

```diff
-         farm: "farming",
-         lumberMill: "woodcutting",
-         quarry: "mining",
-         marketStreet: "market",
-         demolitionYard: "demolition"
+         locatorContained: `${aP}:locatorFlavourContained`,
+         locatorEncountered: `${aP}:locatorFlavourEncountered`,
+         locatorUnseen: `${aP}:locatorFlavourUnseen`
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7036` → after: `L1573-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1573-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1573-L1577) · [Before (L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7036)

```diff
-       JS = new TY.d;
+       bJ = {
+         codexAnyDifficulty: null,
+         codexNormalOnly: `${aP}:locatorAttunedNormal`,
+         codexHardOnly: `${aP}:locatorAttunedHard`
+       };
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7039-L7042` → after: `L1580-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1580-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1580-L1590) · [Before (L7039-L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7039-L7042)

```diff
-       const [bb, Lb] = (0, Vb.useState)(null);
-       return (0, Vb.useLayoutEffect)((() => bb ? JS.claim(bb) : void 0), [bb]), (0, sb.jsx)("div", {
-         ref: Lb,
-         className: "GreenvilleTutorialCardSlot"
+       return (0, hP.jsx)(hP.Fragment, {
+         children: Array.from({
+           length: 5
+         }, ((PP, JP) => (0, hP.jsx)("span", {
+           className: "LocatorFly",
+           children: (0, hP.jsx)("img", {
+             src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
+             alt: "",
+             draggable: !1
+           })
+         }, JP)))
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7048` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1596) · [Before (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7048)

```diff
-         controller: Lb
+         entry: JP
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7050-L7075` → after: `L1598-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1598-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1598-L1607) · [Before (L7050-L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7050-L7075)

```diff
-       (0, ab.h)(fS, null);
-       const Qb = (0, GY.r)(XY.h),
-         Yb = (0, Tb.u)("topCentre"),
-         Hb = (0, TY.f)(JS),
-         Sb = Qb ? Hb : Yb,
-         [rb] = (0, Vb.useState)((() => {
-           const bb = document.createElement("div");
-           return bb.style.display = "contents", bb
-         }));
-       (0, Vb.useLayoutEffect)((() => {
-         if (Sb) return Sb.append(rb), () => {
-           rb.remove()
-         }
-       }), [Sb, rb]);
-       const fb = Lb.getView().card;
-       return Sb && (0, pb.createPortal)((0, sb.jsxs)(sb.Fragment, {
- ... (10 more removed lines; see GitHub link above)
+       const {
+         t: RP
+       } = (0, gP.A)();
+       return JP.locatorEntryArmed ? (0, hP.jsx)("span", {
+         className: "BoardBadge Armed",
+         children: RP(`${aP}:locatorArmedBadge`)
+       }) : JP.locatorEntryOwned ? (0, hP.jsx)("span", {
+         className: "BoardBadge",
+         children: RP(`${aP}:locatorOwnedBadge`)
+       }) : null
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7080-L7082` → after: `L1612-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1612-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1612-L1614) · [Before (L7080-L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7080-L7082)

```diff
-         card: Lb,
-         controller: Qb,
-         wide: Yb
+         entry: JP,
+         coins: RP,
+         inTile: AP = !1
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7103-L7130` → after: `L1617-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1617-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1617-L1620) · [Before (L7103-L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7103-L7130)

```diff
-         wide: Yb,
-         fold: mb,
-         heading: (0, sb.jsxs)(sb.Fragment, {
-           children: [(0, sb.jsx)("span", {
-             className: "GreenvilleTutorialCardLine",
-             children: Sb
-           }), rb && (0, sb.jsxs)("span", {
-             className: "GreenvilleTutorialCardCount",
-             children: [(0, bL.i)(Math.min(Lb.count, Lb.goal)), "/", (0, bL.i)(Lb.goal)]
-           })]
-         }),
-         compactAction: Fb,
-         body: rb && (0, sb.jsx)("div", {
-           className: "GreenvilleTutorialCardBar",
-           "aria-hidden": "true",
-           children: (0, sb.jsx)("span", {
- ... (12 more removed lines; see GitHub link above)
+         itemName: YP,
+         amount: JP.locatorEntryPrice,
+         held: RP,
+         inTile: AP
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7136` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1626) · [Before (L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7136)

```diff
-         card: Lb,
+         view: JP,
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7138` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1628) · [Before (L7138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7138)

```diff
-         wide: Yb
+         entry: AP
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7142-L7181` → after: `L1632-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1632-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1632-L1676) · [Before (L7142-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7142-L7181)

```diff
-       } = (0, jb.F)(), Hb = () => {
-         Qb.skip("guide")
-       }, Sb = jS(), rb = zS(Qb, XS(Lb), null, Hb, Sb.compact);
-       return (0, sb.jsx)(IS, {
-         wide: Yb,
-         fold: Sb,
-         jobs: !0,
-         heading: (0, sb.jsx)("span", {
-           className: "GreenvilleTutorialCardLine",
-           children: Vb("greenvilleGame:tutJobsTitle")
-         }),
-         body: (0, sb.jsx)("ul", {
-           className: "GreenvilleTutorialCardJobs",
-           children: Lb.places.map((bb => (0, sb.jsxs)("li", {
-             className: "GreenvilleTutorialCardJob",
-             children: [(0, sb.jsx)("span", {
- ... (24 more removed lines; see GitHub link above)
+       } = (0, gP.A)(), sP = AP.locatorEntryId, SP = JP.locators.locatorEntries.find((PP => PP.locatorEntryArmed && PP !== AP));
+       return (0, hP.jsxs)("div", {
+         className: "BoardActions",
+         children: [AP.locatorEntryArmed && (0, hP.jsx)(yP.O, {
+           disabled: JP.pending,
+           onClick: () => {
+             RP.act("locatorDisarm", sP)
+           },
+           children: fP(`${aP}:locatorDisarm`)
+         }), AP.locatorEntryOwned && !AP.locatorEntryArmed && (0, hP.jsx)(yP.c, {
+           disabled: JP.pending,
+           onClick: () => {
+             RP.act("locatorArm", sP)
+           },
+           children: fP(`${aP}:locatorArm`)
+         }), !AP.locatorEntryOwned && (0, hP.jsxs)("div", {
+ ... (29 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7187-L7189` → after: `L1682-L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1682-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1682-L1684) · [Before (L7187-L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7187-L7189)

```diff
-         owner: Lb,
-         skip: Qb,
-         showKey: Yb
+         view: JP,
+         controller: RP,
+         entry: AP
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7193-L7199` → after: `L1688-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1688-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1688-L1718) · [Before (L7193-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7193-L7199)

```diff
-       } = (0, jb.F)();
-       return (0, sb.jsxs)(sL.f, {
-         className: "GreenvilleTutorialCardSkip",
-         touchPressOn: "pointerup",
-         onClick: Qb,
-         children: [Vb("guide" === Lb ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Yb && (0, sb.jsx)(PS, {
-           keyCode: "KeyX"
+       } = (0, gP.A)(), sP = bJ[AP.locatorEntryDifficulty];
+       return (0, hP.jsxs)("section", {
+         className: "BoardDetail",
+         children: [(0, hP.jsxs)("div", {
+           className: wP()("LocatorLabel", {
+             Armed: AP.locatorEntryArmed
+           }),
+           children: [(0, hP.jsx)(NP, {
+             icon: (0, hP.jsx)(JR, {
+               entry: AP
+             }),
+             name: fP(`${aP}:locatorName`, {
+               name: AP.locatorEntryName
+             }),
+             children: (0, hP.jsx)(EJ, {
+               entry: AP
+ ... (15 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7217-L7228` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1725) · [Before (L7217-L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7217-L7228)

```diff
-         wide: Lb,
-         fold: {
-           phone: Qb,
-           expanded: Yb,
-           setExpanded: Vb,
-           compact: Hb
-         },
-         jobs: Sb = !1,
-         heading: rb,
-         compactAction: fb,
-         body: mb,
-         actions: Ab
+         controller: JP
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7230-L7234` → after: `L1727-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1727-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1727-L1742) · [Before (L7230-L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7230-L7234)

```diff
-       return (0, sb.jsxs)("div", {
-         className: Gb()("GreenvilleTrackerCard GreenvilleTutorialCard", {
-           Wide: Lb,
-           Jobs: Sb,
-           Compact: Hb
+       const RP = (0, IP.l)(MJ, JP.getSnapshot()),
+         {
+           t: AP
+         } = (0, gP.A)(),
+         fP = RP.locators;
+       if (null === fP) return null;
+       const sP = fP.locatorEntries.find((PP => PP.locatorEntryId === RP.selectedId)),
+         SP = RP.notice;
+       return (0, hP.jsxs)(iP, {
+         open: RP.open,
+         onDismiss: JP.dismiss,
+         title: AP(`${aP}:locatorTitle`),
+         className: "ContainmentLocatorPanel",
+         decor: (0, hP.jsx)(VJ, {}),
+         headerExtra: (0, hP.jsx)(cP, {
+           coins: fP.locatorCoins
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7236-L7256` → after: `L1744-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1744-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1744-L1779) · [Before (L7236-L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7236-L7256)

```diff
-         children: [(0, sb.jsxs)("div", {
-           className: "GreenvilleTutorialCardMain",
-           children: [(0, sb.jsxs)("div", {
-             className: "GreenvilleTutorialCardHead",
-             children: [Qb && (0, sb.jsxs)("button", {
-               type: "button",
-               className: "GreenvilleTutorialCardToggle",
-               "aria-expanded": Yb,
-               ...(0, sH.f)((() => {
-                 Vb(!Yb)
-               }), "pointerup"),
-               children: [rb, (0, sb.jsx)("span", {
-                 className: "GreenvilleTutorialCardChevron",
-                 "aria-hidden": "true",
-                 children: Yb ? "\u25b4" : "\u25be"
-               })]
- ... (5 more removed lines; see GitHub link above)
+         statusRefused: null === SP || void 0 === SP ? void 0 : SP.locatorNoticeRefused,
+         status: (0, hP.jsxs)(hP.Fragment, {
+           children: [(0, hP.jsx)("span", {
+             className: "LocatorKeeperBadge",
+             children: AP(`${aP}:locatorKeeperName`)
+           }), null !== SP && AP(`${aP}:${SP.locatorNoticeKey}`, {
+             name: SP.locatorNoticeName
+           })]
+         }),
+         children: [(0, hP.jsx)("div", {
+           className: "BoardTiles",
+           children: fP.locatorEntries.map((PP => (0, hP.jsxs)(oP, {
+             icon: (0, hP.jsx)(JR, {
+               entry: PP
+             }),
+             name: PP.locatorEntryName,
+ ... (20 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7263` → after: `L1786-L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1786-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1786-L1788) · [Before (L7263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7263)

```diff
-         controller: Lb
+         loadout: JP,
+         codex: RP,
+         locator: AP
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7265-L7290` → after: `L1790-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1790-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1790-L1796) · [Before (L7265-L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7265-L7290)

```diff
-       (0, ab.h)(fS, null), (0, ab.h)(nV, null);
-       const {
-         isTouchScreen: Qb
-       } = (0, Mb.m)(["isTouchScreen"]), {
-         t: Yb
-       } = (0, jb.F)(), Vb = Lb.getTarget(), Hb = Lb.getShownHome();
-       return null === Vb && null === Hb ? null : (0, sb.jsxs)("div", {
-         className: "GreenvilleMarketWaypoints",
-         children: [null !== Vb && (0, sb.jsx)(GV, {
-           bind: Lb.markers.bindMarker(mS),
-           look: "house",
-           label: Yb(Vb.labelKey),
-           extra: Qb && (0, sb.jsx)(NL.b, {
-             name: "hand-back-point-up",
-             className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
-           }),
- ... (10 more removed lines; see GitHub link above)
+       return (0, hP.jsxs)(hP.Fragment, {
+         children: [(0, hP.jsx)(KJ, {
+           controller: JP
+         }), (0, hP.jsx)(EP, {
+           controller: RP
+         }), (0, hP.jsx)(AR, {
+           controller: AP
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7294-L7353` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1800) · [Before (L7294-L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7294-L7353)

```diff
-     var OS = Qb(43295),
-       BS = Qb(43303);
-     class hS {
-       constructor(bb, Lb, Qb) {
-         this.api = bb, this.localPlayerId = Lb, this.muffle = Qb, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), bb.preloadSounds(["thunderRain"] … [truncated]
-       }
-       strike(bb, Lb, Qb) {
-         const Yb = this.api.getCameraPosition(),
-           Vb = Math.hypot(Yb[0] - bb, Yb[2] - Lb);
-         if (Vb > 160) return;
-         if ("underground" !== this.muffle()) {
-           var Hb;
-           const bb = .55 * (1 - .6 * Vb / 160) * (Qb ? .35 : 1);
-           null === (Hb = this.flashAnimation) || void 0 === Hb || Hb.cancel(), this.flashAnimation = this.flash.animate([{
-             opacity: 0
-           }, {
- ... (44 more removed lines; see GitHub link above)
+     var sR = RP(42420);
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7355-L7363` → after: `L1802-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1802-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1802-L1803) · [Before (L7355-L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7355-L7363)

```diff
-       constructor(bb, Lb, Qb) {
-         this.api = bb, this.localPlayerId = Lb, this.name = Qb, this.sound = null, bb.preloadSounds([Qb])
-       }
-       set(bb, Lb) {
-         0 === bb ? this.stop() : this.sound ? this.sound.setRelativeVolume(bb).setMuffle(Lb) : this.sound = this.api.playSound(this.localPlayerId, this.name, bb, 1, void 0, !0).setMuffle(Lb)
-       }
-       stop() {
-         var bb;
-         null === (bb = this.sound) || void 0 === bb || bb.stop(), this.sound = null
+       constructor(PP) {
+         this.sendMessageToServer = PP, this.replyTimer = null, this.listeners = new Set
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7365-L7368` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1805-L1806) · [Before (L7365-L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7365-L7368)

```diff
-     }
-     class uS {
-       constructor(bb, Lb, Qb) {
-         this.api = bb, this.localPlayerId = Lb, this.publishWeather = Qb, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightni … [truncated]
+       isPending() {
+         return null !== this.replyTimer
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7370-L7375` → after: `L1808-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1808-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1808-L1811) · [Before (L7370-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7370-L7375)

```diff
-       JF(bb) {
-         if ("weather" === bb[0]) this.weather = bb[1], this.publishWeather(this.weather);
-         else if ("lightning" === bb[0]) {
-           var Lb, Qb;
-           this.lightning.strike(bb[1], bb[2], null !== (Lb = null === (Qb = this.precipitation) || void 0 === Qb ? void 0 : Qb.isRoofed()) && void 0 !== Lb && Lb)
-         } else this.inCabin = bb[1]
+       send(PP, JP) {
+         return !this.isPending() && (this.replyTimer = setTimeout((() => {
+           this.replyTimer = null, JP(), this.notify()
+         }), sR.b), this.sendMessageToServer(PP), this.notify(), !0)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7377-L7378` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1813-L1814) · [Before (L7377-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7377-L7378)

```diff
-       getWeather() {
-         return this.weather
+       settle() {
+         return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7380-L7389` → after: `L1816-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1816-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1816-L1818) · [Before (L7380-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7380-L7389)

```diff
-       frame(bb, Lb) {
-         this.inSewers = Lb;
-         const Qb = performance.now(),
-           Yb = 0 === this.lastMs ? 0 : Math.min(Qb - this.lastMs, 250);
-         if (this.lastMs = Qb, this.shown !== this.weather && 0 === this.strength) {
-           var Vb, Hb;
-           this.shown = this.weather;
-           const bb = null === (Vb = tS[this.shown]) || void 0 === Vb ? void 0 : Vb.style;
-           var Sb;
-           if (bb && bb !== (null === (Hb = this.precipitation) || void 0 === Hb ? void 0 : Hb.style)) null === (Sb = this.precipitation) || void 0 === Sb || Sb.dispose(), this.precipitation = new OS.d(this.api, bb)
+       subscribe(PP) {
+         return this.listeners.add(PP), () => {
+           this.listeners.delete(PP)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7399-L7400` → after: `L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1822) · [Before (L7399-L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7399-L7400)

```diff
-         var bb;
-         null === (bb = this.precipitation) || void 0 === bb || bb.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
+         this.settle(), this.listeners.clear()
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7402-L7403` → after: `L1824-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1824-L1825) · [Before (L7402-L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7402-L7403)

```diff
-       muffle() {
-         return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
+       notify() {
+         for (const PP of this.listeners) PP()
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7406-L7464` → after: `L1828-L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1828-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1828-L1832) · [Before (L7406-L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7406-L7464)

```diff
-     const cS = {
-         farmGold: 1,
-         oreGold: 1,
-         deliveryGold: 1,
-         regrowTimeScale: 1,
-         smugglerPrice: 1
-       },
-       yS = {
-         clear: cS,
-         rain: {
-           ...cS,
-           farmGold: 1.2,
-           regrowTimeScale: .6
-         },
-         storm: {
-           ...cS,
- ... (43 more removed lines; see GitHub link above)
+     var GR = RP(42524);
+     const lR = new Map([
+       ["npc_general", pJ],
+       ["npc_tentacle_guy", GR]
+     ]);
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7467-L7498` → after: `L1835-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1835-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1835-L1838) · [Before (L7467-L7498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7467-L7498)

```diff
-       let {
-         controller: Lb
-       } = bb;
-       (0, ab.h)(CS, null);
-       const {
-         t: Qb
-       } = (0, jb.F)(), Yb = Lb ? Lb.getWeather() : "clear";
-       if ("clear" === Yb) return null;
-       const {
-         modifier: Vb,
-         icon: Hb,
-         nameKey: Sb,
-         perkKey: rb,
-         perk: fb
-       } = WS[Yb], mb = Qb(rb, {
-         percent: Math.round(100 * Math.abs(yS[Yb][fb] - 1))
- ... (16 more removed lines; see GitHub link above)
+       const JP = lR.get(PP);
+       if (void 0 === JP) return null;
+       const RP = document.createElement("img");
+       return RP.src = JP, RP.alt = "", RP.draggable = !1, RP.style.imageRendering = "pixelated", RP
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7500-L7516` → after: `L1840-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1840-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1840-L1847) · [Before (L7500-L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7500-L7516)

```diff
-     const US = function(bb, Lb, Qb, Yb) {
-       let Ab, {
-         localPlayerId: Xb
-       } = Yb;
-       const Gb = new tY((bb => {
-           Hb.i.YF(hY, bb)
-         })),
-         Tb = new wb((bb => {
-           Hb.i.YF(Fb, bb)
-         }), Gb.holdFor),
-         kb = {
-           onGain: () => {
-             Ab.playSound(Xb, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
-           },
-           onCoinLanded: (bb, Lb) => {
-             Ab.playSound(Xb, "pickUp", .3, 1 + .5 * bb / Math.max(1, Lb - 1))
- ... (1 more removed lines; see GitHub link above)
+     const IR = function() {
+       let PP, JP = !1,
+         RP = null,
+         lP = null;
+       const wP = [],
+         IP = PP => {
+           for (const JP of wP) JP !== PP && JP.close();
+           (0, GP.E)()
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7518-L7525` → after: `L1849-L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1849-L1850) · [Before (L7518-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7518-L7525)

```diff
-         ib = [],
-         ab = {
-           open: bb => {
-             for (const Lb of ib) Lb !== bb && Lb.onMenuClosed();
-             (0, fb.B)()
-           },
-           close: fb.m,
-           dismiss: fb.o
+         gP = PP => {
+           PP && (0, GP.s)()
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7528-L7566` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1853) · [Before (L7528-L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7528-L7566)

```diff
-           Hb.i.YF(aQ, bb)
-         }), ab, ((bb, Lb) => {
-           Ab.sendMessageToServer("greenvilleOreSell", {
-             oreSellItem: bb,
-             greenvilleOreSellRequestId: Lb
-           })
-         })),
-         Nb = new lL((bb => {
-           Hb.i.YF(iL, bb)
-         }), ab, ((bb, Lb) => {
-           Ab.sendMessageToServer("greenvilleDemolitionPick", {
-             demolitionIndex: bb,
-             greenvilleDemolitionPickRequestId: Lb
-           })
-         })),
-         sb = new qL((bb => {
- ... (23 more removed lines; see GitHub link above)
+           PP.sendMessageToServer(JP.messageType, JP.data)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7569-L7581` → after: `L1856-L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1856-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1856-L1857) · [Before (L7569-L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7569-L7581)

```diff
-           Hb.i.YF(aV, bb)
-         }), ab, Pb);
-       let Jb = null,
-         eb = null,
-         Kb = null,
-         pb = null;
-       const Mb = new RL((bb => {
-           Hb.i.YF(nL, bb)
-         }), (bb => {
-           Hb.i.YF(vL, bb)
-         }), ab, (bb => {
-           Ab.sendMessageToServer("greenvilleLumberAction", bb)
-         })),
+           SP.m.lg(vJ, PP, !0)
+         }), IP, gP, jP),
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7583-L7588` → after: `L1859-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1859-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1859-L1860) · [Before (L7583-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7583-L7588)

```diff
-           Hb.i.YF(BQ, bb)
-         }), (bb => {
-           Hb.i.YF(hQ, bb)
-         }), ab, (bb => {
-           Ab.sendMessageToServer("greenvilleFarmAction", bb)
-         })),
+           SP.m.lg(kP, PP, !0)
+         }), IP, gP),
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7590-L7603` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1862-L1864) · [Before (L7590-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7590-L7603)

```diff
-           Hb.i.YF(IH, bb)
-         }), ab, ((bb, Lb, Qb) => {
-           Ab.sendMessageToServer("greenvilleSmuggle", {
-             smugglerDay: bb,
-             smugglerSlot: Lb,
-             greenvilleSmuggleRequestId: Qb
-           })
-         }), (() => {
-           (0, Sb.b)(Ab, Xb)
-         }));
-       ib.push(lb, Nb, sb, Mb, ob, jb, gb);
-       let Ib = null,
-         Eb = null,
-         Ob = null;
+           SP.m.lg(MJ, PP, !0)
+         }), IP, gP, jP);
+       wP.push(vP, yP, zP);
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7606-L7665` → after: `L1867-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1867-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1867-L1872) · [Before (L7606-L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7606-L7665)

```diff
-           Ab = bb, Pb.start(bb), Jb = new iV(xb), eb = new mV(bb, xb), pb = Qb ? null : new uS(bb, Xb, (bb => {
-             Hb.i.YF(CS, bb)
-           })), Kb = new GS(new mb.b(kV, "greenvilleGame:marketDistance"), (bb => {
-             Hb.i.YF(fS, bb)
-           }), (Lb => {
-             bb.sendMessageToServer("greenvilleTutorialAction", Lb)
-           }), Gb.celebrate, Pb), Ib = (0, fb.J)((0, Vb.createElement)(Vb.Fragment, null, (0, Vb.createElement)(YS, {
-             controller: zb,
-             nav: Pb
-           }), (0, Vb.createElement)(nb, {
-             controller: Tb
-           }), (0, Vb.createElement)(cY, {
-             controller: Gb
-           }), (0, Vb.createElement)(wV, {
-             market: xb,
-             markers: Jb
- ... (44 more removed lines; see GitHub link above)
+           PP = JP, RP = (0, GP.R)(null, {
+             content: (0, AP.createElement)(fR, {
+               loadout: vP,
+               codex: yP,
+               locator: zP
+             }),
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7667` → after: `L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1874) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7667)

```diff
-               for (const bb of ib) bb.onMenuClosed()
+               for (const PP of wP) PP.close()
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7669-L7678` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1876) · [Before (L7669-L7678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7669-L7678)

```diff
-           }), Eb = (0, fb.H)(gb.open), Ob = (0, rb.v)({
-             id: "greenvilleMap",
-             labelKey: "greenvilleGame:map",
-             icon: {
-               kind: "item",
-               name: "Compass"
-             },
-             panel: !0,
-             onClick: gb.open
-           })
+           }), lP = (0, sP.g)(wR)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7680-L7682` → after: `L1878-L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1878-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1878-L1879) · [Before (L7680-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7680-L7682)

```diff
-         onClose: () => {
-           var bb;
-           Ib(), Eb(), Ob(), Pb.dispose(), Gb.dispose(), Tb.dispose(), lb.dropPresses(), Nb.dropPresses(), sb.dropPresses(), Jb.waypoints.dispose(), eb.dispose(), Mb.dropPresses(), ob.dropPresses(), Kb.dispose(), jb.dropPresses(), null === (bb = pb) || void 0 === bb || bb.dispose( … [truncated]
+         onReceivedMessageFromServer: (PP, JP) => {
+           "containmentLoadout" === PP ? vP.Xg(JP) : "containmentLoadoutClose" === PP ? vP.isOpen() && (vP.close(), (0, GP.q)()) : "containmentCodex" === PP ? yP.Xg(JP) : "containmentLocator" === PP && zP.Xg(JP)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7684-L7687` → after: `L1881-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1881-L1882) · [Before (L7684-L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7684-L7687)

```diff
-         onAfterRender: (bb, Lb) => {
-           var Qb;
-           const Yb = Ab.getPositionView(Xb);
-           Jb.frame(Lb, Yb), eb.frame(), Kb.frame(Lb, Yb), Pb.frame(Lb, Yb, Ab.isLocalPlayerInVehicle()), null === (Qb = pb) || void 0 === Qb || Qb.frame(Lb.cameraPosition, Pb.isInSewers())
+         cg: () => {
+           JP || fP.e.get("loadingOverlayVisible") || (JP = !0, PP.sendMessageToServer("containmentEntered", null))
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7689-L7690` → after: `L1884-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1884-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1884-L1888) · [Before (L7689-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7689-L7690)

```diff
-         onReceivedMessageFromServer: (bb, Lb) => {
-           "greenvilleBackpack" === bb ? Tb.JF(Lb) : "greenvilleOreBuyer" === bb ? lb.JF(Lb) : "greenvilleLumberMill" === bb ? Mb.JF(Lb) : "greenvilleDemolition" === bb ? Nb.JF(Lb) : "greenvilleGarage" === bb ? sb.JF(Lb) : "greenvilleFarmBoard" === bb ? ob.JF(Lb) : "greenvilleSmug … [truncated]
+         onClose: () => {
+           var PP, JP;
+           null === (PP = RP) || void 0 === PP || PP(), RP = null, null === (JP = lP) || void 0 === JP || JP(), lP = null;
+           for (const RP of wP) RP.dispose();
+           jP.dispose()
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7695-L7750` → after: `L1893-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1893-L1894) · [Before (L7695-L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7695-L7750)

```diff
-   43295: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Vb
-     });
-     var Yb = Qb(111);
-     class Vb {
-       constructor(bb, Lb) {
-         this.api = bb, this.style = Lb, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Yb.isMobile)() ? Lb.touch : Lb.d … [truncated]
-         const {
-           half: Qb,
-           low: Vb,
-           high: Hb
-         } = Lb.box;
-         this.boxHalfExtents = [Qb, (Hb - Vb) / 2, Qb]
-       }
-       onAfterRender(bb) {
- ... (40 more removed lines; see GitHub link above)
+   43472: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7752-L7758` → after: `L1896-L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1896-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1896-L1897) · [Before (L7752-L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7752-L7758)

```diff
-   43263: (bb, Lb, Qb) => {
-     function Yb(bb) {
-       return document.querySelector(`.HotBar [data-inven-idx="${bb}"]`)
-     }
-     Qb.d(Lb, {
-       b: () => Yb
-     })
+   43474: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7760-L7851` → after: `L1899-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1899-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1899-L1900) · [Before (L7760-L7851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7760-L7851)

```diff
-   43303: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Fb,
-       f: () => fb
-     });
-     var Yb = Qb(3524),
-       Vb = Qb(42176);
- 
-     function Hb(bb, Lb, Qb, Yb) {
-       let [Vb, Hb, Sb] = bb;
-       return [{
-         timeFraction: 0,
-         minColor: [Vb, Hb, Sb, 0]
-       }, {
-         timeFraction: Qb,
-         minColor: [Vb, Hb, Sb, Lb]
- ... (76 more removed lines; see GitHub link above)
+   43478: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7853-L7892` → after: `L1902-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1902-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/247.js#L1902-L1957) · [Before (L7853-L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/247.js#L7853-L7892)

```diff
-   43274: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => rb,
-       f: () => Sb
-     });
-     var Yb = Qb(11506);
-     const Vb = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       Hb = [150, 150, 150],
-       Sb = -2147483648;
-     class rb {
-       constructor(bb) {
-         this.averages = bb, this.byId = new Map
-       }
- ... (24 more removed lines; see GitHub link above)
+   43487: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/brood-father.e48391955a574c1155fa.webp"
+   },
+   43489: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
+   },
+   43494: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
+   },
+   43498: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
+   },
+   43502: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
+   },
+   43509: (PP, JP, RP) => {
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/248.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/248.js` (92 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016)

#### 1. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [248, 272];
+ export const ids = [248];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L4)

```diff
-   39177: (bb, Lb, Qb) => {
+   37164: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7-L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L7)

```diff
-       h: () => fb
+       h: () => SP,
+       k: () => sP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L9-L27` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L10-L13) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L9-L27)

```diff
-     var Yb = Qb(39165),
-       Vb = Qb(39157);
-     const Hb = 16,
-       Sb = 40;
-     let rb = null;
- 
-     function fb(bb) {
-       const Lb = Ab({
-         canvas: bb,
-         x: 0,
-         width: bb.width
-       }, Sb);
-       if (null === Lb || !(0, Yb.c)(Lb.pixels)) return null;
-       const Qb = new Uint8Array(Lb.cols * Lb.rows);
-       for (let Yb = 0; Yb < Qb.length; Yb++) Qb[Yb] = 0 !== Lb.pixels[4 * Yb + 3] ? 1 : 0;
-       return {
- ... (3 more removed lines; see GitHub link above)
+     var AP = RP(71);
+     const fP = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L29` → after: `L15-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L15-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L15-L45) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L29)

```diff
-     }
+       getInFlight(PP) {
+         var JP;
+         return null !== (JP = this.inFlight.get(PP)) && void 0 !== JP ? JP : 0
+       }
+       setInFlight(PP, JP) {
+         this.getInFlight(PP) !== JP && (this.inFlight.set(PP, JP), this.notify())
+       }
+       subscribe(PP) {
+         return this.listeners.add(PP), () => {
+           this.listeners.delete(PP)
+         }
+       }
+       getLanding(PP) {
+         var JP, RP;
+         return null !== (JP = null === (RP = this.landings.get(PP)) || void 0 === RP ? void 0 : RP.at(-1)) && void 0 !== JP ? JP : null
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L31-L33` → after: `L47-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L47-L54) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L31-L33)

```diff
-     function mb(bb) {
-       const Lb = Ab((0, Vb.d)(bb), Hb);
-       return null !== Lb && (0, Yb.c)(Lb.pixels)
+     function sP(PP, JP) {
+       const [RP, sP] = (0, AP.useState)((() => fP.getInFlight(PP)));
+       return (0, AP.useLayoutEffect)((() => {
+         const JP = () => {
+           sP(fP.getInFlight(PP))
+         };
+         return JP(), fP.subscribe(JP)
+       }), [PP]), Math.max(0, JP - RP)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L37-L53` → after: `L58-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L58-L61) · [Before (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L37-L53)

```diff
-       let {
-         canvas: Qb,
-         x: Yb,
-         width: Vb
-       } = bb;
-       if (0 === Vb || 0 === Qb.height) return null;
-       if (rb ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === rb) return null;
-       const Hb = rb.canvas;
-       Hb.height = Math.min(Qb.height, Lb), Hb.width = Math.max(1, Math.round(Vb * Hb.height / Qb.height));
-       const Sb = rb;
-       return Sb.imageSmoothingQuality = "high", Sb.drawImage(Qb, Yb, 0, Vb, Qb.height, 0, 0, Hb.width, Hb.height), {
-         cols: Hb.width,
-         rows: Hb.height,
-         pixels: Sb.getImageData(0, 0, Hb.width, Hb.height).data
- ... (1 more removed lines; see GitHub link above)
+       let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       (0, AP.useLayoutEffect)((() => {
+         if (RP) return fP.addLanding(PP, JP.current)
+       }), [PP, JP, RP])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L56` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L64) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L56)

```diff
-   39181: (bb, Lb, Qb) => {
+   43649: (PP, JP, RP) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L58-L59` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L66) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L58-L59)

```diff
-       e: () => Hb,
-       f: () => rb
+       d: () => fP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L61-L67` → after: `L68-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L68-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L68-L86) · [Before (L61-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L61-L67)

```diff
-     var Yb = Qb(773),
-       Vb = Qb(4084);
-     const Hb = 30,
-       Sb = 1e4;
- 
-     function rb(bb, Lb, Qb) {
-       for (const Sb of Yb.x) {
+     var AP = RP(43656);
+     async function fP() {
+       const {
+         averageColors: PP
+       } = await RP.e(263).then((() => RP(37343)));
+       return new AP.e(PP)
+     }
+   },
+   43627: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => lP
+     });
+     var AP = RP(40554),
+       fP = RP(1442),
+       sP = RP(1486),
+       SP = RP(42437),
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L69` → after: `L88-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L88-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L88-L182) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L69)

```diff
-         bb.setCosmetic(Sb, null !== (Hb = Lb.cosmetics[Sb]) && void 0 !== Hb ? Hb : (0, Vb.d)(Sb))
+         this.classes = PP, this.distanceKey = JP, this.markers = new Map, this.refs = new Map, this.viewport = {
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.render = null, this.Yy = !1, this.ZH = () => {
+           this.viewport = {
+             width: window.innerWidth,
+             height: window.innerHeight
+           }
+         }, window.addEventListener("resize", this.ZH), null === (RP = window.visualViewport) || void 0 === RP || RP.addEventListener("resize", this.ZH)
+       }
+       bindMarker(PP) {
+         const JP = this.refs.get(PP);
+         if (JP) return JP;
+         const RP = JP => {
+           var AP;
+           null === (AP = this.markers.get(PP)) || void 0 === AP || AP.stopObserving(), this.markers.delete(PP), JP && !this.Yy ? (this.markers.set(PP, this.mount(JP)), this.refs.set(PP, RP)) : this.refs.delete(PP)
+ ... (79 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L82` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L186) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L82)

```diff
-   39186: (bb, Lb, Qb) => {
+   43637: (PP, JP, RP) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L84` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L188) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L84)

```diff
-       rasterNametag: () => Sb
+       default: () => ES
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L86-L111` → after: `L190-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L190-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L190-L286) · [Before (L86-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L86-L111)

```diff
-     var Yb = Qb(39189),
-       Vb = Qb(39195),
-       Hb = Qb(39291);
-     async function Sb(bb) {
-       var Lb;
-       await Hb.n.load();
-       const Qb = {
-           name: bb.name,
-           info: null,
-           colour: null !== (Lb = bb.nameColour) && void 0 !== Lb ? Lb : "default",
-           ranks: bb.ranks,
-           effects: [],
-           health: null,
-           CS: null,
-           hideNameSeed: null,
-           player: !bb.isYou && void 0 === bb.relation
- ... (10 more removed lines; see GitHub link above)
+     const AP = ["market", "demolition", "mining", "woodcutting", "farming"];
+     var fP = RP(71),
+       sP = RP(23),
+       SP = RP(42657),
+       GP = RP(3904),
+       lP = RP(3902),
+       wP = RP(43627),
+       IP = RP(4500);
+     const gP = "greenvilleBackpackView";
+     class jP {
+       constructor(PP, JP) {
+         this.lg = PP, this.onCentredBurst = JP, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
+       }
+       getView() {
+         return this.view
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L114-L138` → after: `L289-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L289-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L289-L349) · [Before (L114-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L114-L138)

```diff
-   },
-   39157: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => zb,
-       g: () => Pb,
-       i: () => Jb,
-       j: () => gb
-     });
-     var Yb = Qb(39147),
-       Vb = Qb(5524),
-       Hb = Qb(39165),
-       Sb = Qb(5536);
-     const rb = new(Qb(39168).e)(new URL(Qb.p + Qb.u(43), Qb.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
- ... (9 more removed lines; see GitHub link above)
+     var vP = RP(1337),
+       yP = RP.n(vP),
+       zP = RP(40473),
+       pP = RP(2537),
+       xP = RP(4739),
+       LP = RP(1781);
+     const HP = RP.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
+     const ZP = RP.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
+     var nP = RP(1536);
+     const DP = {
+         rucksack: {
+           className: "Rucksack",
+           back: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAF1CAYAAADftMc3AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42u3dCZgsV1k38Pk+c++dXqd79n1funt6uqd79qVn37e75M7dl5CEkIQsJCRAEiAJBAUUWURRfCAIRlBABP2QRUBQZBFBPhBBBZVFg5oQboCEkHuP76nu6qmuPrVX9VTVOfU8/yeQyZ1770z95j116pz3lJXt4 … [truncated]
+           front: null
+         },
+         basket: {
+ ... (45 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L141` → after: `L352-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L352-L362) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L141)

```diff
-       return !Xb && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, mb.isWebKit)()
+       for (const {
+           back: PP,
+           front: JP
+         }
+         of Object.values(DP))
+         for (const RP of null === JP ? [PP] : [PP, JP]) {
+           const PP = new Image;
+           PP.src = RP, PP.decode().catch((PP => {
+             console.error("[greenville] bag art failed to load", RP, PP)
+           }))
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L145-L150` → after: `L366-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L366-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L366-L387) · [Before (L145-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L145-L150)

```diff
-       var Lb;
-       Xb || console.warn(`[loading-character] pictures are taken on the page, as their worker ${bb}`), Xb = !0, null === (Lb = wb) || void 0 === Lb || Lb.then((bb => {
-         bb.terminate()
-       }), (() => {})), wb = null;
-       for (const Qb of Tb.values()) Qb("failed");
-       Tb.clear()
+       let {
+         contents: JP,
+         capacity: RP
+       } = PP;
+       const AP = [...JP].sort(((PP, JP) => {
+         let [RP] = PP, [AP] = JP;
+         return RP.localeCompare(AP)
+       }));
+       let fP = 0;
+       return (0, nP.jsx)("div", {
+         className: "GreenvilleBackpackWindow",
+         children: AP.map((PP => {
+           let [JP, AP] = PP;
+           const sP = Math.min(1 - fP, AP / RP),
+             SP = (0, nP.jsx)(WP, {
+               item: JP,
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L153-L171` → after: `L390-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L390-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L390-L408) · [Before (L153-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L153-L171)

```diff
-     function lb() {
-       return wb ??= (async () => {
-         const bb = await async function() {
-           return await rb.ready(), rb.start()
-         }(), Lb = new Promise(((Lb, Qb) => {
-           bb.onmessage = Qb => {
-             var Yb;
-             let {
-               data: Vb
-             } = Qb;
-             "started" !== Vb.type ? "failed" !== Vb.type ? (null === (Yb = Tb.get(Vb.id)) || void 0 === Yb || Yb(Vb.url), Tb.delete(Vb.id)) : ab(`failed a picture (${Vb.message})`) : Lb(bb)
-           }, bb.onerror = bb => {
-             bb.preventDefault();
-             const Lb = bb.message || "its script did not load or run";
-             ab(`stopped (${Lb})`), Qb(new Error(Lb))
-           }
- ... (3 more removed lines; see GitHub link above)
+     function iP(PP) {
+       let {
+         pile: JP
+       } = PP;
+       return (0, nP.jsx)(nP.Fragment, {
+         children: JP.map(((PP, JP) => {
+           const [RP, AP, fP] = TP[JP];
+           return (0, nP.jsx)("div", {
+             className: "GreenvilleBasketGood",
+             style: {
+               left: `${RP}%`,
+               top: `${AP}%`,
+               rotate: `${fP}deg`
+             },
+             children: (0, nP.jsx)(pP.d, {
+               itemName: PP,
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L173` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L410) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L173)

```diff
-       })(), wb
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L175-L181` → after: `L412-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L412-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L412-L452) · [Before (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L175-L181)

```diff
-     const Nb = 480,
-       sb = {
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
-         worker: "bloxd-figure-picture-worker",
-         keep: "bloxd-figure-picture-keep"
-       };
+     const WP = (0, fP.memo)((function(PP) {
+       let {
+         item: JP,
+         below: RP,
+         share: AP
+       } = PP;
+       return (0, nP.jsx)("div", {
+         className: "GreenvilleBackpackOre",
+         style: {
+           bottom: `calc(var(--rise) * ${RP})`,
+           height: `calc(var(--rise) * ${AP} + var(--slant))`
+         },
+         children: Array.from({
+           length: 18
+         }, ((PP, RP) => (0, nP.jsx)("div", {
+           className: "GreenvilleBackpackOreTile",
+ ... (25 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L184-L189` → after: `L455-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L455-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L455-L464) · [Before (L184-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L184-L189)

```diff
-       try {
-         performance.measure(bb, {
-           start: Lb,
-           end: performance.now()
-         })
-       } catch {}
+       const RP = PP.getBoundingClientRect(),
+         AP = JP.left + JP.width / 2 - (RP.left + RP.width / 2);
+       return PP.animate([{
+         transform: `translate(${AP}px, ${JP.bottom-RP.bottom}px) scale(${JP.width/RP.width})`
+       }, {
+         transform: "none"
+       }], {
+         duration: 480,
+         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L193` → after: `L468-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L468-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L468-L547) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L193)

```diff
-       const Lb = Math.min(bb.width, Math.round(bb.height * Vb.i));
+       let {
+         view: JP,
+         bursting: RP,
+         leaving: AP,
+         bagRef: sP,
+         cornerBag: SP,
+         leftFrom: GP
+       } = PP;
+       const {
+         t: lP
+       } = (0, XP.A)(), {
+         isTouchScreen: wP
+       } = (0, OP.q)(["isTouchScreen"]), gP = (0, fP.useRef)(null), jP = (0, fP.useRef)(RP).current;
+       return (0, fP.useLayoutEffect)((() => {
+         const PP = gP.current,
+           JP = jP || (0, IP.b)() ? null : NP(PP, SP.current.getBoundingClientRect());
+ ... (64 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L195-L197` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L549-L550) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L195-L197)

```diff
-         canvas: bb,
-         x: Math.round((bb.width - Lb) / 2),
-         width: Lb
+         x: Math.min(Math.max(JP, 32), window.innerWidth - 32),
+         y: Math.min(Math.max(RP, 32), window.innerHeight - 32)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L201-L254` → after: `L554-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L554-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L554-L574) · [Before (L201-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L201-L254)

```diff
-     function Pb(bb, Lb, Qb, Vb) {
-       return new Promise((Hb => {
-         let rb = !1;
-         const Ab = Vb => {
-           (0, Yb.b)((() => {
-             if (!Lb() || !bb.isConnected) return void Hb();
-             const Yb = zb(bb),
-               wb = gb(Yb);
-             if (null === wb) return void Hb();
-             if ("SF" === Qb.wanted(wb.height)) return Qb.SF(), void Hb();
-             const Nb = (0, Sb.k)(),
-               Pb = () => {
-                 Vb > 1 && Lb() ? Ab(Vb - 1) : Hb()
-               },
-               eb = bb => {
-                 const Lb = performance.now();
- ... (38 more removed lines; see GitHub link above)
+     function KP(PP) {
+       let {
+         unload: JP,
+         from: RP
+       } = PP;
+       const AP = (0, xP.d)(),
+         [sP, SP] = (0, fP.useState)([]),
+         [GP, lP] = (0, fP.useState)([]),
+         wP = (0, fP.useRef)(null),
+         gP = (0, fP.useRef)(null === JP || void 0 === JP ? void 0 : JP.token);
+       (0, fP.useLayoutEffect)((() => {
+         if (null !== JP && JP.token !== gP.current && (gP.current = JP.token, !AP && !(0, IP.b)())) {
+           const PP = function(PP, JP) {
+             const RP = Math.max(1, Math.min(4, Math.floor(14 / PP.items.length))),
+               AP = [];
+             for (const [sP, SP] of PP.items) {
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L256-L262` → after: `L576-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L576-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L576-L597) · [Before (L256-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L256-L262)

```diff
-             xb(sb.snapshot, Kb);
-             (async () => {
-               let bb;
-               try {
-                 bb = await pb
-               } catch {
-                 return rb = !0, void Pb()
+             const fP = {
+               x: JP.left + JP.width / 2,
+               y: JP.top + .55 * JP.height
+             };
+             return AP.map(((PP, RP) => {
+               let {
+                 item: sP,
+                 gain: SP
+               } = PP;
+               const GP = (240 * (RP + .5) / AP.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
+                 lP = JP.height * (.6 + .35 * Math.random());
+               return {
+                 id: eP++,
+                 item: sP,
+                 order: RP,
+                 from: fP,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L264-L287` → after: `L599-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L599-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L599-L621) · [Before (L264-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L264-L287)

```diff
-               const Lb = await async function(bb, Lb, Qb, Yb) {
-                 let Vb = null;
-                 if (!Xb) try {
-                   Vb = await lb()
-                 } catch (Ab) {
-                   ab(`did not start (${String(Ab)})`)
-                 }
-                 if (null === Vb || Xb) return bb.close(), "failed";
-                 const Hb = ++Gb,
-                   Sb = new Promise((bb => {
-                     Tb.set(Hb, bb)
-                   })),
-                   rb = {
-                     type: "picture",
-                     id: Hb,
-                     bitmap: bb,
- ... (8 more removed lines; see GitHub link above)
+             }))
+           }(JP, RP.current.getBoundingClientRect());
+           SP((JP => [...JP, ...PP]))
+         }
+       }), [JP]), (0, fP.useEffect)((() => () => {
+         var PP;
+         null === (PP = wP.current) || void 0 === PP || PP.cancel()
+       }), []);
+       const jP = (0, fP.useCallback)(((PP, JP) => {
+           var RP;
+           null !== JP && void 0 !== JP && JP.slot && (null === (RP = wP.current) || void 0 === RP || RP.cancel(), wP.current = JP.element.animate(qP, {
+             duration: 200,
+             easing: "ease-out"
+           }));
+           if (null !== JP && null !== PP.gain) {
+             const RP = JP.element.getBoundingClientRect(),
+ ... (7 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L289-L297` → after: `L623-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L623-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L623-L660) · [Before (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L289-L297)

```diff
-                 const mb = `did not answer in ${Fb/1e3} s`;
-                 return (0, fb.m)(Sb, Fb, mb).catch((() => (ab(mb), "failed")))
-               }(bb.bitmap, bb.crop, wb.width, wb.height).catch((() => "failed"));
-               xb(sb.worker, Kb), null !== Lb && "failed" !== Lb ? (eb(Lb), Hb()) : Pb()
-             })()
-           }))
-         };
-         Ab(Vb)
-       }))
+               };
+             lP((PP => [...PP, AP]))
+           }
+           SP((JP => JP.filter((JP => JP.id !== PP.id))))
+         }), []),
+         vP = (0, fP.useCallback)((PP => {
+           lP((JP => JP.filter((JP => JP.id !== PP))))
+         }), []);
+       return (0, mP.createPortal)((0, nP.jsxs)(nP.Fragment, {
+         children: [sP.map((PP => (0, nP.jsx)(QP, {
+           flight: PP,
+           onLanded: jP
+         }, PP.id))), GP.map((PP => (0, nP.jsxs)("div", {
+           className: "GreenvilleBackpackGain SmallTextBold",
+           style: {
+             left: PP.at.x,
+ ... (22 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L302-L303` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L665-L666) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L302-L303)

```diff
-         canvas: Lb,
-         width: Qb
+         flight: JP,
+         onLanded: RP
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L305-L310` → after: `L668-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L668-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L668-L739) · [Before (L305-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L305-L310)

```diff
-       if (0 === Qb || 0 === Lb.height) return null;
-       const Yb = Math.min(1, Nb / Lb.height);
-       return {
-         width: Math.max(1, Math.round(Qb * Yb)),
-         height: Math.max(1, Math.round(Lb.height * Yb))
-       }
+       const AP = (0, fP.useRef)(null);
+       return (0, fP.useEffect)((() => {
+         const {
+           from: PP,
+           burstTo: fP,
+           spinDeg: sP,
+           order: SP
+         } = JP, GP = AP.current, lP = GP.animate([{
+           transform: BP(PP, .4, 0),
+           opacity: 0
+         }, {
+           opacity: 1,
+           offset: .2
+         }, {
+           transform: BP(fP, 1.3, sP),
+           opacity: 1
+ ... (56 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L314-L325` → after: `L761-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L761-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L761-L771) · [Before (L314-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L314-L325)

```diff
-       const Lb = gb(bb);
-       if (null === Lb) return null;
-       const {
-         canvas: Qb,
-         x: Yb,
-         width: Vb
-       } = bb, Sb = document.createElement("canvas");
-       Sb.width = Lb.width, Sb.height = Lb.height;
-       const rb = Sb.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return rb ? (rb.drawImage(Qb, Yb, 0, Vb, Qb.height, 0, 0, Sb.width, Sb.height), (0, Hb.c)(rb.getImageData(0, 0, Sb.width, Sb.height).data) ? Sb.toDataURL("image/webp", .85) : null) : null
+       let {
+         controller: JP
+       } = PP;
+       (0, LP.l)(gP, null), (0, fP.useEffect)(aP, []);
+       const RP = JP.getView();
+       return null === RP ? null : (0, nP.jsx)(zP.f, {
+         placement: "bottomLeft",
+         children: (0, nP.jsx)(VP, {
+           view: RP
+         })
+       })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L327-L328` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L773) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L327-L328)

```diff
-   },
-   39165: (bb, Lb, Qb) => {
+ 
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L330-L332` → after: `L775-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L775-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L775-L932) · [Before (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L330-L332)

```diff
-       for (let Lb = 3; Lb < bb.length; Lb += 4)
-         if (0 !== bb[Lb]) return !0;
-       return !1
+       let {
+         view: JP
+       } = PP;
+       const RP = (0, xP.d)(),
+         [AP, sP] = (0, fP.useState)([]),
+         SP = (0, fP.useRef)(null),
+         GP = (0, fP.useRef)(null),
+         lP = (0, fP.useRef)(null),
+         wP = (0, fP.useRef)(null),
+         gP = (0, fP.useRef)([]),
+         jP = (0, fP.useRef)({
+           arrival: JP.arrival,
+           showToken: JP.showToken
+         }),
+         {
+           arrival: vP,
+ ... (142 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L334-L358` → after: `L934-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L934-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L934-L983) · [Before (L334-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L334-L358)

```diff
-     Qb.d(Lb, {
-       c: () => Yb
-     })
-   },
-   36893: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Hb
-     });
-     const Yb = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       Vb = {
-         ...Yb,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function EP(PP) {
+       let {
+         shards: JP,
+         shardsPerItem: RP
+       } = PP;
+       return (0, nP.jsx)("div", {
+         className: "GreenvilleBackpackShards",
+         children: Array.from({
+           length: RP
+         }, ((PP, RP) => (0, nP.jsx)("span", {
+           className: yP()("GreenvilleBackpackShard", {
+             Filled: RP < JP
+           })
+         }, RP)))
+       })
+ ... (34 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L360-L368` → after: `L985-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L985-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L985-L1020) · [Before (L360-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L360-L368)

```diff
-       }
-   },
-   36889: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Hb,
-       f: () => mb
-     });
-     var Yb = Qb(1933),
-       Vb = Qb(36893);
+       }), [JP, RP]), (0, nP.jsx)("div", {
+         ref: AP,
+         className: "GreenvilleBackpackFalling",
+         children: (0, nP.jsx)(pP.d, {
+           itemName: JP.item,
+           amount: 0
+         })
+       })
+     }
+     var PJ = RP(37178),
+       JJ = RP(3867),
+       RJ = RP(37164);
+     const AJ = "gold",
+       fJ = "Gold Coin";
+ 
+     function sJ() {
+ ... (20 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L372-L375` → after: `L1024-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1024-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1024-L1031) · [Before (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L372-L375)

```diff
-       return {
-         ...Vb.c.store,
-         yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
-       }
+       let {
+         sounds: RP
+       } = PP;
+       const AP = null === (JP = (0, JJ.j)("currencyAmounts")) || void 0 === JP ? void 0 : JP[AJ];
+       return !AP || AP.hidden ? null : (0, nP.jsx)(IJ, {
+         gold: AP.amount,
+         sounds: RP
+       })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L378-L381` → after: `L1034-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1034-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1034-L1122) · [Before (L378-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L378-L381)

```diff
-     function Sb(bb, Lb) {
-       bb instanceof Promise ? bb.then(Lb).catch((bb => {
-         console.error("Couldn't open the preview", bb)
-       })) : Lb(bb)
+     function IJ(PP) {
+       let {
+         gold: JP,
+         sounds: RP
+       } = PP;
+       const AP = (0, xP.d)(),
+         [sP, SP] = (0, fP.useState)([]),
+         GP = (0, fP.useRef)(null),
+         lP = (0, fP.useRef)(null),
+         wP = (0, fP.useRef)(null),
+         gP = (0, fP.useRef)(null),
+         jP = (0, fP.useRef)(JP);
+       (0, fP.useLayoutEffect)((() => {
+         const PP = JP - jP.current;
+         if (jP.current = JP, !(PP <= 0) && (RP.onGain(), !AP && !(0, IP.b)())) {
+           const JP = function(PP) {
+ ... (73 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L385-L387` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1204-L1206) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L385-L387)

```diff
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Sb(bb, (bb => {
-           this.closed ? bb.close() : (this.opened = bb, null !== this.size && bb.resize(this.size.width, this.size.height), null !== this.view && bb.show(this.view))
-         }))
+         this.onTimedOut = PP, this.timer = null, this.onTimeout = () => {
+           this.timer = null, this.onTimedOut()
+         }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L389-L391` → after: `L1208-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1208-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1208-L1210) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L389-L391)

```diff
-       show(bb) {
-         var Lb;
-         this.view = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.show(bb)
+       start() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jJ.b;
+         this.timer ??= setTimeout(this.onTimeout, PP)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L393-L398` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1212-L1213) · [Before (L393-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L393-L398)

```diff
-       resize(bb, Lb) {
-         var Qb;
-         this.size = {
-           width: bb,
-           height: Lb
-         }, null === (Qb = this.opened) || void 0 === Qb || Qb.resize(bb, Lb)
+       restart() {
+         this.stop(), this.start()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L400-L402` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1215-L1216) · [Before (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L400-L402)

```diff
-       close() {
-         var bb;
-         this.closed = !0, null === (bb = this.opened) || void 0 === bb || bb.close(), this.opened = null
+       stop() {
+         null !== this.timer && (clearTimeout(this.timer), this.timer = null)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L406-L413` → after: `L1220-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1220-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1220-L1232) · [Before (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L406-L413)

```diff
-       constructor(bb) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(bb).then((bb => bb.ready)), Sb(bb, (bb => {
-           if (this.closed) bb.close();
-           else {
-             this.opened = bb, null !== this.size && bb.resize(...this.size);
-             for (const [Lb, Qb] of this.cosmetics) bb.setCosmetic(Lb, Qb);
-             null !== this.armour && bb.setArmour(this.armour), this.still && bb.setStill(!0), this.parked && bb.setParked(!0)
-           }
+       constructor(PP, JP) {
+         this.send = PP, this.onAnswersTimedOut = JP, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           const PP = performance.now();
+           for (; this.unanswered.length > 0 && PP - this.unanswered[0].sentAtMs >= jJ.b;) this.unanswered.shift();
+           this.waitForOldest(), this.onAnswersTimedOut()
+         }, this.answerTimer = new vJ(this.onAnswerTimeout)
+       }
+       getPending() {
+         return this.unanswered.map((PP => {
+           let {
+             request: JP
+           } = PP;
+           return JP
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L416-L417` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1235-L1236) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L416-L417)

```diff
-       get dev() {
-         return this.opened.dev
+       ig() {
+         return 0 === this.unanswered.length
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L419-L421` → after: `L1238-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1238-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1238-L1244) · [Before (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L419-L421)

```diff
-       isReady() {
-         var bb, Lb;
-         return null !== (bb = null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.isReady()) && void 0 !== bb && bb
+       push(PP) {
+         const JP = this.nextId++;
+         this.unanswered.push({
+           request: PP,
+           id: JP,
+           sentAtMs: performance.now()
+         }), this.answerTimer.start(), this.send(PP, JP)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L423-L425` → after: `L1246-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1246-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1246-L1252) · [Before (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L423-L425)

```diff
-       setCosmetic(bb, Lb) {
-         var Qb;
-         this.cosmetics.set(bb, Lb), null === (Qb = this.opened) || void 0 === Qb || Qb.setCosmetic(bb, Lb)
+       takeAnswer(PP) {
+         const JP = this.unanswered.findIndex((JP => JP.id === PP));
+         if (-1 === JP) return null;
+         const {
+           request: RP
+         } = this.unanswered[JP];
+         return this.unanswered.splice(0, JP + 1), this.waitForOldest(), RP
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L427-L429` → after: `L1254-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1254-L1255) · [Before (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L427-L429)

```diff
-       setNametag(bb) {
-         var Lb;
-         null === (Lb = this.opened) || void 0 === Lb || Lb.setNametag(bb)
+       clear() {
+         this.unanswered = [], this.answerTimer.stop()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L431-L433` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1257-L1258) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L431-L433)

```diff
-       playEmote(bb) {
-         var Lb;
-         null === (Lb = this.opened) || void 0 === Lb || Lb.playEmote(bb)
+       waitForOldest() {
+         this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + jJ.b - performance.now()))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L435-L437` → after: `L1260-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1260-L1265) · [Before (L435-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L435-L437)

```diff
-       setArmour(bb) {
-         var Lb;
-         this.armour = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setArmour(bb)
+     }
+     class zJ {
+       constructor(PP, JP, RP) {
+         this.confirmed = PP, this.send = JP, this.onAnswersTimedOut = RP, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           this.sendHeld() || this.onAnswersTimedOut()
+         }, this.answerTimer = new vJ(this.onAnswerTimeout)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L439-L441` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1267-L1268) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L439-L441)

```diff
-       setParked(bb) {
-         var Lb;
-         this.parked = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setParked(bb)
+       confirm(PP) {
+         this.confirmed = PP
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L443-L445` → after: `L1270-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1270-L1272) · [Before (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L443-L445)

```diff
-       setStill(bb) {
-         var Lb;
-         this.still = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setStill(bb)
+       getLastPending() {
+         var PP, JP;
+         return null !== (PP = this.held) && void 0 !== PP ? PP : null === (JP = this.sent) || void 0 === JP ? void 0 : JP.pv
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L447` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1274) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L447)

```diff
-       setOrbit(bb) {
+       getLatest() {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L449` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1276) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L449)

```diff
-         null === (Lb = this.opened) || void 0 === Lb || Lb.setOrbit(bb)
+         return null !== (PP = this.getLastPending()) && void 0 !== PP ? PP : this.confirmed
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L451-L453` → after: `L1278-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1278-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1278-L1282) · [Before (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L451-L453)

```diff
-       resetCamera() {
-         var bb;
-         null === (bb = this.opened) || void 0 === bb || bb.resetCamera()
+       ig() {
+         return void 0 === this.sent
+       }
+       push(PP) {
+         void 0 === this.sent ? this.sendPick(PP) : this.held = PP
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L455` → after: `L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1284) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L455)

```diff
-       async untilDrawn(bb) {
+       takeAnswer(PP, JP) {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L457` → after: `L1286-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1286-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1286-L1308) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L457)

```diff
-         await this.ready, await (null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.untilDrawn(bb))
+         this.confirmed = JP, PP === (null === (RP = this.sent) || void 0 === RP ? void 0 : RP.id) && (this.answerTimer.stop(), this.sendHeld())
+       }
+       clear() {
+         this.sent = void 0, this.held = void 0, this.answerTimer.stop()
+       }
+       sendPick(PP) {
+         this.sent = {
+           pv: PP,
+           id: this.nextId++
+         }, this.answerTimer.restart(), this.send(PP, this.sent.id)
+       }
+       sendHeld() {
+         const PP = this.held;
+         return this.sent = void 0, this.held = void 0, void 0 !== PP && PP !== this.confirmed && (this.sendPick(PP), !0)
+       }
+     }
+ ... (7 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L459-L461` → after: `L1310-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1310-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1310-L1314) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L459-L461)

```diff
-       resize() {
-         for (var bb, Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
-         this.size = Qb, null === (bb = this.opened) || void 0 === bb || bb.resize(...Qb)
+       getView() {
+         return this.view
+       }
+       show(PP) {
+         this.set(PP), this.menu.open(this)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L465` → after: `L1900-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L1900-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L1900-L2171) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L465)

```diff
-         this.closed = !0, null === (bb = this.opened) || void 0 === bb || bb.close(), this.opened = null
+         const AP = PP.orders[JP];
+         return {
+           ...PP,
+           tracked: null !== (RP = PP.tracked) && void 0 !== RP ? RP : JP,
+           orders: PP.orders.map((PP => PP === AP ? {
+             ...PP,
+             VG: !0
+           } : PP)),
+           sellLines: PP.sellLines.map((PP => {
+             const [JP, RP, fP] = PP, sP = AP.items.find((PP => {
+               let [RP] = PP;
+               return RP === JP
+             }));
+             return void 0 === sP ? PP : [JP, Math.max(0, RP - sP[1]), fP]
+           }))
+         }
+ ... (256 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L468-L470` → after: `L2174-L6681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L2174-L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L2174-L6681) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L468-L470)

```diff
-     const mb = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+     const sR = {
+       New: "lumberBoardStateNew",
+       Accepted: "lumberBoardStateAccepted",
+       Tracking: "lumberBoardTracking",
+       Ready: "lumberBoardStateReady"
+     };
+ 
+     function SR(PP, JP) {
+       return PP.VG ? PP.ready ? "Ready" : PP.slot === JP ? "Tracking" : "Accepted" : "New"
+     }
+ 
+     function GR(PP) {
+       let {
+         state: JP
+       } = PP;
+       const {
+ ... (4492 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L472-L473` → after: `L6683-L6784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6683-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6683-L6784) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L472-L473)

```diff
-       setHost(bb) {
-         this.host = bb
+     }
+ 
+     function gS(PP) {
+       let {
+         home: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, XP.A)();
+       return JP.pvp || JP.parkour || !JP.visitorsAllowed ? (0, nP.jsxs)("div", {
+         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
+         children: [JP.pvp && (0, nP.jsx)("span", {
+           className: "GreenvillePlaceChip Danger",
+           children: RP("greenvilleGame:houseChipPvp")
+         }), JP.parkour && (0, nP.jsx)("span", {
+           className: "GreenvillePlaceChip",
+ ... (86 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L475-L476` → after: `L6786-L6787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6786-L6787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6786-L6787) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L475-L476)

```diff
-       setDefaultHost(bb) {
-         this.makeDefault = bb
+       getView() {
+         return this.view
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L478-L481` → after: `L6789-L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6789-L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6789-L6853) · [Before (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L478-L481)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+       Xg(PP) {
+         switch (PP[0]) {
+           case "tutCard": {
+             const [, JP, RP, AP, fP, sP, SP, GP, lP] = PP;
+             this.setCard({
+               kind: "step",
+               owner: JP,
+               lineKey: RP,
+               byDevice: AP,
+               count: fP,
+               goal: sP,
+               action: SP,
+               target: GP && {
+                 x: GP[0],
+                 y: GP[1],
+                 z: GP[2],
+ ... (49 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L494-L495` → after: `L6856-L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6856-L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6856-L6858) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L494-L495)

```diff
-       client() {
-         return this.current().client
+       getTarget() {
+         const PP = this.view.card;
+         return "step" === (null === PP || void 0 === PP ? void 0 : PP.kind) ? PP.target : null
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L497-L498` → after: `L6860-L6864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6860-L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6860-L6864) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L497-L498)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       getShownHome() {
+         if (!this.view.homeMarker) return null;
+         const PP = this.nav.getHomeGate(),
+           JP = this.getTarget();
+         return null === PP || JP && Math.hypot(JP.x - PP[0], JP.z - PP[1]) < 12 ? null : PP
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L500-L501` → after: `L6866-L6871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6866-L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6866-L6871) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L500-L501)

```diff
-       openCharacter(bb, Lb) {
-         return new fb(this.current().openCharacter(bb, Lb))
+       frame(PP, JP) {
+         if (this.markers.setRender(PP), !this.markers.hasMarkers()) return;
+         const RP = this.getTarget();
+         RP && this.markers.update(vS, RP.x, RP.y + 1, RP.z, JP);
+         const AP = JP && this.getShownHome();
+         AP && this.markers.update(yS, AP[0], 2, AP[1], JP)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L503-L513` → after: `L6873-L6874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6873-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6873-L6874) · [Before (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L503-L513)

```diff
-     }
-   },
-   36881: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Yb.e,
-       e: () => Yb.f
-     });
-     var Yb = Qb(36889);
-     class Vb {
-       constructor(bb) {
-         this.load = bb, this.loaded = null, this.loading = null
+       dispose() {
+         this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L515-L518` → after: `L6876-L6885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6876-L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6876-L6885) · [Before (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L515-L518)

```diff
-       run(bb) {
-         return null !== this.loaded ? bb(this.loaded) : (this.loading ??= this.load().then((bb => (this.loaded = bb, bb)), (bb => {
-           throw this.loading = null, bb
-         })), this.loading.then(bb))
+       setCard(PP) {
+         xS(PP) !== xS(this.view.card) && this.forgetPresses(), this.set({
+           ...this.view,
+           card: PP
+         });
+         const JP = this.getTarget();
+         this.nav.setGoal(JP && {
+           x: JP.x,
+           z: JP.z
+         })
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L520-L523` → after: `L6887-L6888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6887-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6887-L6888) · [Before (L520-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L520-L523)

```diff
-     }
-     class Hb {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Q … [truncated]
+       set(PP) {
+         this.view = PP, this.lg(PP)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L525-L526` → after: `L6890-L6894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6890-L6894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6890-L6894) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L525-L526)

```diff
-       openMob(bb) {
-         return this.mobScene.run((Lb => Lb.openMobPreview(bb)))
+       press(PP) {
+         const JP = JSON.stringify(PP);
+         this.pressed.has(JP) || (this.pressed.set(JP, setTimeout((() => {
+           this.pressed.delete(JP)
+         }), 3e3)), this.send(PP))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L528-L529` → after: `L6896-L6898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6896-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6896-L6898) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L528-L529)

```diff
-       openPet(bb) {
-         return this.mobScene.run((Lb => Lb.openPetPreview(bb)))
+       forgetPresses() {
+         for (const PP of this.pressed.values()) clearTimeout(PP);
+         this.pressed.clear()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L531-L532` → after: `L6900-L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6900-L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6900-L6901) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L531-L532)

```diff
-       openMobLineup(bb) {
-         return this.mobScene.run((Lb => Lb.openMobLineupPreview(bb)))
+       dropPickerPresses() {
+         this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L534-L535` → after: `L6903-L6905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6903-L6905) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L534-L535)

```diff
-       openCharacter(bb, Lb) {
-         return this.characterScene.run((Qb => Qb.openCharacterPreview(bb, Lb)))
+       getLatestHouse() {
+         var PP;
+         return null !== (PP = this.tries.getPending().at(-1)) && void 0 !== PP ? PP : this.confirmedHouse
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L538-L559` → after: `L6908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6908) · [Before (L538-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L538-L559)

```diff
-     Yb.f.setDefaultHost((() => new Hb))
-   },
-   39147: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => ab,
-       d: () => Fb,
-       e: () => Tb,
-       h: () => Xb,
-       j: () => wb,
-       n: () => lb,
-       p: () => kb,
-       q: () => ib,
-       s: () => Gb
-     });
-     const Yb = 30,
-       Vb = 4;
- ... (6 more removed lines; see GitHub link above)
+     const HS = "GreenvilleHousePickerTitle";
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L561-L566` → after: `L6910-L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6910-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6910-L6934) · [Before (L561-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L561-L566)

```diff
-     function Fb() {
-       0 === Hb && (rb = !1, fb = !1), Hb++;
-       let bb = !1;
-       return () => {
-         bb || (bb = !0, Hb--)
-       }
+     function ZS() {}
+ 
+     function nS(PP) {
+       let {
+         controller: JP
+       } = PP;
+       (0, LP.l)(jS, null);
+       const RP = JP.getView().picker;
+       return (0, nP.jsx)(aJ.e, {
+         show: null !== RP,
+         forcePointerUnlock: null !== RP,
+         close: ZS,
+         globallyUniqueKey: "greenvilleHousePicker",
+         escDoesExit: !1,
+         closeOnPressBackground: !1,
+         padBackCloses: !1,
+ ... (9 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L569-L578` → after: `L6937-L7014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6937-L7014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L6937-L7014) · [Before (L569-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L569-L578)

```diff
-     function wb() {
-       let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yb;
-       Hb + Sb.length === 0 && (rb = !1);
-       const Lb = {
-         fps: bb
-       };
-       return Sb.push(Lb), () => {
-         const bb = Sb.indexOf(Lb);
-         bb >= 0 && Sb.splice(bb, 1)
-       }
+     function DS(PP) {
+       let {
+         picker: JP,
+         controller: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, XP.A)();
+       return (0, nP.jsxs)("section", {
+         className: "GreenvilleHousePicker",
+         role: "dialog",
+         "aria-modal": "true",
+         "aria-labelledby": HS,
+         children: [(0, nP.jsx)("h2", {
+           id: HS,
+           className: "GreenvilleHousePickerTitle",
+ ... (62 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L582` → after: `L7018-L7025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7018-L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7018-L7025) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L582)

```diff
-       bb && (fb = !0)
+       let {
+         keyCode: JP
+       } = PP;
+       return (0, nP.jsx)(rP.b, {
+         className: "GreenvilleTutorialCardKey",
+         keyCode: JP,
+         padHidesKey: !0
+       })
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L586` → after: `L7037-L7041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7037-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7037-L7041) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L586)

```diff
-       return fb
+       const [PP, JP] = (0, fP.useState)(null);
+       return (0, fP.useLayoutEffect)((() => PP ? OS.claim(PP) : void 0), [PP]), (0, nP.jsx)("div", {
+         ref: JP,
+         className: "GreenvilleTutorialCardSlot"
+       })
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L590` → after: `L7045-L7073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7045-L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7045-L7073) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L590)

```diff
-       rb = bb
+       let {
+         controller: JP
+       } = PP;
+       (0, LP.l)(jS, null);
+       const RP = (0, yA.n)(vA.m),
+         AP = (0, zP.n)("topCentre"),
+         sP = (0, zA.c)(OS),
+         SP = RP ? sP : AP,
+         [GP] = (0, fP.useState)((() => {
+           const PP = document.createElement("div");
+           return PP.style.display = "contents", PP
+         }));
+       (0, fP.useLayoutEffect)((() => {
+         if (SP) return SP.append(GP), () => {
+           GP.remove()
+         }
+ ... (13 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L593-L594` → after: `L7076-L7129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7076-L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7076-L7129) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L593-L594)

```diff
-     function kb() {
-       return Hb > 0
+     function oS(PP) {
+       let {
+         card: JP,
+         controller: RP,
+         wide: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, XP.A)(), {
+         isTouchScreen: sP
+       } = (0, OP.q)(["isTouchScreen"]), SP = fP(`greenvilleGame:${JP.lineKey}${JP.byDevice&&sP?"Touch":""}`, {
+         count: (0, PJ.c)(JP.count),
+         goal: (0, PJ.c)(JP.goal),
+         target: JP.target && fP(JP.target.labelKey)
+       }), GP = JP.goal > 0, lP = JP.skippable ? () => {
+         RP.skip(JP.owner)
+ ... (38 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L598` → after: `L7133-L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7133-L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7133-L7180) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L598)

```diff
-       return !(Hb + Sb.length > 0 && (rb || bb - mb < 1e3 / Math.min(Hb > 0 ? Yb : 1 / 0, ...Sb.map((bb => bb.fps))) - Vb)) && (mb = bb, !0)
+       let {
+         card: JP,
+         controller: RP,
+         wide: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, XP.A)(), sP = () => {
+         RP.skip("guide")
+       }, SP = FS(), GP = iS(RP, xS(JP), null, sP, SP.compact);
+       return (0, nP.jsx)(kS, {
+         wide: AP,
+         fold: SP,
+         jobs: !0,
+         heading: (0, nP.jsx)("span", {
+           className: "GreenvilleTutorialCardLine",
+ ... (32 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L602-L604` → after: `L7184-L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7184-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7184-L7199) · [Before (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L602-L604)

```diff
-       return Ab.push(bb), () => {
-         Ab = Ab.filter((Lb => Lb !== bb))
-       }
+       let {
+         owner: JP,
+         skip: RP,
+         showKey: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, XP.A)();
+       return (0, nP.jsxs)(nJ.f, {
+         className: "GreenvilleTutorialCardSkip",
+         touchPressOn: "pointerup",
+         onClick: RP,
+         children: [fP("guide" === JP ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), AP && (0, nP.jsx)(WS, {
+           keyCode: "KeyX"
+         })]
+       })
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L608-L614` → after: `L7203-L7326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7203-L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7203-L7326) · [Before (L608-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L608-L614)

```diff
-       if (0 === Ab.length) return;
-       const bb = Ab;
-       Ab = [];
-       for (const Qb of bb) try {
-         Qb()
-       } catch (Lb) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Lb)
+       const PP = (0, TS.e)(),
+         [JP, RP] = (0, fP.useState)(!1);
+       return {
+         phone: PP,
+         expanded: JP,
+         setExpanded: RP,
+         compact: PP && !JP
+       }
+     }
+ 
+     function kS(PP) {
+       let {
+         wide: JP,
+         fold: {
+           phone: RP,
+           expanded: AP,
+ ... (108 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L623-L626` → after: `L7330-L7349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7330-L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7330-L7349) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L623-L626)

```diff
-       wait: function(bb) {
-         return new Promise((Lb => {
-           setTimeout(Lb, bb)
-         }))
+         rain: {
+           style: dS.d,
+           rate: .6
+         },
+         storm: {
+           style: dS.d,
+           rate: 1
+         },
+         snow: {
+           style: {
+             ...dS.f,
+             desktop: {
+               capacity: 1200,
+               perS: 110
+             },
+             prefill: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L628-L629` → after: `L7351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7351) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L628-L629)

```diff
-       stallMs: 2e4
-     };
+       QS = "greenvilleWeatherView";
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L631-L634` → after: `L7353-L7354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7353-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7353-L7354) · [Before (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L631-L634)

```diff
-       constructor(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yb;
-         this.url = bb, this.options = Lb, this.timing = Qb, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = bb
+       constructor(PP, JP, RP) {
+         this.api = PP, this.localPlayerId = JP, this.name = RP, this.sound = null, PP.preloadSounds([RP])
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L636-L641` → after: `L7356-L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7356-L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7356-L7357) · [Before (L636-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L636-L641)

```diff
-       ready() {
-         if (null === this.fetched) {
-           const bb = new AbortController;
-           this.fetchAbort = bb, this.fetched = this.fetchWithRetries(bb.signal).then((Lb => (this.fetchAbort === bb && (this.fetchAbort = null), Lb)))
-         }
-         return this.fetched
+       set(PP, JP) {
+         0 === PP ? this.stop() : this.sound ? this.sound.setRelativeVolume(PP).setMuffle(JP) : this.sound = this.api.playSound(this.localPlayerId, this.name, PP, 1, void 0, !0).setMuffle(JP)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L643-L644` → after: `L7359-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7359-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7359-L7361) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L643-L644)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       stop() {
+         var PP;
+         null === (PP = this.sound) || void 0 === PP || PP.stop(), this.sound = null
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L646-L647` → after: `L7363-L7366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7363-L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7363-L7366) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L646-L647)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+     }
+     class MS {
+       constructor(PP, JP, RP) {
+         this.api = PP, this.localPlayerId = JP, this.publishWeather = RP, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightni … [truncated]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L649-L650` → after: `L7368-L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7368-L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7368-L7373) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L649-L650)

```diff
-       get href() {
-         return this.url.href
+       Xg(PP) {
+         if ("weather" === PP[0]) this.weather = PP[1], this.publishWeather(this.weather);
+         else if ("lightning" === PP[0]) {
+           var JP, RP;
+           this.lightning.strike(PP[1], PP[2], null !== (JP = null === (RP = this.precipitation) || void 0 === RP ? void 0 : RP.isRoofed()) && void 0 !== JP && JP)
+         } else this.inCabin = PP[1]
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L652-L653` → after: `L7375-L7376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7375-L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7375-L7376) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L652-L653)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
+       getWeather() {
+         return this.weather
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L655-L660` → after: `L7378-L7387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7378-L7387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7378-L7387) · [Before (L655-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L655-L660)

```diff
-       async fetchWithRetries(bb) {
-         for (let Lb = 0;; Lb++) {
-           const Qb = new URL(this.url);
-           if (Lb > 0 && Qb.searchParams.set("cache-bust", `${Date.now()}-${Lb}`), await this.fetchWhole(Qb, bb)) return this.scriptUrl = Qb, !0;
-           if (Lb >= 3 || bb.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** Lb), bb.aborted) return !1
+       frame(PP, JP) {
+         this.inSewers = JP;
+         const RP = performance.now(),
+           AP = 0 === this.lastMs ? 0 : Math.min(RP - this.lastMs, 250);
+         if (this.lastMs = RP, this.shown !== this.weather && 0 === this.strength) {
+           var fP, sP;
+           this.shown = this.weather;
+           const PP = null === (fP = BS[this.shown]) || void 0 === fP ? void 0 : fP.style;
+           var SP;
+           if (PP && PP !== (null === (sP = this.precipitation) || void 0 === sP ? void 0 : sP.style)) null === (SP = this.precipitation) || void 0 === SP || SP.dispose(), this.precipitation = new eS.b(this.api, PP)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L663-L669` → after: `L7396-L7510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7396-L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7396-L7510) · [Before (L663-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L663-L669)

```diff
-       async fetchWhole(bb, Lb) {
-         const Qb = new AbortController;
-         let Yb;
-         const Vb = () => {
-             clearTimeout(Yb), Yb = setTimeout((() => {
-               Qb.abort()
-             }), this.timing.stallMs)
+       dispose() {
+         var PP;
+         null === (PP = this.precipitation) || void 0 === PP || PP.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
+       }
+       muffle() {
+         return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
+       }
+     }
+     const US = {
+         farmGold: 1,
+         oreGold: 1,
+         deliveryGold: 1,
+         regrowTimeScale: 1,
+         smugglerPrice: 1
+       },
+       tS = {
+ ... (99 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L671-L690` → after: `L7512-L7513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7512-L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7512-L7513) · [Before (L671-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L671-L690)

```diff
-           Hb = () => {
-             Qb.abort()
-           };
-         Lb.addEventListener("abort", Hb, {
-           once: !0
-         }), Vb();
-         try {
-           var Sb;
-           const Lb = await fetch(bb, {
-             signal: Qb.signal
-           });
-           if (!Lb.ok) return !1;
-           const Yb = null === (Sb = Lb.body) || void 0 === Sb ? void 0 : Sb.getReader();
-           if (!Yb) return !1;
-           for (;;) {
-             const {
- ... (4 more removed lines; see GitHub link above)
+           onCoinLanded: (PP, JP) => {
+             IP.playSound(vP, "pickUp", .3, 1 + .5 * PP / Math.max(1, JP - 1))
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L692-L695` → after: `L7515-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R7515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L7515-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/248.js#L7515-L7688) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/248.js#L692-L695)

```diff
-         } catch {
-           return !1
-         } finally {
-           clearTimeout(Yb), Lb.removeEventListener("abort", Hb)
+         },
+         xP = [],
+         LP = {
+           open: PP => {
+             for (const JP of xP) JP !== PP && JP.onMenuClosed();
+             (0, lP.E)()
+           },
+           close: lP.q,
+           dismiss: lP.s
+         },
+         HP = new ZR((PP => {
+           sP.m.lg(LR, PP)
+         }), LP, ((PP, JP) => {
+           IP.sendMessageToServer("greenvilleOreSell", {
+             oreSellItem: PP,
+             greenvilleOreSellRequestId: JP
+ ... (158 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/249.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/249.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [249];
+ export const ids = [249, 273];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L9` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L64) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L9)

```diff
-   56767: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Hb
-     });
-     var Yb = Qb(73),
-       Vb = Qb(4805);
+   39503: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => wP,
+       h: () => lP
+     });
+     var AP = RP(39491),
+       fP = RP(39487);
+     const sP = 16,
+       SP = 40;
+     let GP = null;
+ 
+     function lP(PP) {
+       const JP = IP({
+         canvas: PP,
+         x: 0,
+         width: PP.width
+ ... (45 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L12-L36` → after: `L67-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L67-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L67-L181) · [Before (L12-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L12-L36)

```diff
-       const Hb = (0, Yb.useRef)(null),
-         {
-           width: Sb,
-           height: rb
-         } = (0, Vb.c)(bb);
-       (0, Yb.useEffect)((() => {
-         const Qb = Lb(bb.current);
-         return Hb.current = Qb, () => {
-           Qb.close(), Hb.current = null
-         }
-       }), [bb, Lb]), (0, Yb.useEffect)((() => {
-         Sb <= 0 || rb <= 0 || Hb.current.resize(Sb, rb)
-       }), [Sb, rb]), (0, Yb.useEffect)((() => {
-         Hb.current.show(Qb)
-       }), [Qb])
-     }
- ... (9 more removed lines; see GitHub link above)
+       for (const SP of AP.p) {
+         var sP;
+         PP.setCosmetic(SP, null !== (sP = JP.cosmetics[SP]) && void 0 !== sP ? sP : (0, fP.b)(SP))
+       }
+       const GP = Promise.all(AP.p.map((JP => PP.untilDrawn(JP)))).then((() => !0)),
+         lP = new Promise((PP => {
+           setTimeout((() => {
+             RP((() => {
+               PP(!1)
+             }))
+           }), SP)
+         }));
+       return Promise.race([GP, lP])
+     }
+   },
+   39513: (PP, JP, RP) => {
+ ... (99 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L39-L49` → after: `L184-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L184-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L184-L193) · [Before (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L39-L49)

```diff
-       let [Qb, Yb, Vb] = bb;
-       return [0, .5, 1].map((bb => ({
-         timeFraction: bb,
-         rotation: {
-           AV: "catmull-rom-spline",
-           point: [Qb, Yb, Vb + (.5 === bb ? Lb : 0)]
-         }
-       })))
-     }
- 
-     function Sb(bb, Lb, Qb) {
+       try {
+         performance.measure(PP, {
+           start: JP,
+           end: performance.now()
+         })
+       } catch {}
+     }
+ 
+     function TP(PP) {
+       const JP = Math.min(PP.width, Math.round(PP.height * fP.i));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L51-L59` → after: `L195-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L195-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L195-L262) · [Before (L51-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L51-L59)

```diff
-         HV: 3200,
-         loop: !0,
-         rV: {
-           Root: {
-             timeline: [0, .5, 1].map((bb => ({
-               timeFraction: bb,
-               position: {
-                 AV: "catmull-rom-spline",
-                 point: [0, .5 === bb ? .18 : 0, 0]
+         canvas: PP,
+         x: Math.round((PP.width - JP) / 2),
+         width: JP
+       }
+     }
+ 
+     function hP(PP, JP, RP, fP) {
+       return new Promise((sP => {
+         let GP = !1;
+         const IP = fP => {
+           (0, AP.e)((() => {
+             if (!JP() || !PP.isConnected) return void sP();
+             const AP = TP(PP),
+               jP = aP(AP);
+             if (null === jP) return void sP();
+             if ("jg" === RP.wanted(jP.height)) return RP.jg(), void sP();
+ ... (52 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L61-L90` → after: `L264-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L264-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L264-L340) · [Before (L61-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L61-L90)

```diff
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((bb => ({
-               timeFraction: bb,
-               rotation: {
-                 AV: "catmull-rom-spline",
-                 point: [0, .25 === bb ? .12 : .75 === bb ? -.12 : 0, 0]
-               }
-             })))
-           },
-           ArmLeftMesh: {
-             timeline: Hb(bb, Qb)
-           },
-           ArmRightMesh: {
-             timeline: Hb(Lb, -Qb)
- ... (14 more removed lines; see GitHub link above)
+               const JP = await async function(PP, JP, RP, AP) {
+                 let fP = null;
+                 if (!vP) try {
+                   fP = await HP()
+                 } catch (IP) {
+                   LP(`did not start (${String(IP)})`)
+                 }
+                 if (null === fP || vP) return PP.close(), "failed";
+                 const sP = ++yP,
+                   SP = new Promise((PP => {
+                     zP.set(sP, PP)
+                   })),
+                   GP = {
+                     type: "picture",
+                     id: sP,
+                     bitmap: PP,
+ ... (61 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L112` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L362) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L112)

```diff
-   42316: (bb, Lb, Qb) => {
+   37188: (PP, JP, RP) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L117-L134` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L367-L368) · [Before (L117-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L117-L134)

```diff
-     const Yb = new WeakMap;
- 
-     function Vb(bb, Lb) {
-       return Yb.set(bb, Lb), bb
-     }
- 
-     function Hb(bb) {
-       var Lb;
-       return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : null
-     }
-   },
-   36889: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Hb,
-       f: () => mb
-     });
- ... (2 more removed lines; see GitHub link above)
+     var AP = RP(1918),
+       fP = RP(37190);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L139-L140` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L373-L374) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L139-L140)

```diff
-         ...Vb.c.store,
-         yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
+         ...fP.d.store,
+         yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L271-L276` → after: `L505-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L505-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L505-L510) · [Before (L271-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L271-L276)

```diff
-   36881: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Yb.e,
-       e: () => Yb.f
-     });
-     var Yb = Qb(36889);
+   37184: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP.d,
+       i: () => AP.e
+     });
+     var AP = RP(37188);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L289` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L523) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L289)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Q … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), R … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L304-L337` → after: `L538-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L538-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L538-L690) · [Before (L304-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L304-L337)

```diff
-     Yb.f.setDefaultHost((() => new Hb))
-   },
-   57384: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       FrontlineMvpLineup: () => Fb
-     });
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb),
-       Sb = Qb(36881),
-       rb = Qb(56758),
-       fb = Qb(56767),
-       mb = Qb(1569);
- 
-     function Ab(bb) {
-       return Sb.e.openMobLineup(bb)
- ... (18 more removed lines; see GitHub link above)
+     AP.e.setDefaultHost((() => new sP))
+   },
+   39476: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => LP,
+       i: () => gP,
+       j: () => zP,
+       k: () => vP,
+       l: () => jP,
+       o: () => HP,
+       p: () => pP,
+       q: () => xP,
+       s: () => yP
+     });
+     const AP = 30,
+       fP = 4;
+ ... (137 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L339-L365` → after: `L692-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L692-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/249.js#L692-L698) · [Before (L339-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/249.js#L339-L365)

```diff
-         }))), [Lb]),
-         Fb = function(bb) {
-           const [Lb, Qb] = (0, Yb.useState)([]);
-           return (0, Yb.useEffect)((() => {
-             Qb(bb.map((() => !1)));
-             const Lb = bb.map(((bb, Lb) => {
-               let {
-                 showAfterMs: Yb
-               } = bb;
-               return window.setTimeout((() => {
-                 Qb((bb => bb.map(((bb, Qb) => bb || Qb === Lb))))
-               }), Yb)
-             }));
-             return () => {
-               for (const bb of Lb) window.clearTimeout(bb)
-             }
- ... (11 more removed lines; see GitHub link above)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(AP), JP.removeEventListener("abort", sP)
+         }
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/250.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/250.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L4) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L4-L38)

```diff
-   57170: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       MobPreview: () => Fb
-     });
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb),
-       Sb = Qb(56767),
-       rb = Qb(36881),
-       fb = Qb(56758),
-       mb = Qb(1569);
- 
-     function Ab(bb) {
-       return rb.e.openMob(bb)
-     }
-     const Fb = (0, Yb.memo)((function(bb) {
- ... (19 more removed lines; see GitHub link above)
+   57209: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L42-L43` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L8-L9) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L42-L43)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(4805);
+     var AP = RP(71),
+       fP = RP(4940);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L50` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L16) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L50)

```diff
-         } = (0, Vb.c)(bb);
+         } = (0, fP.b)(PP);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L63-L65` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L29-L30) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L63-L65)

```diff
-   56758: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => wb,
+   57206: (PP, JP, RP) => {
+     RP.d(JP, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L67-L70` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L32-L36) · [Before (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L67-L70)

```diff
-       f: () => fb
-     });
-     var Yb = Qb(40692),
-       Vb = Qb(42316);
+       h: () => gP,
+       l: () => lP
+     });
+     var AP = RP(41034),
+       fP = RP(42643);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L77-L78` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L43-L44) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L77-L78)

```diff
-           AV: "catmull-rom-spline",
-           point: [Qb, Yb, Vb + (.5 === bb ? Lb : 0)]
+           aP: "catmull-rom-spline",
+           point: [RP, AP, fP + (.5 === PP ? JP : 0)]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L85` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L51) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L85)

```diff
-         HV: 3200,
+         ZP: 3200,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L87` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L53) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L87)

```diff
-         rV: {
+         DP: {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L92` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L58) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L92)

```diff
-                 AV: "catmull-rom-spline",
+                 aP: "catmull-rom-spline",
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L101` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L67) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L101)

```diff
-                 AV: "catmull-rom-spline",
+                 aP: "catmull-rom-spline",
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L122-L124` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L88-L90) · [Before (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L122-L124)

```diff
-   36893: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Hb
+   37190: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => sP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L146-L152` → after: `L112-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L112-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L112-L134) · [Before (L146-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L146-L152)

```diff
-   36889: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Hb,
-       f: () => mb
-     });
-     var Yb = Qb(1933),
-       Vb = Qb(36893);
+   42643: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => fP,
+       e: () => sP
+     });
+     const AP = new WeakMap;
+ 
+     function fP(PP, JP) {
+       return AP.set(PP, JP), PP
+     }
+ 
+     function sP(PP) {
+       var JP;
+       return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
+     }
+   },
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L157-L158` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L139-L140) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L157-L158)

```diff
-         ...Vb.c.store,
-         yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
+         ...fP.d.store,
+         yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L289-L294` → after: `L271-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L271-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L271-L276) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L289-L294)

```diff
-   36881: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Yb.e,
-       e: () => Yb.f
-     });
-     var Yb = Qb(36889);
+   37184: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP.d,
+       i: () => AP.e
+     });
+     var AP = RP(37188);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L307` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L289) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L307)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Q … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), R … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L322` → after: `L304-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L304-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/250.js#L304-L365) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/250.js#L322)

```diff
-     Yb.f.setDefaultHost((() => new Hb))
+     AP.e.setDefaultHost((() => new sP))
+   },
+   57803: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       FrontlineMvpLineup: () => gP
+     });
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(37184),
+       GP = RP(57206),
+       lP = RP(57209),
+       wP = RP(1536);
+ 
+     function IP(PP) {
+       return SP.i.openMobLineup(PP)
+ ... (46 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L4)

```diff
-   39749: (bb, Lb, Qb) => {
+   57586: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L6)

```diff
-       GiftOpening: () => SL
+       MobPreview: () => gP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L8-L9)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(1385),
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L11-L27` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L11-L14) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L11-L27)

```diff
-       Sb = Qb(1477),
-       rb = Qb(23),
-       fb = Qb(1852),
-       mb = Qb(36893),
-       Ab = Qb(6106),
-       Fb = Qb(1811),
-       wb = Qb(1729),
-       Xb = Qb(3785),
-       Gb = Qb(4325),
-       Tb = Qb(3772),
-       kb = Qb(1400),
-       ib = Qb(5184),
-       ab = Qb(1569);
-     const lb = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       SP = RP(57209),
+       GP = RP(37184),
+       lP = RP(57206),
+       wP = RP(1536);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L30-L107` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L17) · [Before (L30-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L30-L107)

```diff
-       let {
-         wrap: Lb,
-         className: Qb,
-         rootRef: Yb,
-         bodyRef: Vb,
-         lidRef: Sb,
-         seamRef: rb
-       } = bb;
-       const fb = lb[Lb];
-       return (0, ab.jsxs)("div", {
-         className: Hb()("GiftBox", `GiftBoxWrap_${Lb}`, Qb),
-         ref: Yb,
-         children: [(0, ab.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, ab.jsxs)("div", {
-           className: "GiftBoxBody",
- ... (62 more removed lines; see GitHub link above)
+       return GP.i.openMob(PP)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L109-L121` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L19) · [Before (L109-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L109-L121)

```diff
- 
-     function gb(bb) {
-       var Lb, Qb;
-       const {
-         t: Yb
-       } = (0, Sb.F)(), Vb = (0, xb.i)(null !== (Lb = bb.message) && void 0 !== Lb ? Lb : "");
-       return null === Vb ? null : Yb(Vb.key, {
-         name: bb.recipientName,
-         tier: null !== (Qb = bb.tierLabel) && void 0 !== Qb ? Qb : ""
-       })
-     }
- 
-     function Jb(bb) {
+     const gP = (0, AP.memo)((function(PP) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L123-L124` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L21-L24) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L123-L124)

```diff
-         gift: Lb,
-         shown: Qb
+         mobType: JP,
+         variation: RP = null,
+         animation: fP = lP.l,
+         className: GP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L126-L142` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L26-L34) · [Before (L126-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L126-L142)

```diff
-       const {
-         t: Yb
-       } = (0, Sb.F)(), Vb = gb(Lb);
-       return (0, ab.jsxs)("div", {
-         className: Hb()("GiftOpeningCard", {
-           GiftOpeningCardShown: Qb
-         }),
-         children: [(0, ab.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: Pb(Yb, Lb.items)
-         }), null !== Vb && (0, ab.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: Vb
-         }), (0, ab.jsx)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: Lb.senderName
- ... (1 more removed lines; see GitHub link above)
+       const gP = (0, AP.useRef)(null),
+         jP = (0, AP.useMemo)((() => ({
+           mobType: JP,
+           variation: RP,
+           animation: fP
+         })), [JP, RP, fP]);
+       return (0, SP.e)(gP, IP, jP), (0, wP.jsx)("div", {
+         className: sP()("MobPreview", GP),
+         ref: gP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L144-L625` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L36-L43) · [Before (L144-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L144-L625)

```diff
-     }
- 
-     function eb(bb) {
-       let {
-         gift: Lb
-       } = bb;
-       const Qb = gb(Lb);
-       return null === Qb ? null : (0, ab.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${Qb}"`
-       })
-     }
- 
-     function Kb(bb) {
-       let {
-         gift: Lb,
- ... (466 more removed lines; see GitHub link above)
+     }))
+   },
+   57209: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP
+     });
+     var AP = RP(71),
+       fP = RP(4940);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L628-L640` → after: `L46-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L46-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L46-L54) · [Before (L628-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L628-L640)

```diff
-       return cb(14, Qb, ((Qb, Yb) => {
-         Qb.fillStyle = Lb, Qb.fillRect(0, 0, Yb, Yb), Qb.fillStyle = bb, Qb.fillRect(0, 0, Yb, .35 * Yb)
-       }))
-     }
- 
-     function Db(bb, Lb) {
-       return cb(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Lb, ((Lb, Qb) => {
-         const Yb = Qb / 2;
-         Lb.fillStyle = bb, Lb.beginPath();
-         for (let bb = 0; bb < 10; bb++) {
-           const Qb = bb % 2 === 0 ? Yb : .45 * Yb,
-             Vb = -Math.PI / 2 + bb * Math.PI / 5;
-           Lb.lineTo(Yb + Math.cos(Vb) * Qb, Yb + Math.sin(Vb) * Qb)
+       const sP = (0, AP.useRef)(null),
+         {
+           width: SP,
+           height: GP
+         } = (0, fP.b)(PP);
+       (0, AP.useEffect)((() => {
+         const RP = JP(PP.current);
+         return sP.current = RP, () => {
+           RP.close(), sP.current = null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L642-L643` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L56-L60) · [Before (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L642-L643)

```diff
-         Lb.closePath(), Lb.fill()
-       }))
+       }), [PP, JP]), (0, AP.useEffect)((() => {
+         SP <= 0 || GP <= 0 || sP.current.resize(SP, GP)
+       }), [SP, GP]), (0, AP.useEffect)((() => {
+         sP.current.show(RP)
+       }), [RP])
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L647-L881` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L73-L78) · [Before (L647-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L647-L881)

```diff
-       return cb(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Lb, ((Lb, Qb) => {
-         const Yb = Lb.createRadialGradient(Qb / 2, Qb / 2, 0, Qb / 2, Qb / 2, Qb / 2);
-         Yb.addColorStop(0, "rgba(255,255,255,1)"), Yb.addColorStop(.25, bb), Yb.addColorStop(1, "rgba(0,0,0,0)"), Lb.fillStyle = Yb, Lb.fillRect(0, 0, Qb, Qb)
-       }))
-     }
-     const Zb = {
-       classic: bb => [yb("#e63946", bb), yb("#ffffff", bb), yb("#ffd166", bb), yb("#2a9d8f", bb), Db("#ffd166", bb, 14)],
-       blocks: bb => [Wb("#6abe30", "#8a5a33", bb), Wb("#8a5a33", "#6d4426", bb), Wb("#9da3a6", "#7b8083", bb), Wb("#7ff3f0", "#3fb7c0", bb)],
-       sweater: bb => [Ub("#ffffff", bb, 18), Ub("#dff3ff", bb, 12), Db("#ffffff", bb, 12)],
-       festive: bb => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Lb => function(bb, Lb) {
-         return cb(26, Lb, ((Lb, Qb) => {
-           Lb.font = `${Math.round(.8*Qb)}px sans-serif`, Lb.textAlign = "center", Lb.textBaseline = "middle", Lb.fillText(bb, Qb / 2, Qb / 2 + .05 * Qb)
-         }))
-       }(Lb, bb)))
-     };
-     const nb = {
- ... (219 more removed lines; see GitHub link above)
+       let [RP, AP, fP] = PP;
+       return [0, .5, 1].map((PP => ({
+         timeFraction: PP,
+         rotation: {
+           aP: "catmull-rom-spline",
+           point: [RP, AP, fP + (.5 === PP ? JP : 0)]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L883` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L80) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L883)

```diff
-       }
+       })))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L892-L1002` → after: `L83-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L83-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L83-L110) · [Before (L892-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L892-L1002)

```diff
-     function SL(bb) {
-       let {
-         request: Lb
-       } = bb;
-       const {
-         t: Qb
-       } = (0, Sb.F)(), {
-         userContext: Vb
-       } = (0, kb.e)(), {
-         gift: lb,
-         preview: xb
-       } = Lb, {
-         isTouchScreen: zb
-       } = (0, rb.m)(["isTouchScreen"]), Pb = function(bb) {
-         var Lb;
-         const Qb = hb.g.find((Lb => Lb.id === bb));
- ... (95 more removed lines; see GitHub link above)
+     function SP(PP, JP, RP) {
+       return {
+         ZP: 3200,
+         loop: !0,
+         DP: {
+           Root: {
+             timeline: [0, .5, 1].map((PP => ({
+               timeFraction: PP,
+               position: {
+                 aP: "catmull-rom-spline",
+                 point: [0, .5 === PP ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((PP => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1017-L1148` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L113) · [Before (L1017-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1017-L1148)

```diff
-       }), [Cb]);
-       const rL = () => {
-           (0, sb.e)(Lb)
-         },
-         fL = () => {
-           var bb;
-           xb || (0, fb.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${ob}:${Eb}`
-           }), null === (bb = Rb.current) || void 0 === bb || bb.skip()
-         },
-         mL = yb || Db || Zb,
-         AL = "arrive" === Eb || "wait" === Eb || "charge" === Eb,
-         FL = "charge" === Eb || "reveal" === Eb || "card" === Eb || "wait" === Eb && mL,
-         wL = {
-           "--gift-tier": ub[gb]
- ... (116 more removed lines; see GitHub link above)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1151` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L122) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1151)

```diff
-   36893: (bb, Lb, Qb) => {
+   37190: (PP, JP, RP) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1153` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L124) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1153)

```diff
-       c: () => Hb
+       d: () => sP
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1175` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L146) · [Before (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1175)

```diff
-   39775: (bb, Lb, Qb) => {
+   37188: (PP, JP, RP) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1177-L1180` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L148-L149) · [Before (L1177-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1177-L1180)

```diff
-       e: () => Hb,
-       i: () => mb,
-       k: () => Sb,
-       m: () => rb
+       d: () => sP,
+       e: () => wP
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1182-L1183` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L151-L152) · [Before (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1182-L1183)

```diff
-     var Yb = Qb(745),
-       Vb = Qb(2962);
+     var AP = RP(1918),
+       fP = RP(37190);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1186` → after: `L155-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L155-L159) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1186)

```diff
-       return bb === (0, Vb.i)().T_ ? (0, Vb.i)().i_ : bb
+       var JP;
+       return {
+         ...fP.d.store,
+         yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1190-L1195` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L163-L165) · [Before (L1190-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1190-L1195)

```diff
-       const Qb = Hb(Lb);
-       return String(Qb) === String(bb.i_) ? bb.i_ : Qb
-     }
- 
-     function rb(bb) {
-       return !(0, Yb.I)(bb) && Hb(bb) === (0, Vb.i)().i_
+       PP instanceof Promise ? PP.then(JP).catch((PP => {
+         console.error("Couldn't open the preview", PP)
+       })) : JP(PP)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1244-L1248` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L169-L170) · [Before (L1244-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1244-L1248)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new fb.f, this._howl = (0, rb.countDecodesAs)(new Hb.Howl({
-           src: [...(0, Yb.v)(bb).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, SP(PP, (PP => {
+           this.closed ? PP.close() : (this.opened = PP, null !== this.size && PP.resize(this.size.width, this.size.height), null !== this.view && PP.show(this.view))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1251-L1315` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L173-L175) · [Before (L1251-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1251-L1315)

```diff
-       play() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Lb = this._howl.play(Sb.c);
-         bb && this._howl.loop(!0, Lb);
-         let Qb = 1;
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Lb);
-         const Yb = {
-           stop: () => {
-             var bb;
-             return null === (bb = this.liveHowl()) || void 0 === bb || bb.stop(Lb), Yb
-           },
-           fade: (bb, Qb, Vb) => {
-             var Hb;
-             return null === (Hb = this.liveHowl()) || void 0 === Hb || Hb.fade(bb, Qb, Vb, Lb), Yb
-           },
-           rate: bb => {
- ... (49 more removed lines; see GitHub link above)
+       show(PP) {
+         var JP;
+         this.view = PP, null === (JP = this.opened) || void 0 === JP || JP.show(PP)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1317-L1318` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L177-L182) · [Before (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1317-L1318)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       resize(PP, JP) {
+         var RP;
+         this.size = {
+           width: PP,
+           height: JP
+         }, null === (RP = this.opened) || void 0 === RP || RP.resize(PP, JP)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1320-L1321` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L184-L186) · [Before (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1320-L1321)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       close() {
+         var PP;
+         this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1323-L1325` → after: `L188-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L188-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L188-L197) · [Before (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1323-L1325)

```diff
-       unloadOnceIdle() {
-         (0, Sb.g)(this._howl, (() => {
-           this._unloaded = !0
+     }
+     class lP {
+       constructor(PP) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(PP).then((PP => PP.ready)), SP(PP, (PP => {
+           if (this.closed) PP.close();
+           else {
+             this.opened = PP, null !== this.size && PP.resize(...this.size);
+             for (const [JP, RP] of this.cosmetics) PP.setCosmetic(JP, RP);
+             null !== this.armour && PP.setArmour(this.armour), this.still && PP.setStill(!0), this.parked && PP.setParked(!0)
+           }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1328-L1329` → after: `L200-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L200-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L200-L245) · [Before (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1328-L1329)

```diff
-       setGlobalVolume(bb) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", bb), this._howl.volume(bb)
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var PP, JP;
+         return null !== (PP = null === (JP = this.opened) || void 0 === JP ? void 0 : JP.isReady()) && void 0 !== PP && PP
+       }
+       setCosmetic(PP, JP) {
+         var RP;
+         this.cosmetics.set(PP, JP), null === (RP = this.opened) || void 0 === RP || RP.setCosmetic(PP, JP)
+       }
+       setNametag(PP) {
+         var JP;
+         null === (JP = this.opened) || void 0 === JP || JP.setNametag(PP)
+       }
+       playEmote(PP) {
+ ... (30 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1331-L1358` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L247-L249) · [Before (L1331-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1331-L1358)

```diff
-       _setPannerAttr(bb) {
-         let {
-           id: Lb,
-           coneInnerAngle: Qb = 360,
-           coneOuterAngle: Yb = 360,
-           coneOuterGain: Vb = 0,
-           distanceModel: Hb = "inverse",
-           maxDistance: Sb = 1e3,
-           panningModel: rb = "HRTF",
-           refDistance: fb = Xb.h,
-           rolloffFactor: mb = 1
-         } = bb;
-         const Ab = this.liveHowl();
-         if (null === Ab) return;
-         Ab.pannerAttr({
-           coneOuterAngle: Yb
- ... (12 more removed lines; see GitHub link above)
+       close() {
+         var PP;
+         this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1363-L1366` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L254) · [Before (L1363-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1363-L1366)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new kb.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gb.i.subscribe("appManagerUpdated|soundVolume", (bb => {
-           const Lb = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const Qb of Lb) Qb.setGlobalVolume(bb)
-         }))
+         this.host = null, this.makeDefault = null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1368-L1408` → after: `L256-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L256-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L256-L265) · [Before (L1368-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1368-L1408)

```diff
-       play(bb, Lb) {
-         var Qb;
-         let Hb, Sb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Qb = (0, wb.i)()) || void 0 === Qb ? void 0 : Qb.i_,
-           rb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xb.d,
-           fb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xb.h,
-           Ab = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var Gb;
-         (0, wb.i)() ? Hb = !!Array.isArray(Sb) || (0, mb.e)(Sb) !== (null === (Gb = (0, wb.i)()) || void 0 === Gb ? void 0 : Gb.i_): Hb = !1;
-         const Tb = (0, Yb.k)(bb),
-           ib = this.loadSound(Hb ? this.spatialSounds : this.stereoSounds, bb);
-         if (!Hb) {
-           const bb = ib.play(Ab);
-           return bb.setRelativeVolume(Lb), bb
-         }
-         const ab = (0, wb.i)(),
-           lb = Array.isArray(Sb) ? Sb : ab.OE.KJ(Sb),
- ... (25 more removed lines; see GitHub link above)
+       setHost(PP) {
+         this.host = PP
+       }
+       setDefaultHost(PP) {
+         this.makeDefault = PP
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1410-L1412` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L267) · [Before (L1410-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1410-L1412)

```diff
-         return xb = ib.play(Ab), xb.setRelativeVolume(Lb), xb.setPannerAttr({
-           refDistance: fb
-         }), xb.setPosition([lb[0], lb[1] + Vb.f.Xi * Vb.f.playerEyeToHeightRatio, lb[2]]), !Ab && (0, sb.h)() && (0, sb.d)(Tb, bb, lb[0] - Nb[0], lb[2] - Nb[2]), xb
+         return this.host
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1414-L1417` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L269-L270) · [Before (L1414-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1414-L1417)

```diff
-       preload(bb) {
-         const Lb = (0, Yb.n)(bb) ? [bb] : (0, Yb.z)(bb);
-         if (0 === Lb.length) throw new Error(`Invalid sound name ${bb} (no sound has it or starts with it)`);
-         for (const Qb of Lb) this.loadSound(this.stereoSounds, Qb)
+       openMob(PP) {
+         return new GP(this.current().openMob(PP))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1419-L1435` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L272-L273) · [Before (L1419-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1419-L1435)

```diff
-       preloadAtIdle(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lb.b;
-         const Qb = bb.filter((bb => !this.idlePreloads.has(bb)));
-         for (const Vb of Qb) this.idlePreloads.add(Vb);
-         const Yb = this.idlePreloadGeneration;
-         (0, ab.d)(Qb, {
-           ...Lb,
-           Hb: () => Yb !== this.idlePreloadGeneration,
-           fetchFile: bb => {
-             this.idlePreloads.delete(bb);
-             try {
-               return this.preload(bb), Promise.resolve()
-             } catch (Lb) {
-               return Promise.reject(Lb)
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+       openPet(PP) {
+         return new GP(this.current().openPet(PP))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1437-L1445` → after: `L275-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L275-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L275-L310) · [Before (L1437-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1437-L1445)

```diff
-       loadSound(bb, Lb) {
-         const Qb = bb[Lb];
-         if (Qb) return Qb;
-         const Vb = this.makeSound(bb, Lb);
-         for (const Sb of null !== (Hb = (0, Yb.r)(Lb)) && void 0 !== Hb ? Hb : []) {
-           var Hb;
-           bb[Sb] || this.makeSound(bb, Sb)
-         }
-         return Vb
+       openMobLineup(PP) {
+         return new GP(this.current().openMobLineup(PP))
+       }
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(PP, JP) {
+         return new lP(this.current().openCharacter(PP, JP))
+       }
+     }
+   },
+   37184: (PP, JP, RP) => {
+     RP.d(JP, {
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1447-L1450` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L312-L313) · [Before (L1447-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1447-L1450)

```diff
-       makeSound(bb, Lb) {
-         (0, lb.e)(Lb);
-         const Qb = new gb(Lb);
-         return Qb.setGlobalVolume(Tb.c.get("soundVolume")), bb[Lb] = Qb, Qb
+       openPet(PP) {
+         return this.mobScene.run((JP => JP.openPetPreview(PP)))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1452-L1453` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L315-L316) · [Before (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1452-L1453)

```diff
-       freeSoundsAfterGame() {
-         (0, Nb.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       openMobLineup(PP) {
+         return this.mobScene.run((JP => JP.openMobLineupPreview(PP)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1455-L1457` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/251.js#L318-L319) · [Before (L1455-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/251.js#L1455-L1457)

```diff
-       freeSounds() {
-         for (const bb of [this.stereoSounds, this.spatialSounds])
-           for (const [Lb, Qb] of Object.entries(bb)) !ib.e.has((0, Yb.k)(Lb)) && Qb.loaded() && (Qb.unloadOnceIdle(), delete bb[Lb])
+       openCharacter(PP, JP) {
+         return this.characterScene.run((RP => RP.openCharacterPreview(PP, JP)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L4)

```diff
-   39743: (bb, Lb, Qb) => {
+   39994: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L6)

```diff
-       default: () => QL
+       GiftOpening: () => SJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L8-L12` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L8-L27) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L8-L12)

```diff
-     var Yb = Qb(73);
-     const Vb = "newPlayerDeal",
-       Hb = 36e5,
-       Sb = [4, 12, 20, 20, 30];
-     const rb = 12 * Hb;
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(1442),
+       GP = RP(16),
+       lP = RP(1826),
+       wP = RP(37190),
+       IP = RP(6166),
+       gP = RP(1784),
+       jP = RP(1706),
+       vP = RP(3825),
+       yP = RP(4400),
+       zP = RP(3816),
+       pP = RP(1357),
+       xP = RP(5290),
+       LP = RP(1536);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L15` → after: `L30-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L30-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L30-L93) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L15)

```diff
-       return bb - rb
+       let {
+         wrap: JP,
+         className: RP,
+         rootRef: AP,
+         bodyRef: fP,
+         lidRef: SP,
+         seamRef: GP
+       } = PP;
+       const lP = HP[JP];
+       return (0, LP.jsxs)("div", {
+         className: sP()("GiftBox", `GiftBoxWrap_${JP}`, RP),
+         ref: AP,
+         children: [(0, LP.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, LP.jsxs)("div", {
+           className: "GiftBoxBody",
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L18-L20` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L99-L109) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L18-L20)

```diff
-     function mb(bb, Lb, Qb) {
-       const Yb = fb(Qb);
-       return Lb >= Yb && Lb < Qb && (null === bb.lastShownAt || bb.lastShownAt < Yb)
+     function hP(PP, JP) {
+       const [RP] = JP.cosmeticPacks;
+       return void 0 !== RP ? (0, TP.f)(RP) : JP.superDays > 0 ? PP("paymentHistory:superRankDays", {
+         count: JP.superDays
+       }) : JP.hyperDays > 0 ? PP("paymentHistory:hyperRankDays", {
+         count: JP.hyperDays
+       }) : void 0 !== JP.seasonPassLevel ? PP("paymentHistory:seasonPassLevel", {
+         level: JP.seasonPassLevel
+       }) : PP("paymentHistory:premiumCurrency", {
+         count: JP.premiumCurrency
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L23` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L112-L113) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L23)

```diff
-     function Ab(bb, Lb) {
+     function aP(PP) {
+       var JP, RP;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L25-L31` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L115-L120) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L25-L31)

```diff
-         arrival: Qb,
-         now: Yb,
-         endsAt: Vb,
-         playedOnDevice: rb
-       } = Lb;
-       return !(Yb >= Vb || !rb) && (!(!mb(bb, Yb, Vb) && 0 !== bb.shownCount && null !== bb.lastShownAt) || "open" === Qb && Yb - bb.lastShownAt >= (fb = bb.shownCount, Sb[Math.min(Math.max(fb, 1), Sb.length) - 1] * Hb));
-       var fb
+         t: AP
+       } = (0, SP.A)(), fP = (0, DP.e)(null !== (JP = PP.message) && void 0 !== JP ? JP : "");
+       return null === fP ? null : AP(fP.key, {
+         name: PP.recipientName,
+         tier: null !== (RP = PP.tierLabel) && void 0 !== RP ? RP : ""
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L63-L65` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L125-L126) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L63-L65)

```diff
-         shownView: Lb,
-         close: Qb,
-         shownAt: Vb
+         gift: JP,
+         shown: RP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L69-L86` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L130) · [Before (L69-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L69-L86)

```diff
-       } = (0, ob.F)(), Sb = (0, pb.O)(), {
-         purchaseUnderWay: rb,
-         notice: fb,
-         needsLogin: mb,
-         buyPack: Ab
-       } = (0, Bb.g)("popup", (() => {
-         Qb(!1)
-       })), Fb = null === Sb;
-       (0, Yb.useEffect)((() => {
-         Fb && Qb(!1)
-       }), [Fb, Qb]);
-       const wb = null !== Sb && void 0 !== Sb ? Sb : Lb;
-       (0, Yb.useLayoutEffect)((() => {
-         Vb.current = performance.now()
-       }), [Vb]);
-       const Xb = bb => {
- ... (2 more removed lines; see GitHub link above)
+       } = (0, SP.A)(), fP = aP(JP);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L88` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L132-L134) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L88)

```diff
-         className: "NewPlayerDealPopup",
+         className: sP()("GiftOpeningCard", {
+           GiftOpeningCardShown: RP
+         }),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L90-L91` → after: `L136-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L136-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L136-L140) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L90-L91)

```diff
-           className: "NewPlayerDealPopupTitle",
-           children: Hb("newPlayerDeal:title")
+           className: "GiftOpeningItem SmallTextBold",
+           children: hP(AP, JP.items)
+         }), null !== fP && (0, LP.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: fP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L93-L125` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L142-L143) · [Before (L93-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L93-L125)

```diff
-           className: "NewPlayerDealPopupSub",
-           children: Hb("newPlayerDeal:samePrice")
-         }), (0, hb.jsx)(Eb.d, {
-           className: "NewPlayerDealClockBig",
-           endsAt: wb.endsAt,
-           children: (0, hb.jsx)("span", {
-             className: "NewPlayerDealClockLimit",
-             children: Hb("newPlayerDeal:limit")
-           })
-         }), (0, hb.jsx)(Eb.f, {
-           view: wb,
-           needsLogin: mb,
-           busy: rb,
-           highlight: null,
-           lit: !0,
-           limitBelow: !1,
- ... (17 more removed lines; see GitHub link above)
+           className: "GiftOpeningFrom SmallTextLight",
+           children: JP.senderName
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L132-L133` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L150) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L132-L133)

```diff
-         arm: Lb,
-         children: Qb
+         gift: JP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L135-L137` → after: `L152-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L152-L156) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L135-L137)

```diff
-       return (0, Yb.useEffect)((() => {
-         (0, pb.F)(!0)
-       }), []), (0, pb.R)(Lb, "popup"), Qb
+       const RP = aP(JP);
+       return null === RP ? null : (0, LP.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${RP}"`
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L141-L143` → after: `L160-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L160-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L160-L216) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L141-L143)

```diff
-       let Lb = null;
-       const Qb = {
-         current: 1 / 0
+       let {
+         gift: JP,
+         preview: RP,
+         analyticsValue: AP,
+         onReplay: fP,
+         onClose: sP
+       } = PP;
+       const {
+         t: wP
+       } = (0, SP.A)(), {
+         gameState: IP
+       } = (0, GP.q)(["gameState"]), vP = !RP && JP.items.cosmeticPacks.length > 0 && !(0, GP.i)(IP);
+       return (0, LP.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [RP && (0, LP.jsxs)(gP.c, {
+           className: "GiftOpeningButton",
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L145-L154` → after: `L218-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L218-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L218-L359) · [Before (L145-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L145-L154)

```diff
-       let Yb = () => {};
-       Nb.NotificationProvider.showCustomPopup({
-         body: Vb => (Yb = Vb, (0, hb.jsx)(Cb, {
-           arm: bb.arm,
-           children: (0, hb.jsx)(tb, {
-             shownView: bb,
-             close: bb => {
-               Lb ??= bb, Vb()
-             },
-             shownAt: Qb
+ 
+     function oP(PP, JP) {
+       return "sting" === PP ? OP[JP] : rP[PP]
+     }
+ 
+     function NP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         mP.d.play(oP(PP, JP), XP[PP]).rate(Math.pow(2, 2 * RP / 12))
+       } catch (AP) {
+         console.warn("[gift-opening] a sound failed to play", AP)
+       }
+     }
+     const cP = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class FP {
+       constructor(PP, JP) {
+ ... (126 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L156-L165` → after: `L361-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L361-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L361-L551) · [Before (L156-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L156-L165)

```diff
-         })),
-         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
-         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
-         dismiss: () => {
-           (0, Ob.h)(Qb.current, performance.now()) || Yb()
-         },
-         unlockPointerKey: "NewPlayerDealPopup"
-       }).getResult().then((Qb => {
-         (0, pb.F)(!1), !1 !== Lb && "notificationTornDown" !== Qb && (0, pb.A)("new_player_deal.close", (0, Ob.d)(bb.arm, "popup"))
-       }))
+         })), GP.push({
+           opacity: 1,
+           transform: "translate(-50%, -50%) scale(1.3)"
+         }), this.animate(this.parts.seam, GP, {
+           duration: fP,
+           easing: "linear"
+         });
+         const lP = this.parts.box.querySelector(".GiftBoxCracks");
+         lP && this.animate(lP, [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }], {
+           duration: fP,
+           easing: "steps(3, end)"
+         });
+ ... (175 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L167-L170` → after: `L553-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L553-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L553-L598) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L167-L170)

```diff
-     const ub = 2500,
-       cb = 6e4;
-     const yb = 500,
-       Wb = 6e4;
+     var kP = RP(4568);
+     const qP = {
+       2: 500,
+       3: 1200
+     };
+     const eP = {
+       1: {
+         arriveMs: 450,
+         wobbles: [5, 9],
+         chargeMs: 500,
+         hitStopMs: 80,
+         revealAt: 700,
+         cardAt: 1050,
+         buttonsAt: 2400,
+         burstParticles: 50,
+         flashAlpha: .25,
+ ... (30 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L173-L179` → after: `L601-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L601-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L601-L620) · [Before (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L173-L179)

```diff
-       const Lb = Date.now() + Wb;
-       return new Promise((Qb => {
-         const Yb = () => {
-           bb() ? (0, gb.g)() || Nb.NotificationProvider.hasPopup() || (0, Pb.k)() || (0, pb.t)() || null !== Xb.c.get("openEverythingMenuName") ? Date.now() > Lb ? Qb(!1) : setTimeout(Yb, yb) : Qb(!0) : Qb(!1)
-         };
-         Yb()
-       }))
+       const JP = eP[PP];
+       return {
+         ...JP,
+         burstAt: JP.chargeMs + JP.hitStopMs
+       }
+     }
+     const KP = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function BP(PP, JP, RP) {
+       const AP = document.createElement("canvas"),
+         fP = Math.ceil(PP * JP);
+       AP.width = fP, AP.height = fP;
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L186-L187` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L624-L626) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L186-L187)

```diff
-       var Qb;
-       return (null === (Qb = nb) || void 0 === Qb ? void 0 : Qb.accountId) === Lb && nb.shownCount === bb.shownCount
+       return BP(16, JP, ((JP, RP) => {
+         JP.fillStyle = PP, JP.fillRect(.3 * RP, 0, .4 * RP, RP)
+       }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L191-L220` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L630-L632) · [Before (L191-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L191-L220)

```diff
-       return !!vb(Lb, Qb) && (nb = null, (0, pb.y)(Qb), qb(bb), !0)
-     }
-     async function db(bb, Lb, Qb, Yb) {
-       if (Zb) return !1;
-       let Vb;
-       Zb = !0;
-       try {
-         Vb = await async function(bb) {
-           const {
-             newPlayerDeal: Lb,
-             counted: Qb
-           } = await (0, lb.postJsonWithMetricsCookiesAndJsonResponse)(`${ab.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: bb
-           }, {
-             retries: 1
-           });
- ... (14 more removed lines; see GitHub link above)
+       return BP(14, RP, ((RP, AP) => {
+         RP.fillStyle = JP, RP.fillRect(0, 0, AP, AP), RP.fillStyle = PP, RP.fillRect(0, 0, AP, .35 * AP)
+       }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L224-L298` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L635-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L635-L642) · [Before (L224-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L224-L298)

```diff
-     function LL(bb, Lb, Qb, Vb, Hb) {
-       var Sb;
-       const {
-         gameState: rb
-       } = (0, Xb.m)(["gameState"]), wb = "landingPage" === rb, {
-         pointing: Gb
-       } = (0, zb.h)(), Tb = (0, Yb.useRef)(Gb);
-       Tb.current = Gb;
-       const kb = (0, Yb.useRef)(bb);
-       kb.current = bb;
-       const ab = (0, Yb.useRef)(Lb);
-       ab.current = Lb;
-       const lb = (0, Yb.useRef)(Qb);
-       lb.current = Qb;
-       const [Nb, Pb] = (0, Yb.useState)(null), gb = (0, Yb.useRef)(0), Jb = (0, Yb.useRef)(0), eb = (0, Yb.useRef)(!1), Kb = (0, Yb.useCallback)((bb => {
-         "open" === function(bb) {
- ... (59 more removed lines; see GitHub link above)
+     function MP(PP, JP) {
+       return BP(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, JP, ((JP, RP) => {
+         const AP = RP / 2;
+         JP.fillStyle = PP, JP.beginPath();
+         for (let PP = 0; PP < 10; PP++) {
+           const RP = PP % 2 === 0 ? AP : .45 * AP,
+             fP = -Math.PI / 2 + PP * Math.PI / 5;
+           JP.lineTo(AP + Math.cos(fP) * RP, AP + Math.sin(fP) * RP)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L300` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L644-L645) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L300)

```diff
-       }), [Nb, Mb, Vb])
+         JP.closePath(), JP.fill()
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L303-L392` → after: `L648-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L648-L652) · [Before (L303-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L303-L392)

```diff
-     function QL() {
-       const {
-         userContext: bb
-       } = (0, eb.e)(), Lb = (0, Gb.usePurchasesAllowed)(), [Qb, Hb] = (0, Yb.useState)(Mb.k);
-       (0, Yb.useEffect)((() => (Hb((0, Mb.k)()), (0, Mb.l)(Hb))), []);
-       const Sb = (0, pb.d)(bb);
-       ! function(bb, Lb, Qb) {
-         const [Hb, Sb] = (0, Yb.useState)(0);
-         (0, Yb.useEffect)((() => {
-           if (!Lb || null === bb) return;
-           if (null !== Qb) return void(0, pb.B)(bb, (0, Mb.f)());
-           if (null !== (0, pb.j)(bb)) return;
-           let Yb, Hb = !1;
-           return (0, kb.getBillingClient)().getOfferings(Vb).then((Lb => {
-             let {
-               offering: Qb
- ... (74 more removed lines; see GitHub link above)
+     function UP(PP, JP) {
+       return BP(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, JP, ((JP, RP) => {
+         const AP = JP.createRadialGradient(RP / 2, RP / 2, 0, RP / 2, RP / 2, RP / 2);
+         AP.addColorStop(0, "rgba(255,255,255,1)"), AP.addColorStop(.25, PP), AP.addColorStop(1, "rgba(0,0,0,0)"), JP.fillStyle = AP, JP.fillRect(0, 0, RP, RP)
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L394-L411` → after: `L654-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L654-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L654-L697) · [Before (L394-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L394-L411)

```diff
-   },
-   36911: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Gb,
-       f: () => kb
-     });
-     Qb(36920);
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb),
-       Sb = Qb(1477),
-       rb = Qb(1811),
-       fb = Qb(4123),
-       mb = Qb(1729),
-       Ab = Qb(3785),
-       Fb = Qb(4427),
- ... (2 more removed lines; see GitHub link above)
+     const tP = {
+       classic: PP => [QP("#e63946", PP), QP("#ffffff", PP), QP("#ffd166", PP), QP("#2a9d8f", PP), MP("#ffd166", PP, 14)],
+       blocks: PP => [CP("#6abe30", "#8a5a33", PP), CP("#8a5a33", "#6d4426", PP), CP("#9da3a6", "#7b8083", PP), CP("#7ff3f0", "#3fb7c0", PP)],
+       sweater: PP => [UP("#ffffff", PP, 18), UP("#dff3ff", PP, 12), MP("#ffffff", PP, 12)],
+       festive: PP => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((JP => function(PP, JP) {
+         return BP(26, JP, ((JP, RP) => {
+           JP.font = `${Math.round(.8*RP)}px sans-serif`, JP.textAlign = "center", JP.textBaseline = "middle", JP.fillText(PP, RP / 2, RP / 2 + .05 * RP)
+         }))
+       }(JP, PP)))
+     };
+     const bP = {
+       classic: {
+         gravity: 1e3,
+         speed: [380, 760],
+         lifeMs: [1e3, 1500],
+         drag: .35,
+ ... (28 more added lines; see GitHub link above)
```
